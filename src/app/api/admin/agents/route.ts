import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/data";

export async function GET() {
  return NextResponse.json({ agents: db.agents, total: db.agents.length });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const newAgent = {
    id: db.agents.length + 1,
    name: body.name,
    description: body.description,
    model: body.model || "GPT-4o",
    systemPrompt: body.systemPrompt || "",
    status: "draft" as const,
    users: 0,
    createdAt: new Date().toISOString().split("T")[0],
  };
  db.agents.push(newAgent);
  return NextResponse.json(newAgent, { status: 201 });
}
