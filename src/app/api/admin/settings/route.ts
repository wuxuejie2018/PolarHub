import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/data";

export async function GET() {
  return NextResponse.json(db.settings);
}

export async function PUT(request: NextRequest) {
  const body = await request.json();
  Object.assign(db.settings, body);
  return NextResponse.json(db.settings);
}
