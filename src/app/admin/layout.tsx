"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Bot,
  Cpu,
  Puzzle,
  Settings,
  ArrowLeft,
  Menu,
  X,
  Wrench,
} from "lucide-react";
import { useState } from "react";

const sidebarLinks = [
  { label: "仪表盘", href: "/admin", icon: LayoutDashboard },
  { label: "用户管理", href: "/admin/users", icon: Users },
  { label: "助手管理", href: "/admin/agents", icon: Bot },
  { label: "技能管理", href: "/admin/skills", icon: Wrench },
  { label: "助手管理", href: "/admin/agents", icon: Bot },
  { label: "模型配置", href: "/admin/models", icon: Cpu },
  { label: "插件管理", href: "/admin/plugins", icon: Puzzle },
  { label: "系统设置", href: "/admin/settings", icon: Settings },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-background">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-surface border-r border-border flex flex-col transition-transform lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between h-16 px-4 border-b border-border">
          <Link href="/admin" className="flex items-center gap-2">
            <Bot className="w-7 h-7 text-primary-light" />
            <span className="font-bold gradient-text">PolarHub 管理</span>
          </Link>
          <button
            className="lg:hidden text-muted"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {sidebarLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  active
                    ? "bg-primary/10 text-primary-light font-medium"
                    : "text-muted hover:text-foreground hover:bg-surface-2"
                }`}
                onClick={() => setSidebarOpen(false)}
              >
                <link.icon className="w-5 h-5" />
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            返回首页
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 border-b border-border bg-surface flex items-center px-4 lg:px-8 gap-4">
          <button
            className="lg:hidden text-muted"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
          <h1 className="text-lg font-semibold text-foreground">
            {sidebarLinks.find((l) => l.href === pathname)?.label || "管理后台"}
          </h1>
        </header>
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
