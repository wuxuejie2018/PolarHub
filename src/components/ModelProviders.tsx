const models = [
  { name: "OpenAI", models: "GPT-4o, o1, DALL-E 3", color: "from-green-500/20 to-emerald-500/20", border: "border-green-500/20" },
  { name: "Anthropic", models: "Claude 4 Opus, Sonnet, Haiku", color: "from-orange-500/20 to-amber-500/20", border: "border-orange-500/20" },
  { name: "Google", models: "Gemini 3.0 Pro, Flash", color: "from-blue-500/20 to-cyan-500/20", border: "border-blue-500/20" },
  { name: "DeepSeek", models: "DeepSeek R1, V3, Coder", color: "from-violet-500/20 to-purple-500/20", border: "border-violet-500/20" },
  { name: "Meta", models: "Llama 4, Llama 3.3", color: "from-sky-500/20 to-blue-500/20", border: "border-sky-500/20" },
  { name: "Ollama", models: "本地模型部署", color: "from-pink-500/20 to-rose-500/20", border: "border-pink-500/20" },
];

export default function ModelProviders() {
  return (
    <section id="models" className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            支持 <span className="gradient-text">50+</span> 模型服务商
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            统一抽象层,一键切换不同 AI 模型,找到最适合你的选择
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {models.map((m) => (
            <div
              key={m.name}
              className={`p-6 rounded-2xl border ${m.border} bg-gradient-to-br ${m.color} hover:scale-[1.02] transition-transform`}
            >
              <h3 className="text-xl font-bold mb-1 text-foreground">{m.name}</h3>
              <p className="text-sm text-muted">{m.models}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted text-sm">
            还支持 AWS Bedrock, Azure OpenAI, Groq, Together AI, Mistral, Perplexity 等更多服务商...
          </p>
        </div>
      </div>
    </section>
  );
}
