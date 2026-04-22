import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/data";
import { skillReadmes } from "@/lib/skills-content";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const skill = db.skills.find((s) => s.slug === slug);
  if (!skill) {
    return NextResponse.json({ error: "Skill not found" }, { status: 404 });
  }

  const richReadme = skillReadmes[slug] || skill.readme || skill.description;
  const resources = skill.resources.map((url) => ({ label: url.split("/").pop() || url, url }));

  const relatedSkills = db.skills
    .filter((s) => s.category === skill.category && s.slug !== slug)
    .slice(0, 4);

  return NextResponse.json({
    ...skill,
    readme: richReadme,
    richResources: resources,
    relatedSkills,
  });
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const index = db.skills.findIndex((s) => s.slug === slug);
  if (index === -1) {
    return NextResponse.json({ error: "Skill not found" }, { status: 404 });
  }
  const body = await request.json();
  const old = db.skills[index];
  const now = new Date().toISOString().split("T")[0];

  // Detect what changed for the version history entry
  const changes: string[] = [];
  if (body.name && body.name !== old.name) changes.push("名称");
  if (body.description && body.description !== old.description) changes.push("描述");
  if (body.installation && body.installation !== old.installation) changes.push("安装方式");
  if (body.readme && body.readme !== old.readme) changes.push("README");
  if (body.version && body.version !== old.version) changes.push("版本号");
  if (body.status && body.status !== old.status) changes.push(body.status === "published" ? "发布" : "下架");
  if (body.tags) changes.push("标签");
  if (body.resources) changes.push("资源");
  if (changes.length === 0) changes.push("更新");

  const newVersion = body.version || old.version;
  const history = [...(old.versionHistory || [])];
  history.unshift({
    version: newVersion,
    date: now,
    changes: changes.join(", "),
  });

  db.skills[index] = {
    ...old,
    ...body,
    updatedAt: now,
    versionHistory: history,
  };
  return NextResponse.json(db.skills[index]);
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const index = db.skills.findIndex((s) => s.slug === slug);
  if (index === -1) {
    return NextResponse.json({ error: "Skill not found" }, { status: 404 });
  }
  db.skills.splice(index, 1);
  return NextResponse.json({ success: true });
}
