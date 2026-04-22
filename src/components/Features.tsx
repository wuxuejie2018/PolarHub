import {
  Brain,
  Puzzle,
  BookOpen,
  Mic,
  Users,
  Shield,
  Layers,
  Globe,
  Cpu,
  Palette,
  MessageSquare,
  Download,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "多模型服务商",
    desc: "支持 50+ AI 模型服务商,包括 OpenAI, Claude, Gemini, DeepSeek, Ollama 等,统一抽象层无缝切换.",
    color: "text-violet-400",
    bg: "bg-violet-500/10",
  },
  {
    icon: Puzzle,
    title: "插件生态系统",
    desc: "支持 MCP 协议插件,一键安装市场插件,支持自定义插件开发,无限扩展 AI 能力边界.",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
  },
  {
    icon: BookOpen,
    title: "知识库 & RAG",
    desc: "内置 RAG 引擎,支持 PDF, DOCX, 代码文件等多格式文档上传,智能分块与向量检索.",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  {
    icon: Mic,
    title: "语音对话",
    desc: "集成 TTS 与 STT 能力,支持 OpenAI Audio, Edge Speech 等多种语音引擎,实现自然语音交互.",
    color: "text-amber-400",
    bg: "bg-amber-500/10",
  },
  {
    icon: Users,
    title: "多智能体协作",
    desc: "创建专属 AI 助手团队,支持多 Agent 对话与 Supervisor 模式,500+ 社区助手可用.",
    color: "text-pink-400",
    bg: "bg-pink-500/10",
  },
  {
    icon: Shield,
    title: "认证与权限",
    desc: "集成 Better Auth,支持邮箱/社交登录/MFA,基于角色的访问控制(RBAC)与 OAuth2 能力.",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    icon: Palette,
    title: "主题定制",
    desc: "支持亮色/暗色主题切换,自定义配色方案,PWA 离线支持,移动端响应式设计.",
    color: "text-rose-400",
    bg: "bg-rose-500/10",
  },
  {
    icon: Cpu,
    title: "高级推理",
    desc: "支持思维链可视化,对话分支探索,兼容 o1, DeepSeek R1, Claude 等推理模型.",
    color: "text-orange-400",
    bg: "bg-orange-500/10",
  },
  {
    icon: Layers,
    title: "多端部署",
    desc: "支持 Vercel, Docker, 桌面端(Electron)等多种部署方式,内置 PgLite 本地数据库.",
    color: "text-teal-400",
    bg: "bg-teal-500/10",
  },
  {
    icon: Globe,
    title: "国际化",
    desc: "内置多语言支持,覆盖中文,英文,日文等主流语言,自动检测用户语言偏好.",
    color: "text-indigo-400",
    bg: "bg-indigo-500/10",
  },
  {
    icon: MessageSquare,
    title: "Artifacts 支持",
    desc: "支持 AI 生成可交互的 Artifacts,包括代码预览,图表渲染,文档编辑等丰富内容形式.",
    color: "text-sky-400",
    bg: "bg-sky-500/10",
  },
  {
    icon: Download,
    title: "图像与视频生成",
    desc: "集成 DALL-E 3, MidJourney, Pollinations 等图像生成服务,支持多媒体内容创作.",
    color: "text-fuchsia-400",
    bg: "bg-fuchsia-500/10",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="gradient-text">强大功能</span>,开箱即用
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            一站式 AI 对话平台,集成你所需的一切能力
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="group p-6 rounded-2xl border border-border bg-surface hover:bg-surface-2 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className={`w-12 h-12 rounded-xl ${f.bg} flex items-center justify-center mb-4`}>
                <f.icon className={`w-6 h-6 ${f.color}`} />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">{f.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
