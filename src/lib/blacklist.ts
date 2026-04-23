import { prisma } from "@/lib/prisma";

export type BlacklistCheckResult =
  | { blocked: false }
  | { blocked: true; reason: "BLACKLISTED_EMAIL" | "BLACKLISTED_IP" };

export async function checkBlacklist(
  email: string,
  ipAddress: string
): Promise<BlacklistCheckResult> {
  const normalizedEmail = email.toLowerCase();

  const [emailHit, ipHit] = await Promise.all([
    prisma.blacklistedEmail.findUnique({ where: { email: normalizedEmail } }),
    prisma.blacklistedIp.findUnique({ where: { ipAddress } }),
  ]);

  if (emailHit) return { blocked: true, reason: "BLACKLISTED_EMAIL" };
  if (ipHit) return { blocked: true, reason: "BLACKLISTED_IP" };

  return { blocked: false };
}
