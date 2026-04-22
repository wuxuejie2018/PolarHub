"use client";

import { useState } from "react";
import { Check, X, Settings } from "lucide-react";

const modelProviders = [
  { name: "OpenAI", models: ["GPT-4o", "GPT-4o-mini", "o1", "DALL-E 3"], enabled: true, apiKey: "sk-****...****3f2a" },
  { name: "Anthropic", models: ["Claude 4 Opus", "Claude 4 Sonnet", "Claude 4 Haiku"], enabled: true, apiKey: "sk-ant-****...****8b1c" },
  { name: "Google", models: ["Gemini 3.0 Pro", "Gemini 3.0 Flash"], enabled: true, apiKey: "AI****...****9d4e" },
  { name: "DeepSeek", models: ["DeepSeek R1", "DeepSeek V3", "DeepSeek Coder"], enabled: false, apiKey: "" },
  { name: "Ollama", models: ["Llama 4", "Qwen 3", "Mistral"], enabled: false, apiKey: "本地部署" },
  { name: "Azure OpenAI", models: ["GPT-4o (Azure)"], enabled: false, apiKey: "" },
];

export default function ModelsPage() {
  const [providers, setProviders] = useState(modelProviders);

  const toggle = (index: number) => {
    setProviders((prev) =>
      prev.map((p, i) => (i === index ? { ...p, enabled: !p.enabled } : p))
    );
  };

  return (
    <div className="space-y-6">
      <p className="text-sm text-muted">配置 AI 模型服务商的 API 密钥和启用状态</p>

      <div className="space-y-4">
        {providers.map((provider, index) => (
          <div key={provider.name} className="rounded-2xl border border-border bg-surface p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <h3 className="text-base font-semibold text-foreground">{provider.name}</h3>
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  provider.enabled ? "bg-emerald-500/10 text-emerald-400" : "bg-surface-3 text-muted"
                }`}>
                  {provider.enabled ? "已启用" : "未启用"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 rounded-lg hover:bg-surface-2 text-muted transition-colors">
                  <Settings className="w-4 h-4" />
                </button>
                <button
                  onClick={() => toggle(index)}
                  className={`w-11 h-6 rounded-full transition-colors relative ${
                    provider.enabled ? "bg-primary" : "bg-surface-3"
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-transform ${
                    provider.enabled ? "translate-x-5.5" : "translate-x-0.5"
                  }`} />
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-3">
              {provider.models.map((model) => (
                <span key={model} className="text-xs px-2.5 py-1 rounded-lg bg-surface-2 text-muted border border-border">
                  {model}
                </span>
              ))}
            </div>

            {provider.apiKey && (
              <div className="flex items-center gap-2 text-xs text-muted">
                <span>API Key:</span>
                <code className="px-2 py-0.5 rounded bg-surface-2 font-mono">{provider.apiKey}</code>
                {provider.enabled ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <X className="w-3.5 h-3.5 text-red-400" />
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
