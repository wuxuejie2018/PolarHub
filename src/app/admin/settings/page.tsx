"use client";

import { useState } from "react";
import { Save } from "lucide-react";

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    siteName: "PolarHub",
    siteDesc: "工作与生活的终极空间",
    defaultModel: "gpt-4o",
    maxTokens: "4096",
    enableRegistration: true,
    enablePlugins: true,
    enableKnowledgeBase: true,
    enableTTS: true,
    theme: "dark",
    language: "zh-CN",
  });

  const update = (key: string, value: string | boolean) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="max-w-2xl space-y-8">
      {/* General */}
      <div className="rounded-2xl border border-border bg-surface p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">基本设置</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-muted mb-1.5">站点名称</label>
            <input
              type="text"
              value={settings.siteName}
              onChange={(e) => update("siteName", e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-surface-2 border border-border text-sm text-foreground focus:outline-none focus:border-primary/50"
            />
          </div>
          <div>
            <label className="block text-sm text-muted mb-1.5">站点描述</label>
            <input
              type="text"
              value={settings.siteDesc}
              onChange={(e) => update("siteDesc", e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-surface-2 border border-border text-sm text-foreground focus:outline-none focus:border-primary/50"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-muted mb-1.5">默认语言</label>
              <select
                value={settings.language}
                onChange={(e) => update("language", e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-surface-2 border border-border text-sm text-foreground focus:outline-none focus:border-primary/50"
              >
                <option value="zh-CN">简体中文</option>
                <option value="en">English</option>
                <option value="ja">日本語</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-muted mb-1.5">主题</label>
              <select
                value={settings.theme}
                onChange={(e) => update("theme", e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-surface-2 border border-border text-sm text-foreground focus:outline-none focus:border-primary/50"
              >
                <option value="dark">暗色</option>
                <option value="light">亮色</option>
                <option value="auto">跟随系统</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Model settings */}
      <div className="rounded-2xl border border-border bg-surface p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">模型设置</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-muted mb-1.5">默认模型</label>
            <select
              value={settings.defaultModel}
              onChange={(e) => update("defaultModel", e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-surface-2 border border-border text-sm text-foreground focus:outline-none focus:border-primary/50"
            >
              <option value="gpt-4o">GPT-4o</option>
              <option value="claude-4-sonnet">Claude 4 Sonnet</option>
              <option value="gemini-3-pro">Gemini 3.0 Pro</option>
              <option value="deepseek-r1">DeepSeek R1</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-muted mb-1.5">最大 Token 数</label>
            <input
              type="number"
              value={settings.maxTokens}
              onChange={(e) => update("maxTokens", e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-surface-2 border border-border text-sm text-foreground focus:outline-none focus:border-primary/50"
            />
          </div>
        </div>
      </div>

      {/* Feature toggles */}
      <div className="rounded-2xl border border-border bg-surface p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">功能开关</h2>
        <div className="space-y-4">
          {[
            { key: "enableRegistration", label: "开放注册", desc: "允许新用户注册账号" },
            { key: "enablePlugins", label: "插件系统", desc: "启用插件市场和自定义插件" },
            { key: "enableKnowledgeBase", label: "知识库", desc: "启用文档上传和 RAG 检索" },
            { key: "enableTTS", label: "语音功能", desc: "启用 TTS 和 STT 语音交互" },
          ].map((item) => (
            <div key={item.key} className="flex items-center justify-between py-2">
              <div>
                <p className="text-sm font-medium text-foreground">{item.label}</p>
                <p className="text-xs text-muted">{item.desc}</p>
              </div>
              <button
                onClick={() => update(item.key, !settings[item.key as keyof typeof settings])}
                className={`w-11 h-6 rounded-full transition-colors relative ${
                  settings[item.key as keyof typeof settings] ? "bg-primary" : "bg-surface-3"
                }`}
              >
                <div className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-transform ${
                  settings[item.key as keyof typeof settings] ? "translate-x-5.5" : "translate-x-0.5"
                }`} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <button className="px-6 py-2.5 rounded-xl bg-primary hover:bg-primary-light text-white text-sm font-medium transition-colors flex items-center gap-2">
        <Save className="w-4 h-4" />
        保存设置
      </button>
    </div>
  );
}
