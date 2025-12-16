"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Mic, MicOff, Video, VideoOff, Code2, PhoneOff, MessageSquare } from "lucide-react"

interface MeetingControlsProps {
  isEditorOpen: boolean
  onToggleEditor: () => void
  isTranscriptOpen: boolean
  onToggleTranscript: () => void
}

export function MeetingControls({ isEditorOpen, onToggleEditor, isTranscriptOpen, onToggleTranscript }: MeetingControlsProps) {
  const [isMuted, setIsMuted] = useState(false)
  const [isVideoOff, setIsVideoOff] = useState(false)

  return (
    <div className="h-20 border-t border-border bg-card/30 backdrop-blur-xl flex items-center justify-between gap-3 px-6">
      {/* Left side - Editor Toggle & Transcript Toggle */}
      <div className="flex-1 flex items-center gap-3">
        <Button
          variant={isEditorOpen ? "default" : "outline"}
          size="lg"
          className="gap-2"
          onClick={onToggleEditor}
        >
          <Code2 className="w-5 h-5" />
          {isEditorOpen ? "Hide Editor" : "Open Editor"}
        </Button>
        
        <Button
          variant={isTranscriptOpen ? "default" : "outline"}
          size="lg"
          className="gap-2"
          onClick={onToggleTranscript}
        >
          <MessageSquare className="w-5 h-5" />
          {isTranscriptOpen ? "Hide Transcript" : "Show Transcript"}
        </Button>
      </div>

      {/* Center - Main Controls */}
      <div className="flex items-center justify-center gap-3">
        {/* Microphone */}
        <Button
          variant={isMuted ? "destructive" : "outline"}
          size="icon"
          className="h-12 w-12 rounded-full"
          onClick={() => setIsMuted(!isMuted)}
        >
          {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
        </Button>

        {/* Video */}
        <Button
          variant={isVideoOff ? "destructive" : "outline"}
          size="icon"
          className="h-12 w-12 rounded-full"
          onClick={() => setIsVideoOff(!isVideoOff)}
        >
          {isVideoOff ? <VideoOff className="w-5 h-5" /> : <Video className="w-5 h-5" />}
        </Button>

        {/* End Call */}
        <Button
          variant="destructive"
          size="lg"
          className="h-12 px-8 rounded-full gap-2 ml-4"
          onClick={() => {
            if (confirm("Are you sure you want to end the interview?")) {
              window.location.href = "/"
            }
          }}
        >
          <PhoneOff className="w-5 h-5" />
          End Interview
        </Button>
      </div>

      {/* Right side - Spacer for balance */}
      <div className="flex-1"></div>
    </div>
  )
}
