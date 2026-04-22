"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  Bot,
  Globe,
} from "lucide-react";

const navLinks = [
  { label: "功能", href: "#features" },
  { label: "模型", href: "#models" },
  { label: "技能市场", href: "/skills" },
  { label: "助手市场", href: "#agents" },
  { label: "文档", href: "#docs" },
  { label: "管理后台", href: "/admin" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <Bot className="w-8 h-8 text-primary-light" />
            <span className="text-xl font-bold gradient-text">PolarHub</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-muted hover:text-foreground transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://github.com/lobehub"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg hover:bg-surface-2 transition-colors text-muted hover:text-foreground"
            >
              <Globe className="w-5 h-5" />
            </a>
            <button className="px-4 py-2 text-sm rounded-lg bg-primary hover:bg-primary-light transition-colors text-white font-medium">
              开始使用
            </button>
          </div>

          <button
            className="md:hidden p-2 text-muted"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-surface px-4 py-4 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block text-sm text-muted hover:text-foreground"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <button className="w-full mt-2 px-4 py-2 text-sm rounded-lg bg-primary text-white font-medium">
            开始使用
          </button>
        </div>
      )}
    </nav>
  );
}
