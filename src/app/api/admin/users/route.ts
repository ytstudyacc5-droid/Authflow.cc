import { isAdminAuthenticated } from "@/lib/admin";
import { prisma } from "@/lib/prisma";
import { hash } from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    if (!(await isAdminAuthenticated())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const q = request.nextUrl.searchParams.get("q")?.trim().toLowerCase() ?? "";
    const users = await prisma.appUser.findMany({
      where: q ? { email: { contains: q } } : undefined,
      orderBy: { createdAt: "desc" },
      take: 100,
      select: {
        id: true,
        email: true,
        createdAt: true,
        _count: { select: { guilds: true } },
      },
    });

    return NextResponse.json(users);
  } catch {
    return NextResponse.json({ error: "Failed to fetch users" }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    if (!(await isAdminAuthenticated())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = (await request.json()) as {
      userId?: string;
      newPassword?: string;
    };

    const userId = body.userId?.trim();
    const newPassword = body.newPassword ?? "";
    if (!userId || newPassword.length < 8) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const passwordHash = await hash(newPassword, 12);
    await prisma.appUser.update({
      where: { id: userId },
      data: { passwordHash },
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to update password" }, { status: 500 });
  }
}
