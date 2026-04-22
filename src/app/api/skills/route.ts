import { NextRequest, NextResponse } from "next/server";
import { db, SkillCategory } from "@/lib/data";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const category = (searchParams.get("category") || "all") as SkillCategory;
  const q = searchParams.get("q") || "";
  const sort = searchParams.get("sort") || "popular";

  let skills = db.skills.filter((s) => s.status === "published");

  if (category !== "all") {
    skills = skills.filter((s) => s.category === category);
  }

  if (q) {
    const lower = q.toLowerCase();
    skills = skills.filter(
      (s) =>
        s.name.toLowerCase().includes(lower) ||
        s.slug.toLowerCase().includes(lower) ||
        s.description.toLowerCase().includes(lower) ||
        s.tags.some((t) => t.toLowerCase().includes(lower)) ||
        s.author.toLowerCase().includes(lower)
    );
  }

  if (sort === "popular") {
    skills.sort((a, b) => b.installs - a.installs);
  } else if (sort === "latest") {
    skills.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  } else if (sort === "name") {
    skills.sort((a, b) => a.name.localeCompare(b.name));
  }

  return NextResponse.json({ skills, total: skills.length });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const newSkill = {
    id: db.skills.length + 1,
    slug: body.slug || body.name.toLowerCase().replace(/\s+/g, "-"),
    name: body.name,
    description: body.description || "",
    author: body.author || "anonymous",
    authorAvatar: body.authorAvatar || body.author?.[0]?.toUpperCase() || "A",
    category: body.category || "productivity",
    tags: body.tags || [],
    installs: 0,
    version: body.version || "1.0.0",
    status: "draft" as const,
    createdAt: new Date().toISOString().split("T")[0],
    updatedAt: new Date().toISOString().split("T")[0],
    readme: body.readme || "",
    installation: body.installation || "",
    resources: body.resources || [],
    rating: 5.0,
    license: body.license || "Apache-2.0",
    stars: 0,
    comments: 0,
    fileTree: body.fileTree || ["SKILL.md"],
    versionHistory: [],
    agentPrompt: body.agentPrompt || "",
    humanPrompt: body.humanPrompt || "",
  };
  db.skills.push(newSkill);
  return NextResponse.json(newSkill, { status: 201 });
}
