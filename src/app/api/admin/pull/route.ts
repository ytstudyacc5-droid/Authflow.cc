import { isAdminAuthenticated } from "@/lib/admin";
import { addUserToGuild, refreshAccessToken } from "@/lib/discord";
import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const authenticated = await isAdminAuthenticated();
    if (!authenticated) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = (await request.json()) as { guildId?: string };
    const guildId = body.guildId?.trim();
    if (!guildId) {
      return NextResponse.json({ error: "Missing guildId" }, { status: 400 });
    }

    const guild = await prisma.guild.findUnique({ where: { id: guildId } });
    if (!guild) {
      return NextResponse.json({ error: "Guild not found" }, { status: 404 });
    }

    const members = await prisma.verifiedUser.findMany({
      where: { guildId },
      select: {
        id: true,
        discordId: true,
        username: true,
        accessToken: true,
        refreshToken: true,
      },
    });

    if (members.length === 0) {
      return NextResponse.json({
        success: true,
        message: "No verified members found for this guild.",
        stats: { total: 0, success: 0, failed: 0, skipped: 0, duration: "0.0s" },
      });
    }

    let successCount = 0;
    let failedCount = 0;
    let skippedCount = 0;
    const startedAt = new Date();
    const errors: { discordId: string; error: string }[] = [];

    for (const member of members) {
      try {
        let result = await addUserToGuild(
          member.discordId,
          guildId,
          guild.roleId,
          member.accessToken,
          guild.botToken ?? undefined
        );

        if (!result.success && result.status === 401) {
          const newTokens = await refreshAccessToken(member.refreshToken);
          if (newTokens) {
            await prisma.verifiedUser.update({
              where: { id: member.id },
              data: {
                accessToken: newTokens.access_token,
                refreshToken: newTokens.refresh_token,
              },
            });

            result = await addUserToGuild(
              member.discordId,
              guildId,
              guild.roleId,
              newTokens.access_token,
              guild.botToken ?? undefined
            );
          } else {
            skippedCount++;
            errors.push({
              discordId: member.discordId,
              error: "Token expired and refresh failed",
            });
            await new Promise((resolve) => setTimeout(resolve, 1200));
            continue;
          }
        }

        if (result.success) {
          successCount++;
          await prisma.verifiedUser.update({
            where: { id: member.id },
            data: { pulled: true, lastPulledAt: new Date() },
          });
        } else {
          failedCount++;
          errors.push({ discordId: member.discordId, error: `HTTP ${result.status}` });
        }
      } catch (err) {
        failedCount++;
        errors.push({
          discordId: member.discordId,
          error: err instanceof Error ? err.message : "Unknown error",
        });
      }

      await new Promise((resolve) => setTimeout(resolve, 1200));
    }

    const completedAt = new Date();
    await prisma.pullLog.create({
      data: {
        guildId,
        initiatedBy: "admin",
        totalMembers: members.length,
        successCount,
        failedCount,
        skippedCount,
        startedAt,
        completedAt,
      },
    });

    return NextResponse.json({
      success: true,
      stats: {
        total: members.length,
        success: successCount,
        failed: failedCount,
        skipped: skippedCount,
        duration: `${((completedAt.getTime() - startedAt.getTime()) / 1000).toFixed(1)}s`,
      },
      errors: errors.length > 0 ? errors : undefined,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Unexpected server error" },
      { status: 500 }
    );
  }
}
