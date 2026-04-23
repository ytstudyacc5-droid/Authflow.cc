import { buildOAuthUrl } from "@/lib/discord";
import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const guildId = request.nextUrl.searchParams.get("guild");
  if (!guildId) {
    return NextResponse.json({ error: "Missing guild parameter" }, { status: 400 });
  }

  const state = crypto.randomBytes(16).toString("hex");
  const url = buildOAuthUrl(state, guildId);

  const response = NextResponse.redirect(url);
  response.cookies.set("oauth_state", state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 300,
    path: "/",
  });
  return response;
}
