const DISCORD_API = "https://discord.com/api/v10";

export interface DiscordTokenResponse {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  scope: string;
  token_type: string;
}

export interface DiscordUser {
  id: string;
  username: string;
  discriminator: string;
  email: string;
  avatar: string | null;
  verified: boolean;
}

export function buildOAuthUrl(state: string, guildId: string): string {
  const params = new URLSearchParams({
    client_id: process.env.DISCORD_CLIENT_ID ?? "",
    redirect_uri: process.env.DISCORD_REDIRECT_URI ?? "",
    response_type: "code",
    scope: "identify email guilds.join",
    state: `${state}:${guildId}`,
    prompt: "consent",
  });

  return `https://discord.com/api/oauth2/authorize?${params.toString()}`;
}

export async function exchangeCode(code: string): Promise<DiscordTokenResponse> {
  const res = await fetch(`${DISCORD_API}/oauth2/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: process.env.DISCORD_CLIENT_ID ?? "",
      client_secret: process.env.DISCORD_CLIENT_SECRET ?? "",
      grant_type: "authorization_code",
      code,
      redirect_uri: process.env.DISCORD_REDIRECT_URI ?? "",
    }),
  });

  if (!res.ok) throw new Error(`Token exchange failed: ${await res.text()}`);
  return (await res.json()) as DiscordTokenResponse;
}

export async function getDiscordUser(accessToken: string): Promise<DiscordUser> {
  const res = await fetch(`${DISCORD_API}/users/@me`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) throw new Error(`Failed to fetch user: ${await res.text()}`);
  const user = (await res.json()) as DiscordUser;
  if (!user.email) throw new Error("Discord did not return an email. Check scopes.");
  return user;
}

export async function addUserToGuild(
  userId: string,
  guildId: string,
  roleId: string,
  accessToken: string,
  botToken?: string
): Promise<{ success: boolean; status: number }> {
  const token = botToken ?? process.env.DISCORD_BOT_TOKEN ?? "";

  const addRes = await fetch(`${DISCORD_API}/guilds/${guildId}/members/${userId}`, {
    method: "PUT",
    headers: {
      Authorization: `Bot ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ access_token: accessToken }),
  });

  if (addRes.status !== 201 && addRes.status !== 204) {
    return { success: false, status: addRes.status };
  }

  const roleRes = await fetch(
    `${DISCORD_API}/guilds/${guildId}/members/${userId}/roles/${roleId}`,
    {
      method: "PUT",
      headers: { Authorization: `Bot ${token}` },
    }
  );

  if (!roleRes.ok && roleRes.status !== 204) {
    return { success: false, status: roleRes.status };
  }

  return { success: true, status: 200 };
}

export async function refreshAccessToken(
  refreshToken: string
): Promise<DiscordTokenResponse | null> {
  try {
    const res = await fetch(`${DISCORD_API}/oauth2/token`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: process.env.DISCORD_CLIENT_ID ?? "",
        client_secret: process.env.DISCORD_CLIENT_SECRET ?? "",
        grant_type: "refresh_token",
        refresh_token: refreshToken,
      }),
    });
    if (!res.ok) return null;
    return (await res.json()) as DiscordTokenResponse;
  } catch {
    return null;
  }
}
