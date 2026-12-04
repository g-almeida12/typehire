import { NextResponse } from "next/server";
import { prisma } from "@/database";

export async function GET() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    
    return NextResponse.json({ status: "alive", timestamp: new Date().toISOString() });
  } catch (error) {
    return NextResponse.json({ status: "error", message: "Failed to ping database" }, { status: 500 });
  }
}