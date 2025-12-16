"use client"

import { X, ChevronDown, ChevronUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useState } from "react"

const transcriptMessages = [
  {
    speaker: "AI Interviewer",
    text: "Let's start with a classic problem. Can you explain your approach to solving the two sum problem?",
    timestamp: "00:02:15",
  },
  {
    speaker: "AI Interviewer",
    text: "Great approach! What would be the time complexity of your solution?",
    timestamp: "00:03:10",
  },
  {
    speaker: "AI Interviewer",
    text: "Excellent! Now, could you implement this solution in the code editor? Walk me through your thought process as you code.",
    timestamp: "00:03:45",
  },
]

interface LiveTranscriptProps {
  onClose: () => void
}

export function LiveTranscript({ onClose }: LiveTranscriptProps) {
  const [isMinimized, setIsMinimized] = useState(false)

  return (
    <Card className="fixed bottom-28 left-6 w-96 border-border bg-card/95 backdrop-blur-xl shadow-2xl z-20">
      {/* Header */}
      <div className="flex items-center justify-between p-3 border-b border-border">
        <h3 className="text-sm font-semibold flex items-center gap-2">
          Live Transcript
          <span className="w-2 h-2 bg-destructive rounded-full animate-pulse" />
        </h3>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setIsMinimized(!isMinimized)}>
            {isMinimized ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </Button>
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Transcript Content */}
      {!isMinimized && (
        <div className="max-h-80 overflow-y-auto p-4 space-y-4">
          {transcriptMessages.map((message, index) => (
            <div key={index} className="space-y-1">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-primary">{message.speaker}</p>
                <p className="text-xs text-muted-foreground font-mono">{message.timestamp}</p>
              </div>
              <p className="text-sm text-foreground leading-relaxed">{message.text}</p>
            </div>
          ))}
        </div>
      )}
    </Card>
  )
}
