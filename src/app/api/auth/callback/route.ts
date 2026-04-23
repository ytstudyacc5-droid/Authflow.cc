import { checkBlacklist } from "@/lib/blacklist";
import { addUserToGuild, exchangeCode, getDiscordUser } from "@/lib/discord";
import { extractIp, normalizeIp } from "@/lib/ip";
import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const code = searchParams.get("code");
  const state = searchParams.get("state");
  const oauthErr = searchParams.get("error");

  const ipAddress = normalizeIp(extractIp(request));
  const userAgent = request.headers.get("user-agent") ?? "unknown";

  if (oauthErr) {
    try {
      await prisma.verificationLog.create({
        data: {
          ipAddress,
          userAgent,
          status: "FAILED_OAUTH",
          reason: oauthErr,
        },
      });
    } catch {
      // no-op
    }
    return NextResponse.redirect(new URL("/verify?error=cancelled", request.url));
  }

  if (!code || !state) {
    try {
      await prisma.verificationLog.create({
        data: {
          ipAddress,
          userAgent,
          status: "FAILED_OAUTH",
          reason: "Missing code or state",
        },
      });
    } catch {
      // no-op
    }
    return NextResponse.redirect(new URL("/verify?error=invalid", request.url));
  }

  const savedState = request.cookies.get("oauth_state")?.value;
  const [stateToken, guildId] = state.split(":");
  if (!savedState || savedState !== stateToken || !guildId) {
    try {
      await prisma.verificationLog.create({
        data: {
          ipAddress,
          userAgent,
          guildId: guildId ?? null,
          status: "FAILED_OAUTH",
          reason: "Invalid CSRF state",
        },
      });
    } catch {
      // no-op
    }
    return NextResponse.redirect(new URL("/verify?error=csrf", request.url));
  }

  try {
    const ipPreCheck = await prisma.blacklistedIp.findUnique({ where: { ipAddress } });
    if (ipPreCheck) {
      await prisma.verificationLog.create({
        data: {
          ipAddress,
          userAgent,
          guildId,
          status: "DENIED_BLACKLIST_IP",
          reason: "IP pre-check blocked",
        },
      });
      return NextResponse.redirect(new URL("/denied?reason=ip", request.url));
    }

    const tokens = await exchangeCode(code);
    const discordUser = await getDiscordUser(tokens.access_token);
    const email = discordUser.email.toLowerCase();

    const blacklistResult = await checkBlacklist(email, ipAddress);
    if (blacklistResult.blocked) {
      const isEmail = blacklistResult.reason === "BLACKLISTED_EMAIL";
      await prisma.verificationLog.create({
        data: {
          discordId: discordUser.id,
          email,
          ipAddress,
          userAgent,
          guildId,
          status: isEmail ? "DENIED_BLACKLIST_EMAIL" : "DENIED_BLACKLIST_IP",
          reason: blacklistResult.reason,
        },
      });
      return NextResponse.redirect(
        new URL(`/denied?reason=${isEmail ? "email" : "ip"}`, request.url)
      );
    }

    const guild = await prisma.guild.findUnique({ where: { id: guildId } });
    if (!guild) {
      await prisma.verificationLog.create({
        data: {
          discordId: discordUser.id,
          email,
          ipAddress,
          userAgent,
          guildId,
          status: "FAILED_OAUTH",
          reason: "Guild not found",
        },
      });
      return NextResponse.redirect(new URL("/verify?error=guild_not_found", request.url));
    }

    await prisma.verifiedUser.upsert({
      where: { discordId_guildId: { discordId: discordUser.id, guildId } },
      update: {
        username: discordUser.username,
        discriminator: discordUser.discriminator,
        email,
        avatar: discordUser.avatar,
        accessToken: tokens.access_token,
        refreshToken: tokens.refresh_token,
        scopes: tokens.scope.split(" "),
        lastIp: ipAddress,
        verifiedAt: new Date(),
      },
      create: {
        discordId: discordUser.id,
        username: discordUser.username,
        discriminator: discordUser.discriminator,
        email,
        avatar: discordUser.avatar,
        accessToken: tokens.access_token,
        refreshToken: tokens.refresh_token,
        scopes: tokens.scope.split(" "),
        guildId,
        lastIp: ipAddress,
      },
    });

    const addResult = await addUserToGuild(
      discordUser.id,
      guildId,
      guild.roleId,
      tokens.access_token,
      guild.botToken ?? undefined
    );

    if (!addResult.success) {
      await prisma.verificationLog.create({
        data: {
          discordId: discordUser.id,
          email,
          ipAddress,
          userAgent,
          guildId,
          status: "FAILED_ROLE",
          reason: `Role/guild assignment failed: HTTP ${addResult.status}`,
        },
      });
      return NextResponse.redirect(new URL("/verify?error=role", request.url));
    }

    await prisma.verificationLog.create({
      data: {
        discordId: discordUser.id,
        email,
        ipAddress,
        userAgent,
        guildId,
        status: "SUCCESS",
        reason: "Verification successful",
      },
    });

    const response = NextResponse.redirect(new URL("/success", request.url));
    response.cookies.delete("oauth_state");
    return response;
  } catch (err) {
    try {
      await prisma.verificationLog.create({
        data: {
          ipAddress,
          userAgent,
          guildId,
          status: "FAILED_OAUTH",
          reason: err instanceof Error ? err.message : "Unknown error",
        },
      });
    } catch {
      // no-op
    }
    return NextResponse.redirect(new URL("/verify?error=server", request.url));
  }
}
