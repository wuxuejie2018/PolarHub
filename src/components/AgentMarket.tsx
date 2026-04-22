import { Bot, Sparkles, Code, FileText, Image, Search } from "lucide-react";

const agents = [
  { name: "代码助手", desc: "专业编程助手,支持多语言代码生成与审查", icon: Code, tag: "开发", users: "12.5k" },
  { name: "文档分析师", desc: "智能文档解析,快速提取关键信息与摘要", icon: FileText, tag: "效率", users: "8.3k" },
  { name: "创意画师", desc: "AI 图像生成专家,支持多种风格与场景", icon: Image, tag: "创意", users: "15.2k" },
  { name: "智能搜索", desc: "联网搜索助手,实时获取最新信息", icon: Search, tag: "搜索", users: "20.1k" },
  { name: "全能助理", desc: "通用 AI 助手,处理日常各类任务", icon: Bot, tag: "通用", users: "35.8k" },
  { name: "学术顾问", desc: "论文写作与学术研究辅助专家", icon: Sparkles, tag: "学术", users: "6.7k" },
];

export default function AgentMarket() {
  return (
    <section id="agents" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="gradient-text">助手市场</span>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            500+ 社区助手,覆盖开发,设计,写作,学术等各领域
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {agents.map((a) => (
            <div
              key={a.name}
              className="group p-6 rounded-2xl border border-border bg-surface hover:bg-surface-2 transition-all hover:border-primary/30 cursor-pointer"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <a.icon className="w-6 h-6 text-primary-light" />
                </div>
                <span className="text-xs px-2 py-1 rounded-full bg-surface-3 text-muted">{a.tag}</span>
              </div>
              <h3 className="text-lg font-semibold mb-1 text-foreground">{a.name}</h3>
              <p className="text-sm text-muted mb-3">{a.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted">{a.users} 用户使用</span>
                <button className="text-xs px-3 py-1 rounded-lg bg-primary/10 text-primary-light hover:bg-primary/20 transition-colors">
                  添加
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
