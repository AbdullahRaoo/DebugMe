"use client"

import { Button } from "@/components/ui/button"
import { Video, Sparkles } from "lucide-react"
import Link from "next/link"

export function HeroCard() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-8 h-[280px] flex flex-col justify-between">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-pattern opacity-50" />
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-[hsl(var(--cyan))]/10 rounded-full blur-3xl" />

      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/15 border border-primary/30 mb-4">
          <Sparkles className="w-3 h-3 text-primary" />
          <span className="text-xs font-medium text-primary">AI-Powered</span>
        </div>
        <h2 className="text-4xl font-bold mb-2 text-balance text-foreground">Start Your Next Interview</h2>
        <p className="text-muted-foreground text-lg max-w-md">
          Practice with our AI interviewer and get real-time feedback on your performance.
        </p>
      </div>

      <div className="relative z-10 flex items-center gap-3">
        <Link href="/setup">
          <Button size="lg" className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground">
            <Video className="w-5 h-5" />
            Start Interview
          </Button>
        </Link>
        <Button size="lg" variant="outline" className="border-border hover:bg-accent bg-transparent">
          Schedule Later
        </Button>
      </div>
    </div>
  )
}
