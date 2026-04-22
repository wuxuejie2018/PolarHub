import {
  Bot,
  Sparkles,
  Zap,
  ArrowRight,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-glow" style={{ animationDelay: "1.5s" }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-2 border border-border text-sm text-muted mb-8 animate-fade-in">
          <Sparkles className="w-4 h-4 text-accent" />
          <span>多智能体协作平台</span>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
          <span className="gradient-text">同 Agent 团队</span>
          <br />
          <span className="text-foreground">一起无限进步</span>
        </h1>

        <p className="max-w-2xl mx-auto text-lg sm:text-xl text-muted mb-10 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          工作与生活的终极空间。发现、构建并与不断成长的 Agent 队友协作。
          支持多模型、插件生态、知识库和语音对话。
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-in" style={{ animationDelay: "0.3s" }}>
          <button className="px-8 py-3 rounded-xl bg-primary hover:bg-primary-light transition-all text-white font-medium flex items-center gap-2 shadow-lg shadow-primary/25">
            <Zap className="w-5 h-5" />
            立即体验
          </button>
          <button className="px-8 py-3 rounded-xl border border-border hover:bg-surface-2 transition-all text-foreground font-medium flex items-center gap-2">
            查看文档
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Chat preview mockup */}
        <div className="max-w-4xl mx-auto animate-fade-in" style={{ animationDelay: "0.4s" }}>
          <div className="rounded-2xl border border-border bg-surface overflow-hidden shadow-2xl shadow-black/50">
            {/* Window bar */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-surface-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
              </div>
              <div className="flex-1 text-center text-xs text-muted">PolarChat</div>
            </div>
            {/* Chat content */}
            <div className="p-6 space-y-4">
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 text-primary-light" />
                </div>
                <div className="bg-surface-2 rounded-2xl rounded-tl-sm px-4 py-3 max-w-md">
                  <p className="text-sm text-foreground">你好！我是你的 AI 助手。我可以帮你完成各种任务，包括代码编写、文档分析、图像生成等。有什么我可以帮你的吗？</p>
                </div>
              </div>
              <div className="flex gap-3 justify-end">
                <div className="bg-primary/20 rounded-2xl rounded-tr-sm px-4 py-3 max-w-md">
                  <p className="text-sm text-foreground">帮我分析一下这个项目的架构，并给出优化建议</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 text-primary-light" />
                </div>
                <div className="bg-surface-2 rounded-2xl rounded-tl-sm px-4 py-3 max-w-lg">
                  <p className="text-sm text-foreground">好的，让我来分析你的项目架构。我会从以下几个方面进行评估：</p>
                  <ul className="text-sm text-muted mt-2 space-y-1 list-disc list-inside">
                    <li>代码结构与模块化</li>
                    <li>性能优化空间</li>
                    <li>安全性检查</li>
                    <li>可扩展性建议</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
