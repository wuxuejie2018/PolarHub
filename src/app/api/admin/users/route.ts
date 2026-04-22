import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/data";

export async function GET(request: NextRequest) {
  const search = request.nextUrl.searchParams.get("search") || "";
  let users = db.users;
  if (search) {
    users = users.filter(
      (u) => u.name.includes(search) || u.email.includes(search)
    );
  }
  return NextResponse.json({ users, total: users.length });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const newUser = {
    id: db.users.length + 1,
    name: body.name,
    email: body.email,
    role: body.role || "user" as const,
    status: "active" as const,
    joined: new Date().toISOString().split("T")[0],
    conversations: 0,
  };
  db.users.push(newUser);
  return NextResponse.json(newUser, { status: 201 });
}
