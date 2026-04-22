export interface User {
  id: number;
  name: string;
  email: string;
  role: "admin" | "moderator" | "user";
  status: "active" | "inactive";
  joined: string;
  conversations: number;
}

export interface Agent {
  id: number;
  name: string;
  description: string;
  model: string;
  systemPrompt: string;
  status: "published" | "draft";
  users: number;
  createdAt: string;
}

export interface ModelProvider {
  id: string;
  name: string;
  models: string[];
  enabled: boolean;
  apiKey: string;
}

export interface Plugin {
  id: number;
  name: string;
  description: string;
  version: string;
  installed: boolean;
  downloads: string;
}

export type SkillCategory =
  | "all"
  | "agent-to-agent-protocols"
  | "ai-llms"
  | "apple-apps-services"
  | "browser-automation"
  | "calendar-scheduling"
  | "clawdbot-tools"
  | "cli-utilities"
  | "coding-agents-ides"
  | "communication"
  | "data-analytics"
  | "devops-cloud"
  | "finance"
  | "gaming"
  | "git-github"
  | "health-fitness"
  | "image-video-generation"
  | "ios-macos-development"
  | "marketing-sales"
  | "media-streaming"
  | "moltbook"
  | "notes-pkm"
  | "pdf-documents"
  | "personal-development"
  | "productivity-tasks"
  | "search-research"
  | "security-passwords"
  | "self-hosted-automation"
  | "shopping-ecommerce"
  | "smart-home-iot"
  | "speech-transcription"
  | "transportation"
  | "web-frontend-development";

export interface Skill {
  id: number;
  slug: string;
  name: string;
  description: string;
  author: string;
  authorAvatar: string;
  category: SkillCategory;
  tags: string[];
  installs: number;
  version: string;
  status: "published" | "draft";
  createdAt: string;
  updatedAt: string;
  readme: string;
  installation: string;
  resources: string[];
  rating: number;
  license: string;
  stars: number;
  comments: number;
  fileTree: string[];
  versionHistory: { version: string; date: string; changes: string }[];
  agentPrompt: string;
  humanPrompt: string;
}

export interface SiteSettings {
  siteName: string;
  siteDesc: string;
  defaultModel: string;
  maxTokens: number;
  enableRegistration: boolean;
  enablePlugins: boolean;
  enableKnowledgeBase: boolean;
  enableTTS: boolean;
  theme: string;
  language: string;
}

// In-memory mock data store
import { skillsData } from "./skills-data";

export const db: {
  users: User[];
  agents: Agent[];
  skills: Skill[];
  settings: SiteSettings;
} = {
  users: [
    { id: 1, name: "张三", email: "zhangsan@example.com", role: "admin" as const, status: "active" as const, joined: "2024-01-15", conversations: 1250 },
    { id: 2, name: "李四", email: "lisi@example.com", role: "user" as const, status: "active" as const, joined: "2024-02-20", conversations: 890 },
    { id: 3, name: "王五", email: "wangwu@example.com", role: "user" as const, status: "active" as const, joined: "2024-03-10", conversations: 456 },
    { id: 4, name: "赵六", email: "zhaoliu@example.com", role: "user" as const, status: "inactive" as const, joined: "2024-04-05", conversations: 23 },
    { id: 5, name: "孙七", email: "sunqi@example.com", role: "user" as const, status: "active" as const, joined: "2024-05-18", conversations: 678 },
  ],
  agents: [
    { id: 1, name: "全能助理", description: "通用 AI 助手", model: "GPT-4o", systemPrompt: "你是一个全能助理...", status: "published" as const, users: 35800, createdAt: "2024-01-01" },
    { id: 2, name: "代码助手", description: "专业编程助手", model: "Claude 4 Sonnet", systemPrompt: "你是一个代码专家...", status: "published" as const, users: 12500, createdAt: "2024-02-15" },
    { id: 3, name: "创意画师", description: "AI 图像生成专家", model: "DALL-E 3", systemPrompt: "你是一个创意画师...", status: "published" as const, users: 15200, createdAt: "2024-03-01" },
  ],
  skills: skillsData,
  settings: {
    siteName: "PolarHub",
    siteDesc: "工作与生活的终极空间",
    defaultModel: "gpt-4o",
    maxTokens: 4096,
    enableRegistration: true,
    enablePlugins: true,
    enableKnowledgeBase: true,
    enableTTS: true,
    theme: "dark",
    language: "zh-CN",
  } as SiteSettings,
};
