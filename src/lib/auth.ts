import { prisma } from "@/lib/prisma";
import { compare, hash } from "bcryptjs";
import crypto from "crypto";
import { cookies } from "next/headers";

const USER_COOKIE = "authflow_cc_user";
const USER_COOKIE_MAX_AGE = 60 * 60 * 24 * 7;

function getSecret(): string {
  return process.env.ADMIN_COOKIE_SECRET ?? "dev-only-secret";
}

function signPayload(payload: string): string {
  return crypto.createHmac("sha256", getSecret()).update(payload).digest("hex");
}

export async function registerUser(email: string, password: string) {
  const normalizedEmail = email.toLowerCase().trim();
  const passwordHash = await hash(password, 12);
  return prisma.appUser.create({
    data: {
      email: normalizedEmail,
      passwordHash,
    },
  });
}

export async function validateUser(email: string, password: string) {
  const normalizedEmail = email.toLowerCase().trim();
  const user = await prisma.appUser.findUnique({ where: { email: normalizedEmail } });
  if (!user) return null;

  const ok = await compare(password, user.passwordHash);
  if (!ok) return null;
  return user;
}

export function makeUserSessionToken(userId: string): string {
  const payload = `${userId}.${Date.now()}`;
  const sig = signPayload(payload);
  return Buffer.from(`${payload}.${sig}`).toString("base64url");
}

export function readUserIdFromToken(token: string): string | null {
  try {
    const decoded = Buffer.from(token, "base64url").toString("utf8");
    const [userId, ts, sig] = decoded.split(".");
    if (!userId || !ts || !sig) return null;
    const payload = `${userId}.${ts}`;
    const expected = signPayload(payload);
    if (expected !== sig) return null;
    return userId;
  } catch {
    return null;
  }
}

export async function getCurrentUser() {
  const store = await cookies();
  const token = store.get(USER_COOKIE)?.value;
  if (!token) return null;

  const userId = readUserIdFromToken(token);
  if (!userId) return null;
  return prisma.appUser.findUnique({ where: { id: userId } });
}

export { USER_COOKIE, USER_COOKIE_MAX_AGE };
