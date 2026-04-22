import {
  Users,
  Bot,
  MessageSquare,
  Cpu,
  TrendingUp,
  Activity,
} from "lucide-react";

const stats = [
  { label: "总用户数", value: "12,458", change: "+12.5%", icon: Users, color: "text-blue-400", bg: "bg-blue-500/10" },
  { label: "活跃助手", value: "536", change: "+8.2%", icon: Bot, color: "text-violet-400", bg: "bg-violet-500/10" },
  { label: "今日对话", value: "45,892", change: "+23.1%", icon: MessageSquare, color: "text-emerald-400", bg: "bg-emerald-500/10" },
  { label: "模型调用", value: "128.5k", change: "+15.7%", icon: Cpu, color: "text-amber-400", bg: "bg-amber-500/10" },
];

const recentActivities = [
  { user: "张三", action: "创建了新助手「代码审查专家」", time: "5 分钟前" },
  { user: "李四", action: "上传了知识库文档 (3 个文件)", time: "12 分钟前" },
  { user: "王五", action: "配置了 DeepSeek R1 模型", time: "28 分钟前" },
  { user: "赵六", action: "安装了 Web Search 插件", time: "1 小时前" },
  { user: "孙七", action: "注册了新账号", time: "2 小时前" },
  { user: "周八", action: "更新了助手「翻译专家」的提示词", time: "3 小时前" },
];

const topAgents = [
  { name: "全能助理", calls: "35,800", trend: "+5.2%" },
  { name: "智能搜索", calls: "20,100", trend: "+12.8%" },
  { name: "创意画师", calls: "15,200", trend: "+3.1%" },
  { name: "代码助手", calls: "12,500", trend: "+8.9%" },
  { name: "文档分析师", calls: "8,300", trend: "+2.4%" },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="p-5 rounded-2xl border border-border bg-surface">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center`}>
                <s.icon className={`w-5 h-5 ${s.color}`} />
              </div>
              <span className="text-xs text-emerald-400 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                {s.change}
              </span>
            </div>
            <p className="text-2xl font-bold text-foreground">{s.value}</p>
            <p className="text-sm text-muted mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent activity */}
        <div className="rounded-2xl border border-border bg-surface p-6">
          <div className="flex items-center gap-2 mb-4">
            <Activity className="w-5 h-5 text-primary-light" />
            <h2 className="text-lg font-semibold text-foreground">最近活动</h2>
          </div>
          <div className="space-y-3">
            {recentActivities.map((a, i) => (
              <div key={i} className="flex items-start gap-3 py-2 border-b border-border last:border-0">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-xs font-medium text-primary-light">
                  {a.user[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground">
                    <span className="font-medium">{a.user}</span> {a.action}
                  </p>
                  <p className="text-xs text-muted mt-0.5">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top agents */}
        <div className="rounded-2xl border border-border bg-surface p-6">
          <div className="flex items-center gap-2 mb-4">
            <Bot className="w-5 h-5 text-primary-light" />
            <h2 className="text-lg font-semibold text-foreground">热门助手</h2>
          </div>
          <div className="space-y-3">
            {topAgents.map((a, i) => (
              <div key={a.name} className="flex items-center gap-3 py-2 border-b border-border last:border-0">
                <span className="w-6 text-center text-sm font-bold text-muted">#{i + 1}</span>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{a.name}</p>
                </div>
                <span className="text-sm text-muted">{a.calls} 次调用</span>
                <span className="text-xs text-emerald-400">{a.trend}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
