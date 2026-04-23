import { cookies } from "next/headers";

export const ADMIN_COOKIE = "authflow_cc_admin";
export const COOKIE_MAX_AGE = 60 * 60 * 8;

export function validateAdminPassword(submitted: string): boolean {
  const correct = process.env.ADMIN_PASSWORD;
  if (!correct) throw new Error("ADMIN_PASSWORD env var is not set");
  return submitted === correct;
}

export function getAdminCookieValue(): string {
  const payload = `authflow.cc-admin-authenticated:${process.env.ADMIN_PASSWORD}`;
  return Buffer.from(payload).toString("base64");
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE)?.value;
  if (!token) return false;

  try {
    const decoded = Buffer.from(token, "base64").toString("utf-8");
    return decoded === `authflow.cc-admin-authenticated:${process.env.ADMIN_PASSWORD}`;
  } catch {
    return false;
  }
}
