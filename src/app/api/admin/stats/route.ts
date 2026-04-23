import { isAdminAuthenticated } from "@/lib/admin";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const authenticated = await isAdminAuthenticated();
    if (!authenticated) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const [
      totalVerified,
      totalLogs,
      totalBlacklistedEmails,
      totalBlacklistedIps,
      recentLogs,
      guilds,
      pullLogs,
    ] = await Promise.all([
      prisma.verifiedUser.count(),
      prisma.verificationLog.count(),
      prisma.blacklistedEmail.count(),
      prisma.blacklistedIp.count(),
      prisma.verificationLog.findMany({ take: 50, orderBy: { createdAt: "desc" } }),
      prisma.guild.findMany({ include: { _count: { select: { users: true } } } }),
      prisma.pullLog.findMany({ take: 10, orderBy: { startedAt: "desc" } }),
    ]);

    return NextResponse.json({
      totalVerified,
      totalLogs,
      totalBlacklistedEmails,
      totalBlacklistedIps,
      recentLogs,
      guilds,
      pullLogs,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Unexpected server error" },
      { status: 500 }
    );
  }
}
