"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ChevronRight,
  Download,
  ExternalLink,
  BookOpen,
  Terminal,
  FolderOpen,
  ArrowLeft,
  Tag,
  Calendar,
  User,
  Copy,
  Check,
  Star,
  MessageSquare,
  FileText,
  History,
  Users,
  File,
  FolderTree,
} from "lucide-react";
import type { Skill } from "@/lib/data";
import { categoryLabels } from "@/lib/categories";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

type Tab = "overview" | "installation" | "skillmd" | "resources" | "related" | "versions";
type PromptTab = "agent" | "human";

interface RichResource { label: string; url: string; }
interface SkillDetail extends Skill {
  richResources: RichResource[];
  relatedSkills: Skill[];
}

export default function SkillDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [skill, setSkill] = useState<SkillDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [promptTab, setPromptTab] = useState<PromptTab>("agent");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetch(`/api/skills/${slug}`)
      .then((r) => r.json())
      .then((data) => {
        if (!data.error) setSkill(data);
        setLoading(false);
      });
  }, [slug]);

  const copyText = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const tabs: { key: Tab; label: string; icon: React.ReactNode; count?: number }[] = [
    { key: "overview", label: "概览", icon: <BookOpen className="w-4 h-4" /> },
    { key: "installation", label: "安装方式", icon: <Terminal className="w-4 h-4" /> },
    { key: "skillmd", label: "SKILL.md", icon: <FileText className="w-4 h-4" /> },
    { key: "resources", label: "资源", icon: <FolderOpen className="w-4 h-4" />, count: skill?.richResources?.length },
    { key: "related", label: "相关 Skills", icon: <Users className="w-4 h-4" /> },
    { key: "versions", label: "版本历史", icon: <History className="w-4 h-4" />, count: skill?.versionHistory?.length },
  ];

  if (loading) {
    return (
      <><Navbar /><main className="pt-16 min-h-screen"><div className="max-w-6xl mx-auto px-4 py-16"><div className="animate-pulse space-y-6"><div className="h-6 bg-surface-3 rounded w-48" /><div className="flex gap-4"><div className="w-16 h-16 bg-surface-3 rounded-2xl" /><div className="flex-1 space-y-3"><div className="h-8 bg-surface-3 rounded w-64" /><div className="h-4 bg-surface-3 rounded w-full" /></div></div></div></div></main></>
    );
  }

  if (!skill) {
    return (
      <><Navbar /><main className="pt-16 min-h-screen flex items-center justify-center"><div className="text-center"><p className="text-2xl font-bold text-foreground mb-2">技能未找到</p><Link href="/skills" className="text-primary-light hover:underline">返回技能市场</Link></div></main></>
    );
  }

  const formatStars = (n: number) => n >= 1000 ? (n / 1000).toFixed(1) + "k" : String(n);

  return (
    <><Navbar /><main className="pt-16 min-h-screen">
      {/* Header */}
      <div className="border-b border-border bg-surface">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-muted mb-4">
            <Link href="/" className="hover:text-foreground transition-colors">PolarHub</Link>
            <ChevronRight className="w-3 h-3" />
            <Link href="/skills" className="hover:text-foreground transition-colors">Skills</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-foreground">{skill.slug}</span>
            <button onClick={() => copyText(skill.slug)} className="ml-1 p-1 rounded hover:bg-surface-2 text-muted transition-colors">
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Skill header */}
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-xl font-bold text-primary-light shrink-0">
              {skill.authorAvatar}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-xl font-bold text-foreground">{skill.name}</h1>
                <span className="text-xs px-2 py-0.5 rounded-full bg-surface-3 text-muted">v{skill.version}</span>
              </div>
              <p className="text-sm text-muted mb-3">{skill.description}</p>
              {/* Meta bar - rating, license, installs, stars, comments */}
              <div className="flex flex-wrap items-center gap-4 text-xs text-muted">
                <span className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span className="text-foreground font-medium">{skill.rating.toFixed(1)}</span>
                </span>
                <span className="flex items-center gap-1">
                  <FileText className="w-3.5 h-3.5" />
                  {skill.license}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" />
                  {skill.installs.toLocaleString()}
                </span>
                {skill.stars > 0 && (
                  <span className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5" />
                    {formatStars(skill.stars)}
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <MessageSquare className="w-3.5 h-3.5" />
                  {skill.comments}
                </span>
                <span className="flex items-center gap-1">
                  <User className="w-3.5 h-3.5" />
                  {skill.author}
                </span>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-0.5 mt-5 -mb-px overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === tab.key
                    ? "border-primary text-primary-light"
                    : "border-transparent text-muted hover:text-foreground"
                }`}
              >
                {tab.icon}
                {tab.label}
                {tab.count !== undefined && (
                  <span className="text-xs px-1.5 py-0.5 rounded-full bg-surface-3 text-muted">{tab.count}</span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Main */}
          <div className="flex-1 min-w-0">
            {/* Overview tab */}
            {activeTab === "overview" && (
              <div className="space-y-4">
                {/* Agent / Human sub-tabs */}
                <div className="flex gap-2 mb-4">
                  <button
                    onClick={() => setPromptTab("agent")}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      promptTab === "agent" ? "bg-primary/10 text-primary-light" : "bg-surface text-muted hover:text-foreground"
                    }`}
                  >
                    我是 Agent
                  </button>
                  <button
                    onClick={() => setPromptTab("human")}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      promptTab === "human" ? "bg-primary/10 text-primary-light" : "bg-surface text-muted hover:text-foreground"
                    }`}
                  >
                    我是 Human
                  </button>
                </div>

                {promptTab === "agent" && (
                  <div className="rounded-2xl border border-border bg-surface p-5">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-sm font-semibold text-foreground">Agent Prompt</h3>
                      <button
                        onClick={() => copyText(skill.agentPrompt || skill.readme || skill.description)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 text-primary-light text-xs hover:bg-primary/20 transition-colors"
                      >
                        {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        复制 Prompt
                      </button>
                    </div>
                    <div className="rounded-xl bg-background border border-border p-4 font-mono text-sm text-muted leading-relaxed whitespace-pre-wrap max-h-96 overflow-y-auto">
                      {skill.agentPrompt || skill.readme || skill.description}
                    </div>
                  </div>
                )}

                {promptTab === "human" && (
                  <div className="rounded-2xl border border-border bg-surface p-5">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-sm font-semibold text-foreground">Human 说明</h3>
                      <button
                        onClick={() => copyText(skill.humanPrompt || skill.description)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 text-primary-light text-xs hover:bg-primary/20 transition-colors"
                      >
                        {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        复制
                      </button>
                    </div>
                    <div className="rounded-xl bg-background border border-border p-4 text-sm text-muted leading-relaxed">
                      {skill.humanPrompt || skill.description}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Installation tab */}
            {activeTab === "installation" && (() => {
              const installText = skill.installation || `Curl https://polarhub.com/skills/${skill.slug}/skill.md, then follow the instructions to set up PolarHub Skills Marketplace and install the skill. Once installed, read the SKILL.md file in the installed directory and follow its instructions to complete the task.`;
              return (
              <div className="rounded-2xl border border-border bg-surface p-5">
                <h2 className="text-base font-semibold text-foreground mb-3">安装方式</h2>
                <div className="rounded-xl bg-background border border-border p-4 font-mono text-sm text-muted leading-relaxed whitespace-pre-wrap">
                  {installText}
                </div>
                <button
                  onClick={() => copyText(installText)}
                  className="mt-3 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 text-primary-light text-xs hover:bg-primary/20 transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  复制安装命令
                </button>
              </div>
              );
            })()}

            {/* SKILL.md tab */}
            {activeTab === "skillmd" && (
              <div className="rounded-2xl border border-border bg-surface p-5">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-base font-semibold text-foreground">SKILL.md</h2>
                  <button
                    onClick={() => copyText(skill.readme)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 text-primary-light text-xs hover:bg-primary/20 transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    复制
                  </button>
                </div>
                <div className="prose prose-invert prose-sm max-w-none">
                  {skill.readme.split("\n").map((line, i) => {
                    if (line.startsWith("# ")) return <h1 key={i} className="text-xl font-bold text-foreground mt-0 mb-3">{line.slice(2)}</h1>;
                    if (line.startsWith("## ")) return <h2 key={i} className="text-lg font-semibold text-foreground mt-6 mb-2">{line.slice(3)}</h2>;
                    if (line.startsWith("### ")) return <h3 key={i} className="text-base font-semibold text-foreground mt-4 mb-2">{line.slice(4)}</h3>;
                    if (line.startsWith("- ")) return <li key={i} className="text-sm text-muted ml-4 list-disc">{line.slice(2)}</li>;
                    if (line.startsWith("| ")) return <p key={i} className="text-sm text-muted font-mono bg-surface-2 px-2 py-0.5 rounded">{line}</p>;
                    if (line.startsWith("```")) return <div key={i} className="border-t border-border my-2" />;
                    if (line.trim() === "") return <div key={i} className="h-2" />;
                    return <p key={i} className="text-sm text-muted leading-relaxed">{line}</p>;
                  })}
                </div>
              </div>
            )}

            {/* Resources tab */}
            {activeTab === "resources" && (
              <div className="rounded-2xl border border-border bg-surface p-5">
                <h2 className="text-base font-semibold text-foreground mb-4">资源</h2>
                {skill.richResources && skill.richResources.length > 0 ? (
                  <div className="space-y-2">
                    {skill.richResources.map((res: RichResource, i: number) => (
                      <a key={i} href={res.url} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-3 p-3 rounded-xl border border-border hover:bg-surface-2 transition-colors group">
                        <ExternalLink className="w-4 h-4 text-muted group-hover:text-primary-light shrink-0" />
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-foreground group-hover:text-primary-light">{res.label}</p>
                          <p className="text-xs text-muted truncate">{res.url}</p>
                        </div>
                      </a>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted">暂无资源</p>
                )}
              </div>
            )}

            {/* Related Skills tab */}
            {activeTab === "related" && (
              <div className="space-y-3">
                <h2 className="text-base font-semibold text-foreground">相关 Skills</h2>
                {skill.relatedSkills && skill.relatedSkills.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {skill.relatedSkills.map((rs: Skill) => (
                      <Link key={rs.id} href={`/skills/${rs.slug}`}
                        className="group p-4 rounded-2xl border border-border bg-surface hover:bg-surface-2 transition-all hover:border-primary/30">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-xs font-bold text-primary-light shrink-0">
                            {rs.authorAvatar}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-foreground truncate group-hover:text-primary-light transition-colors">{rs.name}</p>
                            <p className="text-xs text-muted">{rs.author}</p>
                          </div>
                        </div>
                        <p className="text-xs text-muted line-clamp-2">{rs.description}</p>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted">暂无相关技能</p>
                )}
              </div>
            )}

            {/* Version History tab */}
            {activeTab === "versions" && (
              <div className="rounded-2xl border border-border bg-surface p-5">
                <h2 className="text-base font-semibold text-foreground mb-4">版本历史</h2>
                {skill.versionHistory && skill.versionHistory.length > 0 ? (
                  <div className="space-y-4">
                    {skill.versionHistory.map((v, i) => (
                      <div key={i} className="flex gap-4 pb-4 border-b border-border last:border-0 last:pb-0">
                        <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-sm font-semibold text-foreground">v{v.version}</span>
                            <span className="text-xs text-muted">{v.date}</span>
                          </div>
                          <p className="text-sm text-muted">{v.changes}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex gap-4">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-semibold text-foreground">v{skill.version}</span>
                        <span className="text-xs text-muted">{skill.createdAt}</span>
                      </div>
                      <p className="text-sm text-muted">初始版本发布</p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right sidebar - File tree + Install button */}
          <div className="lg:w-72 shrink-0 space-y-4">
            <button className="w-full px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-light text-white font-medium transition-colors flex items-center justify-center gap-2 text-sm">
              <Download className="w-4 h-4" />
              安装技能
            </button>

            {/* File tree */}
            <div className="rounded-2xl border border-border bg-surface p-4">
              <div className="flex items-center gap-2 mb-3">
                <FolderTree className="w-4 h-4 text-muted" />
                <h3 className="text-sm font-semibold text-foreground">文件</h3>
              </div>
              <div className="space-y-1">
                {(skill.fileTree && skill.fileTree.length > 0 ? skill.fileTree : ["SKILL.md"]).map((f, i) => (
                  <div key={i} className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-surface-2 text-sm text-muted cursor-pointer transition-colors">
                    <File className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{f}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Skill info */}
            <div className="rounded-2xl border border-border bg-surface p-4 space-y-2.5">
              <h3 className="text-sm font-semibold text-foreground">信息</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-muted">作者</span><span className="text-foreground">{skill.author}</span></div>
                <div className="flex justify-between"><span className="text-muted">版本</span><span className="text-foreground">v{skill.version}</span></div>
                <div className="flex justify-between"><span className="text-muted">许可证</span><span className="text-foreground">{skill.license}</span></div>
                <div className="flex justify-between"><span className="text-muted">分类</span>
                  <Link href={`/skills?category=${skill.category}`} className="text-primary-light hover:underline text-xs">{categoryLabels[skill.category]}</Link>
                </div>
                <div className="flex justify-between"><span className="text-muted">更新</span><span className="text-foreground">{skill.updatedAt}</span></div>
              </div>
            </div>

            {/* Tags */}
            <div className="rounded-2xl border border-border bg-surface p-4">
              <h3 className="text-sm font-semibold text-foreground mb-2">标签</h3>
              <div className="flex flex-wrap gap-1.5">
                {skill.tags.map((tag) => (
                  <span key={tag} className="text-xs px-2 py-0.5 rounded-md bg-surface-3 text-muted">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <Link href="/skills" className="inline-flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" />返回技能市场
          </Link>
        </div>
      </div>
    </main><Footer /></>
  );
}
