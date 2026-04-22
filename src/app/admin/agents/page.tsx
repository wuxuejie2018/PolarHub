"use client";

import { useState } from "react";
import { Search, Plus, MoreVertical, Bot, Code, FileText, Image, Search as SearchIcon, Sparkles } from "lucide-react";

const mockAgents = [
  { id: 1, name: "全能助理", desc: "通用 AI 助手,处理日常各类任务", icon: Bot, users: 35800, status: "published", model: "GPT-4o" },
  { id: 2, name: "代码助手", desc: "专业编程助手,支持多语言代码生成与审查", icon: Code, users: 12500, status: "published", model: "Claude 4 Sonnet" },
  { id: 3, name: "文档分析师", desc: "智能文档解析,快速提取关键信息与摘要", icon: FileText, users: 8300, status: "published", model: "GPT-4o" },
  { id: 4, name: "创意画师", desc: "AI 图像生成专家,支持多种风格与场景", icon: Image, users: 15200, status: "published", model: "DALL-E 3" },
  { id: 5, name: "智能搜索", desc: "联网搜索助手,实时获取最新信息", icon: SearchIcon, users: 20100, status: "draft", model: "DeepSeek R1" },
  { id: 6, name: "学术顾问", desc: "论文写作与学术研究辅助专家", icon: Sparkles, users: 6700, status: "published", model: "Claude 4 Opus" },
];

export default function AgentsPage() {
  const [search, setSearch] = useState("");
  const filtered = mockAgents.filter((a) => a.name.includes(search) || a.desc.includes(search));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          <input
            type="text"
            placeholder="搜索助手..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface border border-border text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-primary/50"
          />
        </div>
        <button className="px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-light text-white text-sm font-medium transition-colors flex items-center gap-2">
          <Plus className="w-4 h-4" />
          创建助手
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((agent) => (
          <div key={agent.id} className="p-5 rounded-2xl border border-border bg-surface hover:bg-surface-2 transition-colors">
            <div className="flex items-start justify-between mb-3">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <agent.icon className="w-6 h-6 text-primary-light" />
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-xs px-2 py-1 rounded-full ${
                  agent.status === "published" ? "bg-emerald-500/10 text-emerald-400" : "bg-amber-500/10 text-amber-400"
                }`}>
                  {agent.status === "published" ? "已发布" : "草稿"}
                </span>
                <button className="p-1 rounded-lg hover:bg-surface-3 text-muted">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>
            </div>
            <h3 className="text-base font-semibold text-foreground mb-1">{agent.name}</h3>
            <p className="text-sm text-muted mb-3">{agent.desc}</p>
            <div className="flex items-center justify-between text-xs text-muted">
              <span>模型: {agent.model}</span>
              <span>{agent.users.toLocaleString()} 用户</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
