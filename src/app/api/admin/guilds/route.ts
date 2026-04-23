import { isAdminAuthenticated } from "@/lib/admin";
import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    if (!(await isAdminAuthenticated())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const q = request.nextUrl.searchParams.get("q")?.trim().toLowerCase() ?? "";
    const guilds = await prisma.guild.findMany({
      where: q
        ? {
            OR: [{ id: { contains: q } }, { name: { contains: q, mode: "insensitive" } }],
          }
        : undefined,
      orderBy: { createdAt: "desc" },
      include: {
        ownerUser: { select: { id: true, email: true } },
        _count: { select: { users: true, logs: true, pullLogs: true } },
      },
      take: 100,
    });
    return NextResponse.json(guilds);
  } catch {
    return NextResponse.json({ error: "Failed to fetch guilds" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    if (!(await isAdminAuthenticated())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = (await request.json()) as { guildId?: string };
    const guildId = body.guildId?.trim();
    if (!guildId) {
      return NextResponse.json({ error: "guildId required" }, { status: 400 });
    }

    const guild = await prisma.guild.findUnique({
      where: { id: guildId },
      include: { users: true, logs: true, pullLogs: true },
    });
    if (!guild) {
      return NextResponse.json({ error: "Guild not found" }, { status: 404 });
    }

    const backupPayload = JSON.stringify(guild);
    await prisma.deletedGuildBackup.create({
      data: {
        guildId: guild.id,
        guildName: guild.name,
        payloadJson: backupPayload,
        deletedBy: "admin",
      },
    });

    await prisma.$transaction([
      prisma.verificationLog.deleteMany({ where: { guildId } }),
      prisma.pullLog.deleteMany({ where: { guildId } }),
      prisma.verifiedUser.deleteMany({ where: { guildId } }),
      prisma.guild.delete({ where: { id: guildId } }),
    ]);

    return NextResponse.json({ success: true, backedUp: true });
  } catch {
    return NextResponse.json({ error: "Failed to delete guild" }, { status: 500 });
  }
}
