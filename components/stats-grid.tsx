import { TrendingUp, Target, Code, MessageSquare } from "lucide-react"

const stats = [
  {
    label: "Average Score",
    value: "87.5%",
    change: "+12.3%",
    trend: "up",
    icon: Target,
    bgColor: "bg-[hsl(var(--green))]/15",
    iconColor: "text-[hsl(var(--green))]",
  },
  {
    label: "Interviews Completed",
    value: "23",
    change: "+8 this month",
    trend: "up",
    icon: TrendingUp,
    bgColor: "bg-[hsl(var(--cyan))]/15",
    iconColor: "text-[hsl(var(--cyan))]",
  },
  {
    label: "Code Efficiency",
    value: "92%",
    change: "+5.1%",
    trend: "up",
    icon: Code,
    bgColor: "bg-primary/15",
    iconColor: "text-primary",
  },
  {
    label: "Communication Rating",
    value: "4.8/5",
    change: "Excellent",
    trend: "neutral",
    icon: MessageSquare,
    bgColor: "bg-[hsl(var(--orange))]/15",
    iconColor: "text-[hsl(var(--orange))]",
  },
]

export function StatsGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-xl border border-border bg-card p-6 hover:border-primary/30 transition-all"
        >
          <div className="flex items-start justify-between mb-4">
            <div className={`p-2 rounded-lg ${stat.bgColor}`}>
              <stat.icon className={`w-5 h-5 ${stat.iconColor}`} />
            </div>
            <span className="text-xs font-medium text-[hsl(var(--green))]">{stat.change}</span>
          </div>
          <p className="text-3xl font-bold mb-1 text-foreground">{stat.value}</p>
          <p className="text-sm text-muted-foreground">{stat.label}</p>
        </div>
      ))}
    </div>
  )
}
