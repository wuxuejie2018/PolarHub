"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Search,
  Download,
  ArrowUpDown,
  Code,
  Globe,
  Image,
  BarChart3,
  Play,
  Brain,
  Mic,
  Gamepad2,
  Zap,
  MessageCircle,
  LayoutGrid,
  Bot,
  ChevronRight,
  Monitor,
  GitBranch,
  PanelLeft,
  Terminal,
  DollarSign,
  Heart,
  Megaphone,
  StickyNote,
  FileText,
  Shield,
  Server,
  ShoppingCart,
  Wifi,
  Car,
  CalendarDays,
  Lightbulb,
  Smartphone,
  Network,
  Apple,
  Wrench,
  BookOpen,
} from "lucide-react";
import type { Skill, SkillCategory } from "@/lib/data";
import { categoryLabels } from "@/lib/categories";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const categoryIconMap: Record<SkillCategory, React.ReactNode> = {
  all: <LayoutGrid className="w-4 h-4" />,
  "agent-to-agent-protocols": <Network className="w-4 h-4" />,
  "ai-llms": <Brain className="w-4 h-4" />,
  "apple-apps-services": <Apple className="w-4 h-4" />,
  "browser-automation": <Monitor className="w-4 h-4" />,
  "calendar-scheduling": <CalendarDays className="w-4 h-4" />,
  "clawdbot-tools": <Wrench className="w-4 h-4" />,
  "cli-utilities": <Terminal className="w-4 h-4" />,
  "coding-agents-ides": <Code className="w-4 h-4" />,
  communication: <MessageCircle className="w-4 h-4" />,
  "data-analytics": <BarChart3 className="w-4 h-4" />,
  "devops-cloud": <Server className="w-4 h-4" />,
  finance: <DollarSign className="w-4 h-4" />,
  gaming: <Gamepad2 className="w-4 h-4" />,
  "git-github": <GitBranch className="w-4 h-4" />,
  "health-fitness": <Heart className="w-4 h-4" />,
  "image-video-generation": <Image className="w-4 h-4" />,
  "ios-macos-development": <Smartphone className="w-4 h-4" />,
  "marketing-sales": <Megaphone className="w-4 h-4" />,
  "media-streaming": <Play className="w-4 h-4" />,
  moltbook: <BookOpen className="w-4 h-4" />,
  "notes-pkm": <StickyNote className="w-4 h-4" />,
  "pdf-documents": <FileText className="w-4 h-4" />,
  "personal-development": <Lightbulb className="w-4 h-4" />,
  "productivity-tasks": <Zap className="w-4 h-4" />,
  "search-research": <Globe className="w-4 h-4" />,
  "security-passwords": <Shield className="w-4 h-4" />,
  "self-hosted-automation": <Server className="w-4 h-4" />,
  "shopping-ecommerce": <ShoppingCart className="w-4 h-4" />,
  "smart-home-iot": <Wifi className="w-4 h-4" />,
  "speech-transcription": <Mic className="w-4 h-4" />,
  transportation: <Car className="w-4 h-4" />,
  "web-frontend-development": <PanelLeft className="w-4 h-4" />,
};

const sortOptions = [
  { value: "popular", label: "最受欢迎" },
  { value: "latest", label: "最近更新" },
  { value: "name", label: "名称排序" },
];

export default function SkillsPage() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [total, setTotal] = useState(0);
  const [category, setCategory] = useState<SkillCategory>("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("popular");
  const [loading, setLoading] = useState(true);

  const fetchSkills = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    params.set("category", category);
    if (search) params.set("q", search);
    params.set("sort", sort);
    const res = await fetch(`/api/skills?${params}`);
    const data = await res.json();
    setSkills(data.skills);
    setTotal(data.total);
    setLoading(false);
  }, [category, search, sort]);

  useEffect(() => {
    fetchSkills();
  }, [fetchSkills]);

  const categories = Object.keys(categoryLabels) as SkillCategory[];

  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen">
        {/* Hero header */}
        <div className="border-b border-border bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex items-center gap-2 text-sm text-muted mb-3">
              <Link href="/" className="hover:text-foreground transition-colors">首页</Link>
              <ChevronRight className="w-3 h-3" />
              <span className="text-foreground">技能市场</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold mb-3">
              <span className="gradient-text">技能市场</span>
            </h1>
            <p className="text-muted text-lg max-w-2xl">
              发现并安装强大的 AI 技能,扩展你的助手能力边界.支持 MCP 协议,一键集成.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar categories */}
            <aside className="lg:w-56 shrink-0">
              <h3 className="text-xs font-semibold text-muted uppercase tracking-wider mb-3">分类</h3>
              <nav className="space-y-1">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors ${
                      category === cat
                        ? "bg-primary/10 text-primary-light font-medium"
                        : "text-muted hover:text-foreground hover:bg-surface-2"
                    }`}
                  >
                    {categoryIconMap[cat]}
                    <span>{categoryLabels[cat]}</span>
                  </button>
                ))}
              </nav>
            </aside>

            {/* Main content */}
            <div className="flex-1 min-w-0">
              {/* Search and sort bar */}
              <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                  <input
                    type="text"
                    placeholder="搜索技能名称,描述,标签..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface border border-border text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-primary/50"
                  />
                </div>
                <div className="relative">
                  <ArrowUpDown className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted pointer-events-none" />
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="pl-10 pr-8 py-2.5 rounded-xl bg-surface border border-border text-sm text-foreground focus:outline-none focus:border-primary/50 appearance-none cursor-pointer"
                  >
                    {sortOptions.map((o) => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Results count */}
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-muted">
                  共 <span className="text-foreground font-medium">{total}</span> 个技能
                </p>
              </div>

              {/* Skills grid */}
              {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="p-5 rounded-2xl border border-border bg-surface animate-pulse">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-xl bg-surface-3" />
                        <div className="flex-1">
                          <div className="h-4 bg-surface-3 rounded w-24 mb-1" />
                          <div className="h-3 bg-surface-3 rounded w-16" />
                        </div>
                      </div>
                      <div className="h-3 bg-surface-3 rounded w-full mb-2" />
                      <div className="h-3 bg-surface-3 rounded w-3/4" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {skills.map((skill) => (
                    <Link
                      key={skill.id}
                      href={`/skills/${skill.slug}`}
                      className="group p-5 rounded-2xl border border-border bg-surface hover:bg-surface-2 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-sm font-bold text-primary-light">
                          {skill.authorAvatar}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-semibold text-foreground truncate group-hover:text-primary-light transition-colors">
                            {skill.name}
                          </h3>
                          <p className="text-xs text-muted">{skill.author}</p>
                        </div>
                        <span className="text-xs text-muted flex items-center gap-1 shrink-0">
                          <Download className="w-3 h-3" />
                          {skill.installs >= 1000 ? `${(skill.installs / 1000).toFixed(1)}k` : skill.installs}
                        </span>
                      </div>
                      <p className="text-sm text-muted leading-relaxed mb-3 line-clamp-2">
                        {skill.description}
                      </p>
                      <div className="flex items-center gap-2 flex-wrap">
                        {skill.tags.slice(0, 3).map((tag) => (
                          <span key={tag} className="text-xs px-2 py-0.5 rounded-md bg-surface-3 text-muted">
                            {tag}
                          </span>
                        ))}
                        <span className="text-xs text-muted ml-auto">v{skill.version}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              {!loading && skills.length === 0 && (
                <div className="text-center py-20">
                  <Bot className="w-12 h-12 text-muted mx-auto mb-4" />
                  <p className="text-muted">没有找到匹配的技能</p>
                  <p className="text-sm text-muted mt-1">试试其他关键词或分类</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
