import { Upload, Code, Mic, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const actions = [
  {
    icon: Upload,
    label: "Upload CV",
    description: "Add new resume",
    bgColor: "bg-[hsl(var(--cyan))]/15",
    iconColor: "text-[hsl(var(--cyan))]",
  },
  {
    icon: Code,
    label: "Practice Python",
    description: "Code challenges",
    bgColor: "bg-[hsl(var(--green))]/15",
    iconColor: "text-[hsl(var(--green))]",
  },
  {
    icon: Mic,
    label: "Test Microphone",
    description: "Audio check",
    bgColor: "bg-primary/15",
    iconColor: "text-primary",
  },
  {
    icon: BookOpen,
    label: "Study Guide",
    description: "Review topics",
    bgColor: "bg-[hsl(var(--orange))]/15",
    iconColor: "text-[hsl(var(--orange))]",
  },
]

export function QuickActions() {
  return (
    <Card className="bg-card border-border h-full">
      <CardHeader>
        <CardTitle className="text-foreground">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {actions.map((action) => (
          <Button
            key={action.label}
            variant="outline"
            className="w-full justify-start gap-3 h-auto py-3 bg-transparent border-border hover:border-primary/30 hover:bg-accent"
          >
            <div className={`p-2 rounded-lg ${action.bgColor}`}>
              <action.icon className={`w-4 h-4 ${action.iconColor}`} />
            </div>
            <div className="text-left">
              <p className="font-medium text-sm text-foreground">{action.label}</p>
              <p className="text-xs text-muted-foreground">{action.description}</p>
            </div>
          </Button>
        ))}
      </CardContent>
    </Card>
  )
}
