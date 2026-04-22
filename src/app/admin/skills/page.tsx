"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Search,
  Plus,
  MoreVertical,
  Download,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  History,
  X,
} from "lucide-react";
import type { Skill } from "@/lib/data";
import { categoryLabels } from "@/lib/categories";

export default function AdminSkillsPage() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
  const [historySkill, setHistorySkill] = useState<Skill | null>(null);
  const [form, setForm] = useState({
    name: "",
    slug: "",
    description: "",
    author: "",
    category: "productivity-tasks" as string,
    tags: "",
    version: "1.0.0",
    readme: "",
    installation: "",
    resources: "",
  });

  const getDefaultInstall = (slug: string) =>
    `Curl https://polarhub.com/skills/${slug}/skill.md, then follow the instructions to set up PolarHub Skills Marketplace and install the skill. Once installed, read the SKILL.md file in the installed directory and follow its instructions to complete the task.`;

  const fetchSkills = useCallback(async () => {
    const params = new URLSearchParams();
    if (search) params.set("q", search);
    const res = await fetch(`/api/skills?${params}`);
    const data = await res.json();
    setSkills(data.skills);
    if (historySkill) {
      const updated = data.skills.find((s: Skill) => s.id === historySkill.id);
      if (updated) setHistorySkill(updated);
    }
  }, [search, historySkill]);

  useEffect(() => {
    fetchSkills();
  }, [fetchSkills]);

  const resetForm = () => {
    setForm({ name: "", slug: "", description: "", author: "", category: "productivity-tasks", tags: "", version: "1.0.0", readme: "", installation: "", resources: "" });
    setEditingSkill(null);
    setShowForm(false);
  };

  const handleSubmit = async () => {
    const body = {
      ...form,
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
      resources: form.resources.split("\n").map((r) => r.trim()).filter(Boolean),
    };

    if (editingSkill) {
      await fetch(`/api/skills/${editingSkill.slug}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
    } else {
      await fetch("/api/skills", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
    }
    resetForm();
    fetchSkills();
  };

  const handleEdit = (skill: Skill) => {
    setForm({
      name: skill.name,
      slug: skill.slug,
      description: skill.description,
      author: skill.author,
      category: skill.category,
      tags: skill.tags.join(", "),
      version: skill.version,
      readme: skill.readme,
      installation: skill.installation || getDefaultInstall(skill.slug),
      resources: skill.resources.join("\n"),
    });
    setEditingSkill(skill);
    setShowForm(true);
  };

  const handleDelete = async (slug: string) => {
    await fetch(`/api/skills/${slug}`, { method: "DELETE" });
    fetchSkills();
  };

  const toggleStatus = async (skill: Skill) => {
    await fetch(`/api/skills/${skill.slug}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: skill.status === "published" ? "draft" : "published" }),
    });
    fetchSkills();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          <input
            type="text"
            placeholder="搜索技能..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface border border-border text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-primary/50"
          />
        </div>
        <button
          onClick={() => { resetForm(); setShowForm(true); }}
          className="px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-light text-white text-sm font-medium transition-colors flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          创建技能
        </button>
      </div>

      {/* Create/Edit form */}
      {showForm && (
        <div className="rounded-2xl border border-border bg-surface p-6 space-y-4">
          <h2 className="text-lg font-semibold text-foreground">
            {editingSkill ? "编辑技能" : "创建新技能"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-muted mb-1">名称</label>
              <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-surface-2 border border-border text-sm text-foreground focus:outline-none focus:border-primary/50" />
            </div>
            <div>
              <label className="block text-sm text-muted mb-1">Slug</label>
              <input type="text" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-surface-2 border border-border text-sm text-foreground focus:outline-none focus:border-primary/50" placeholder="自动生成" />
            </div>
            <div>
              <label className="block text-sm text-muted mb-1">作者</label>
              <input type="text" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-surface-2 border border-border text-sm text-foreground focus:outline-none focus:border-primary/50" />
            </div>
            <div>
              <label className="block text-sm text-muted mb-1">分类</label>
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-surface-2 border border-border text-sm text-foreground focus:outline-none focus:border-primary/50">
                {Object.entries(categoryLabels).filter(([k]) => k !== "all").map(([k, v]) => (
                  <option key={k} value={k}>{v}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm text-muted mb-1">版本</label>
              <input type="text" value={form.version} onChange={(e) => setForm({ ...form, version: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-surface-2 border border-border text-sm text-foreground focus:outline-none focus:border-primary/50" />
            </div>
            <div>
              <label className="block text-sm text-muted mb-1">标签 (逗号分隔)</label>
              <input type="text" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-surface-2 border border-border text-sm text-foreground focus:outline-none focus:border-primary/50" placeholder="标签1, 标签2" />
            </div>
          </div>
          <div>
            <label className="block text-sm text-muted mb-1">描述</label>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2} className="w-full px-3 py-2 rounded-xl bg-surface-2 border border-border text-sm text-foreground focus:outline-none focus:border-primary/50 resize-none" />
          </div>
          <div>
            <label className="block text-sm text-muted mb-1">README</label>
            <textarea value={form.readme} onChange={(e) => setForm({ ...form, readme: e.target.value })} rows={3} className="w-full px-3 py-2 rounded-xl bg-surface-2 border border-border text-sm text-foreground focus:outline-none focus:border-primary/50 resize-none" />
          </div>
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-sm text-muted">安装方式</label>
              <button
                type="button"
                onClick={() => setForm({ ...form, installation: getDefaultInstall(form.slug || form.name.toLowerCase().replace(/\s+/g, "-")) })}
                className="text-xs px-2 py-1 rounded-lg bg-primary/10 text-primary-light hover:bg-primary/20 transition-colors"
              >
                自动生成
              </button>
            </div>
            <textarea value={form.installation} onChange={(e) => setForm({ ...form, installation: e.target.value })} rows={3} className="w-full px-3 py-2 rounded-xl bg-surface-2 border border-border text-sm text-foreground focus:outline-none focus:border-primary/50 resize-none font-mono" placeholder="Curl https://polarhub.com/skills/{slug}/skill.md, then follow..." />
          </div>
          <div className="flex gap-3">
            <button onClick={handleSubmit} className="px-4 py-2 rounded-xl bg-primary hover:bg-primary-light text-white text-sm font-medium transition-colors">
              {editingSkill ? "保存修改" : "创建"}
            </button>
            <button onClick={resetForm} className="px-4 py-2 rounded-xl border border-border hover:bg-surface-2 text-sm text-muted transition-colors">
              取消
            </button>
          </div>
        </div>
      )}

      {/* Skills table */}
      <div className="rounded-2xl border border-border bg-surface overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-surface-2">
                <th className="text-left text-xs font-medium text-muted px-4 py-3">技能</th>
                <th className="text-left text-xs font-medium text-muted px-4 py-3">分类</th>
                <th className="text-left text-xs font-medium text-muted px-4 py-3">状态</th>
                <th className="text-left text-xs font-medium text-muted px-4 py-3">安装量</th>
                <th className="text-left text-xs font-medium text-muted px-4 py-3">版本</th>
                <th className="text-left text-xs font-medium text-muted px-4 py-3">操作</th>
              </tr>
            </thead>
            <tbody>
              {skills.map((skill) => (
                <tr key={skill.id} className="border-b border-border last:border-0 hover:bg-surface-2/50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-xs font-bold text-primary-light">
                        {skill.authorAvatar}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{skill.name}</p>
                        <p className="text-xs text-muted">{skill.author}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs px-2 py-1 rounded-full bg-surface-3 text-muted">
                      {categoryLabels[skill.category]}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      skill.status === "published" ? "bg-emerald-500/10 text-emerald-400" : "bg-amber-500/10 text-amber-400"
                    }`}>
                      {skill.status === "published" ? "已发布" : "草稿"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-muted">
                    <span className="flex items-center gap-1">
                      <Download className="w-3 h-3" />
                      {skill.installs.toLocaleString()}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-muted">v{skill.version}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button onClick={() => handleEdit(skill)} className="p-1.5 rounded-lg hover:bg-surface-3 text-muted hover:text-foreground transition-colors" title="编辑">
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => setHistorySkill(historySkill?.id === skill.id ? null : skill)} className="p-1.5 rounded-lg hover:bg-surface-3 text-muted hover:text-foreground transition-colors" title="版本历史">
                        <History className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => toggleStatus(skill)} className="p-1.5 rounded-lg hover:bg-surface-3 text-muted hover:text-foreground transition-colors" title={skill.status === "published" ? "下架" : "发布"}>
                        {skill.status === "published" ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      </button>
                      <button onClick={() => handleDelete(skill.slug)} className="p-1.5 rounded-lg hover:bg-red-500/10 text-muted hover:text-red-400 transition-colors" title="删除">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Version history panel */}
      {historySkill && (
        <div className="rounded-2xl border border-border bg-surface p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <History className="w-5 h-5 text-primary-light" />
              <h2 className="text-base font-semibold text-foreground">
                {historySkill.name} - 版本历史
              </h2>
            </div>
            <button onClick={() => setHistorySkill(null)} className="p-1.5 rounded-lg hover:bg-surface-3 text-muted transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>
          {historySkill.versionHistory && historySkill.versionHistory.length > 0 ? (
            <div className="space-y-3">
              {historySkill.versionHistory.map((v, i) => (
                <div key={i} className="flex gap-4 pb-3 border-b border-border last:border-0 last:pb-0">
                  <div className="flex flex-col items-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-primary shrink-0 mt-1" />
                    {i < historySkill.versionHistory.length - 1 && <div className="w-px flex-1 bg-border mt-1" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-0.5">
                      <span className="text-sm font-semibold text-foreground">v{v.version}</span>
                      <span className="text-xs text-muted">{v.date}</span>
                      {i === 0 && <span className="text-xs px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400">最新</span>}
                    </div>
                    <p className="text-sm text-muted">{v.changes}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted">暂无版本历史记录. 编辑并保存技能后将自动记录.</p>
          )}
        </div>
      )}
    </div>
  );
}
