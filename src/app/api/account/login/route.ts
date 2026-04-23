import { USER_COOKIE, USER_COOKIE_MAX_AGE, makeUserSessionToken, validateUser } from "@/lib/auth";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { email?: string; password?: string };
    const email = body.email?.trim().toLowerCase();
    const password = body.password ?? "";

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
    }

    const user = await validateUser(email, password);
    if (!user) {
      await new Promise((resolve) => setTimeout(resolve, 800));
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const token = makeUserSessionToken(user.id);
    const res = NextResponse.json({ success: true });
    res.cookies.set(USER_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: USER_COOKIE_MAX_AGE,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Login failed" }, { status: 500 });
  }
}
