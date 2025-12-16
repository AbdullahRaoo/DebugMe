"use client"

import { CodeEditor } from "@/components/code-editor"
import { VideoPanel } from "@/components/video-panel"
import { MeetingControls } from "@/components/meeting-controls"
import { LiveTranscript } from "@/components/live-transcript"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"
import { useState } from "react"
import { useInterview } from "@/context/InterviewContext"

export function MeetingRoom() {
  const [isTranscriptOpen, setIsTranscriptOpen] = useState(false)
  const [isEditorOpen, setIsEditorOpen] = useState(false)
  const { interviewData } = useInterview()

  return (
    <div className="h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="h-14 border-b border-border bg-card/30 backdrop-blur-xl flex items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">
              {interviewData.candidateName ? interviewData.candidateName.charAt(0).toUpperCase() : "IG"}
            </span>
          </div>
          <div>
            <h1 className="text-sm font-semibold">
              {interviewData.jobRole || "Senior Frontend Engineer"} Interview
            </h1>
            <p className="text-xs text-muted-foreground">
              {interviewData.company || "Meta"} - Technical Round
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-destructive/10 border border-destructive/20">
            <div className="w-2 h-2 bg-destructive rounded-full animate-pulse" />
            <span className="text-xs font-medium text-destructive">Recording</span>
          </div>
          <div className="text-sm font-mono text-muted-foreground">24:35</div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Video Panel Container - 30% when editor open, 100% when closed */}
        <div 
          className={`
            transition-all duration-300 ease-in-out
            ${isEditorOpen ? 'w-[30%] border-r border-border' : 'w-full'}
          `}
        >
          <VideoPanel isEditorOpen={isEditorOpen} />
        </div>

        {/* Code Editor Panel - 70% when open, hidden when closed */}
        <div
          className={`
            bg-[#1e1e1e] 
            transition-all duration-300 ease-in-out
            ${isEditorOpen ? 'w-[70%]' : 'w-0'}
            overflow-hidden relative
          `}
        >
          {/* Close Editor Button */}
          {isEditorOpen && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsEditorOpen(false)}
              className="absolute top-2 right-2 z-50 bg-[#3c3c3c] hover:bg-[#505050]"
            >
              <X className="w-4 h-4" />
            </Button>
          )}
          
          <CodeEditor />
        </div>
      </div>

      {/* Meeting Controls - Contains Open Editor Button */}
      <MeetingControls 
        isEditorOpen={isEditorOpen} 
        onToggleEditor={() => setIsEditorOpen(!isEditorOpen)}
        isTranscriptOpen={isTranscriptOpen}
        onToggleTranscript={() => setIsTranscriptOpen(!isTranscriptOpen)}
      />

      {/* Live Transcript (Floating Panel) */}
      {isTranscriptOpen && <LiveTranscript onClose={() => setIsTranscriptOpen(false)} />}
    </div>
  )
}
