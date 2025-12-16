import { Sidebar } from "@/components/sidebar"
import { TopHeader } from "@/components/top-header"
import { Video, Calendar, Clock, TrendingUp, Award, AlertCircle } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const interviews = [
  {
    id: 1,
    company: "TechCorp",
    role: "Senior Frontend Developer",
    date: "2024-01-15",
    duration: "45 min",
    score: 85,
    status: "Excellent",
    feedback: "Strong technical skills, great communication",
    improvements: ["System design depth", "Edge cases handling"],
  },
  {
    id: 2,
    company: "StartupXYZ",
    role: "Full-Stack Engineer",
    date: "2024-01-12",
    duration: "60 min",
    score: 72,
    status: "Good",
    feedback: "Solid coding abilities, needs more confidence",
    improvements: ["API design patterns", "Database optimization"],
  },
  {
    id: 3,
    company: "BigTech Inc",
    role: "React Specialist",
    date: "2024-01-08",
    duration: "50 min",
    score: 91,
    status: "Outstanding",
    feedback: "Exceptional React knowledge and problem solving",
    improvements: ["Performance optimization"],
  },
]

export default function HistoryPage() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopHeader />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-[1600px] mx-auto">
            <div className="mb-6">
              <h1 className="text-3xl font-bold neon-text text-primary">Interview History</h1>
              <p className="text-muted-foreground mt-1">Review your past mock interviews and track progress</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
              <Card className="p-4 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/30">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                    <Video className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">24</p>
                    <p className="text-xs text-muted-foreground">Total Interviews</p>
                  </div>
                </div>
              </Card>

              <Card className="p-4 bg-gradient-to-br from-secondary/10 to-secondary/5 border-secondary/30">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center">
                    <Award className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">82%</p>
                    <p className="text-xs text-muted-foreground">Avg Score</p>
                  </div>
                </div>
              </Card>

              <Card className="p-4 bg-gradient-to-br from-accent/10 to-accent/5 border-accent/30">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">18h</p>
                    <p className="text-xs text-muted-foreground">Practice Time</p>
                  </div>
                </div>
              </Card>

              <Card className="p-4 bg-gradient-to-br from-chart-3/10 to-chart-3/5 border-chart-3/30">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-chart-3/20 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-chart-3" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">+12%</p>
                    <p className="text-xs text-muted-foreground">Improvement</p>
                  </div>
                </div>
              </Card>
            </div>

            <div className="space-y-4">
              {interviews.map((interview) => (
                <Card
                  key={interview.id}
                  className="p-6 bg-card/50 backdrop-blur border-border hover:border-primary/50 transition-all"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold">{interview.company}</h3>
                        <Badge
                          variant="outline"
                          className={
                            interview.score >= 85
                              ? "border-secondary text-secondary"
                              : interview.score >= 70
                                ? "border-primary text-primary"
                                : "border-muted-foreground text-muted-foreground"
                          }
                        >
                          {interview.status}
                        </Badge>
                      </div>
                      <p className="text-muted-foreground mb-3">{interview.role}</p>

                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          {interview.date}
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          {interview.duration}
                        </div>
                      </div>

                      <div className="bg-muted/30 rounded-lg p-4 mb-4">
                        <p className="text-sm font-medium mb-2 flex items-center gap-2">
                          <Award className="w-4 h-4 text-primary" />
                          Feedback
                        </p>
                        <p className="text-sm text-muted-foreground">{interview.feedback}</p>
                      </div>

                      {interview.improvements.length > 0 && (
                        <div>
                          <p className="text-sm font-medium mb-2 flex items-center gap-2">
                            <AlertCircle className="w-4 h-4 text-accent" />
                            Areas for Improvement
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {interview.improvements.map((item, idx) => (
                              <Badge key={idx} variant="secondary" className="text-xs">
                                {item}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="text-right ml-6">
                      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-3 neon-glow">
                        <div className="text-center">
                          <p className="text-3xl font-bold text-primary">{interview.score}</p>
                          <p className="text-xs text-muted-foreground">score</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="w-full bg-transparent">
                        View Details
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
