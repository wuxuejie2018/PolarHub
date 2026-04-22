"use client";

import { useState } from "react";
import { Search, Download, Trash2, ExternalLink } from "lucide-react";

const mockPlugins = [
  { id: 1, name: "Web Search", desc: "联网搜索插件,实时获取网络信息", version: "2.1.0", installed: true, downloads: "45.2k" },
  { id: 2, name: "PDF Reader", desc: "PDF 文档解析与内容提取", version: "1.8.3", installed: true, downloads: "32.1k" },
  { id: 3, name: "Code Interpreter", desc: "代码执行与数据分析沙箱", version: "3.0.1", installed: true, downloads: "28.7k" },
  { id: 4, name: "Image Generator", desc: "AI 图像生成与编辑工具", version: "2.5.0", installed: false, downloads: "51.3k" },
  { id: 5, name: "Weather", desc: "全球天气查询与预报", version: "1.2.0", installed: false, downloads: "18.9k" },
  { id: 6, name: "Calculator", desc: "高级数学计算与公式求解", version: "1.5.2", installed: true, downloads: "22.4k" },
  { id: 7, name: "Translator", desc: "多语言翻译插件,支持 100+ 语言", version: "2.0.0", installed: false, downloads: "38.6k" },
  { id: 8, name: "Database Query", desc: "数据库查询与可视化工具", version: "1.1.0", installed: false, downloads: "12.8k" },
];

export default function PluginsPage() {
  const [search, setSearch] = useState("");
  const [plugins, setPlugins] = useState(mockPlugins);
  const filtered = plugins.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.desc.includes(search));

  const toggleInstall = (id: number) => {
    setPlugins((prev) =>
      prev.map((p) => (p.id === id ? { ...p, installed: !p.installed } : p))
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          <input
            type="text"
            placeholder="搜索插件..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface border border-border text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-primary/50"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((plugin) => (
          <div key={plugin.id} className="p-5 rounded-2xl border border-border bg-surface hover:bg-surface-2 transition-colors">
            <div className="flex items-start justify-between mb-2">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-semibold text-foreground">{plugin.name}</h3>
                  <span className="text-xs text-muted">v{plugin.version}</span>
                </div>
                <p className="text-sm text-muted mt-1">{plugin.desc}</p>
              </div>
            </div>
            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center gap-3 text-xs text-muted">
                <span className="flex items-center gap-1">
                  <Download className="w-3 h-3" />
                  {plugin.downloads}
                </span>
                <a href="#" className="flex items-center gap-1 hover:text-foreground transition-colors">
                  <ExternalLink className="w-3 h-3" />
                  详情
                </a>
              </div>
              <div className="flex items-center gap-2">
                {plugin.installed && (
                  <button
                    onClick={() => toggleInstall(plugin.id)}
                    className="p-1.5 rounded-lg hover:bg-red-500/10 text-muted hover:text-red-400 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
                <button
                  onClick={() => toggleInstall(plugin.id)}
                  className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-colors ${
                    plugin.installed
                      ? "bg-emerald-500/10 text-emerald-400"
                      : "bg-primary/10 text-primary-light hover:bg-primary/20"
                  }`}
                >
                  {plugin.installed ? "已安装" : "安装"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
