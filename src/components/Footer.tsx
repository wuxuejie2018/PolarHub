import { Bot, Globe, X } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Bot className="w-7 h-7 text-primary-light" />
              <span className="text-lg font-bold gradient-text">PolarHub</span>
            </Link>
            <p className="text-sm text-muted leading-relaxed">
              工作与生活的终极空间.同 Agent 团队一起无限进步.
            </p>
            <div className="flex gap-3 mt-4">
              <a href="#" className="p-2 rounded-lg hover:bg-surface-2 text-muted hover:text-foreground transition-colors">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-lg hover:bg-surface-2 text-muted hover:text-foreground transition-colors">
                <X className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">产品</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-muted hover:text-foreground transition-colors">PolarChat</a></li>
              <li><a href="#" className="text-sm text-muted hover:text-foreground transition-colors">Polar TTS</a></li>
              <li><a href="#" className="text-sm text-muted hover:text-foreground transition-colors">Polar UI</a></li>
              <li><a href="#" className="text-sm text-muted hover:text-foreground transition-colors">Polar Icons</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">资源</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-muted hover:text-foreground transition-colors">文档</a></li>
              <li><a href="#" className="text-sm text-muted hover:text-foreground transition-colors">更新日志</a></li>
              <li><a href="#" className="text-sm text-muted hover:text-foreground transition-colors">博客</a></li>
              <li><a href="#" className="text-sm text-muted hover:text-foreground transition-colors">社区</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">关于</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-muted hover:text-foreground transition-colors">关于我们</a></li>
              <li><a href="#" className="text-sm text-muted hover:text-foreground transition-colors">隐私政策</a></li>
              <li><a href="#" className="text-sm text-muted hover:text-foreground transition-colors">服务条款</a></li>
              <li><Link href="/admin" className="text-sm text-muted hover:text-foreground transition-colors">管理后台</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center">
          <p className="text-sm text-muted">
            &copy; 2024 PolarHub. All rights reserved. Made with love by PolarHub Team.
          </p>
        </div>
      </div>
    </footer>
  );
}
