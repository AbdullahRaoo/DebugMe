import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, XCircle, Clock } from "lucide-react"

const activities = [
  {
    id: 1,
    title: "Senior Frontend Engineer - React",
    company: "Meta",
    date: "2024-01-15",
    status: "passed",
    score: 92,
  },
  {
    id: 2,
    title: "Full Stack Developer - Node.js",
    company: "Stripe",
    date: "2024-01-12",
    status: "passed",
    score: 88,
  },
  {
    id: 3,
    title: "Backend Engineer - Python",
    company: "OpenAI",
    date: "2024-01-10",
    status: "failed",
    score: 64,
  },
  {
    id: 4,
    title: "DevOps Engineer",
    company: "Vercel",
    date: "2024-01-08",
    status: "passed",
    score: 91,
  },
  {
    id: 5,
    title: "System Design - Senior Level",
    company: "Google",
    date: "2024-01-05",
    status: "passed",
    score: 85,
  },
]

export function RecentActivity() {
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-foreground">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-center justify-between p-4 rounded-lg border border-border bg-background hover:border-primary/30 transition-colors"
            >
              <div className="flex items-center gap-4 flex-1">
                <div
                  className={`p-2 rounded-lg ${
                    activity.status === "passed" ? "bg-[hsl(var(--green))]/15" : "bg-destructive/15"
                  }`}
                >
                  {activity.status === "passed" ? (
                    <CheckCircle className="w-5 h-5 text-[hsl(var(--green))]" />
                  ) : activity.status === "failed" ? (
                    <XCircle className="w-5 h-5 text-destructive" />
                  ) : (
                    <Clock className="w-5 h-5 text-[hsl(var(--orange))]" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground">{activity.title}</p>
                  <p className="text-sm text-muted-foreground">{activity.company}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-sm font-medium text-foreground">{activity.score}%</p>
                  <p className="text-xs text-muted-foreground">{new Date(activity.date).toLocaleDateString()}</p>
                </div>
                <Badge
                  variant={activity.status === "passed" ? "default" : "destructive"}
                  className={`capitalize ${activity.status === "passed" ? "bg-[hsl(var(--green))] hover:bg-[hsl(var(--green))]/90 text-white" : ""}`}
                >
                  {activity.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
