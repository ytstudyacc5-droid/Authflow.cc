import { isAdminAuthenticated } from "@/lib/admin";
import { normalizeIp } from "@/lib/ip";
import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    if (!(await isAdminAuthenticated())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = (await request.json()) as {
      ipAddress?: string;
      reason?: string;
      addedBy?: string;
    };

    const ipAddress = normalizeIp(body.ipAddress?.trim() ?? "");
    if (!ipAddress) {
      return NextResponse.json({ error: "Invalid IP" }, { status: 400 });
    }

    const entry = await prisma.blacklistedIp.upsert({
      where: { ipAddress },
      update: { reason: body.reason, addedBy: body.addedBy },
      create: { ipAddress, reason: body.reason, addedBy: body.addedBy },
    });

    return NextResponse.json({ success: true, entry });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Unexpected server error" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    if (!(await isAdminAuthenticated())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = (await request.json()) as { ipAddress?: string };
    const ipAddress = normalizeIp(body.ipAddress?.trim() ?? "");
    if (!ipAddress) {
      return NextResponse.json({ error: "Missing IP" }, { status: 400 });
    }

    await prisma.blacklistedIp.deleteMany({ where: { ipAddress } });
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Unexpected server error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    if (!(await isAdminAuthenticated())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const list = await prisma.blacklistedIp.findMany({ orderBy: { addedAt: "desc" } });
    return NextResponse.json(list);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Unexpected server error" },
      { status: 500 }
    );
  }
}
