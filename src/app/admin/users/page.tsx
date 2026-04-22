"use client";

import { useState } from "react";
import { Search, MoreVertical, Shield, UserCheck, UserX } from "lucide-react";

const mockUsers = [
  { id: 1, name: "张三", email: "zhangsan@example.com", role: "admin", status: "active", joined: "2024-01-15", conversations: 1250 },
  { id: 2, name: "李四", email: "lisi@example.com", role: "user", status: "active", joined: "2024-02-20", conversations: 890 },
  { id: 3, name: "王五", email: "wangwu@example.com", role: "user", status: "active", joined: "2024-03-10", conversations: 456 },
  { id: 4, name: "赵六", email: "zhaoliu@example.com", role: "user", status: "inactive", joined: "2024-04-05", conversations: 23 },
  { id: 5, name: "孙七", email: "sunqi@example.com", role: "user", status: "active", joined: "2024-05-18", conversations: 678 },
  { id: 6, name: "周八", email: "zhouba@example.com", role: "moderator", status: "active", joined: "2024-06-22", conversations: 345 },
];

export default function UsersPage() {
  const [search, setSearch] = useState("");
  const filtered = mockUsers.filter(
    (u) => u.name.includes(search) || u.email.includes(search)
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          <input
            type="text"
            placeholder="搜索用户..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface border border-border text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-primary/50"
          />
        </div>
        <button className="px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-light text-white text-sm font-medium transition-colors">
          添加用户
        </button>
      </div>

      <div className="rounded-2xl border border-border bg-surface overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-surface-2">
                <th className="text-left text-xs font-medium text-muted px-4 py-3">用户</th>
                <th className="text-left text-xs font-medium text-muted px-4 py-3">角色</th>
                <th className="text-left text-xs font-medium text-muted px-4 py-3">状态</th>
                <th className="text-left text-xs font-medium text-muted px-4 py-3">对话数</th>
                <th className="text-left text-xs font-medium text-muted px-4 py-3">注册时间</th>
                <th className="text-left text-xs font-medium text-muted px-4 py-3">操作</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((user) => (
                <tr key={user.id} className="border-b border-border last:border-0 hover:bg-surface-2/50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-medium text-primary-light">
                        {user.name[0]}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{user.name}</p>
                        <p className="text-xs text-muted">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full ${
                      user.role === "admin" ? "bg-amber-500/10 text-amber-400" :
                      user.role === "moderator" ? "bg-blue-500/10 text-blue-400" :
                      "bg-surface-3 text-muted"
                    }`}>
                      {user.role === "admin" && <Shield className="w-3 h-3" />}
                      {user.role}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 text-xs ${
                      user.status === "active" ? "text-emerald-400" : "text-red-400"
                    }`}>
                      {user.status === "active" ? <UserCheck className="w-3 h-3" /> : <UserX className="w-3 h-3" />}
                      {user.status === "active" ? "活跃" : "停用"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-muted">{user.conversations.toLocaleString()}</td>
                  <td className="px-4 py-3 text-sm text-muted">{user.joined}</td>
                  <td className="px-4 py-3">
                    <button className="p-1.5 rounded-lg hover:bg-surface-3 text-muted transition-colors">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
