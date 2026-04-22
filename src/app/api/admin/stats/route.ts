import { NextResponse } from "next/server";
import { db } from "@/lib/data";

export async function GET() {
  const totalUsers = db.users.length;
  const activeUsers = db.users.filter((u) => u.status === "active").length;
  const totalAgents = db.agents.length;
  const totalConversations = db.users.reduce((sum, u) => sum + u.conversations, 0);

  return NextResponse.json({
    totalUsers,
    activeUsers,
    totalAgents,
    totalConversations,
    modelCalls: 128500,
    todayConversations: 45892,
  });
}
