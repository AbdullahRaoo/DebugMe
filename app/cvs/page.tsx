import { Sidebar } from "@/components/sidebar"
import { TopHeader } from "@/components/top-header"
import { Plus, Download, Edit, Trash2, FileText, Calendar, CheckCircle2 } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const cvs = [
  {
    id: 1,
    title: "Senior Frontend Developer CV",
    lastUpdated: "2024-01-15",
    status: "Active",
    interviews: 12,
    successRate: "75%",
  },
  {
    id: 2,
    title: "Full-Stack Engineer Resume",
    lastUpdated: "2024-01-10",
    status: "Active",
    interviews: 8,
    successRate: "88%",
  },
  {
    id: 3,
    title: "React Specialist Portfolio",
    lastUpdated: "2023-12-20",
    status: "Archived",
    interviews: 5,
    successRate: "60%",
  },
]

export default function CVsPage() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopHeader />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-[1600px] mx-auto">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold neon-text text-primary">My CVs</h1>
                <p className="text-muted-foreground mt-1">Manage your resumes and portfolios</p>
              </div>
              <Button className="bg-gradient-to-r from-primary to-secondary hover:neon-glow">
                <Plus className="w-4 h-4 mr-2" />
                Upload New CV
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
              {cvs.map((cv) => (
                <Card
                  key={cv.id}
                  className="p-6 bg-card/50 backdrop-blur border-border hover:border-primary/50 transition-all group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center group-hover:neon-glow transition-all">
                      <FileText className="w-6 h-6 text-primary" />
                    </div>
                    <Badge variant={cv.status === "Active" ? "default" : "secondary"} className="text-xs">
                      {cv.status}
                    </Badge>
                  </div>

                  <h3 className="font-semibold text-lg mb-2">{cv.title}</h3>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      Updated {cv.lastUpdated}
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-secondary" />
                      <span className="text-foreground">{cv.interviews} interviews</span>
                      <span className="text-muted-foreground">• {cv.successRate} success</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="flex-1 hover:border-primary/50 bg-transparent">
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                    <Button variant="outline" size="sm" className="hover:border-secondary/50 bg-transparent">
                      <Download className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm" className="hover:border-destructive/50 bg-transparent">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>

            <Card className="mt-6 p-8 bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mx-auto mb-4 neon-glow">
                  <Plus className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Upload Your First CV</h3>
                <p className="text-muted-foreground mb-4">
                  Add your resume to get personalized interview practice tailored to your experience
                </p>
                <Button className="bg-gradient-to-r from-primary to-secondary hover:neon-glow">Get Started</Button>
              </div>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
