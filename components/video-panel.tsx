"use client"

import { useState, useEffect, useRef } from "react"
import { Volume2, VolumeX } from "lucide-react"
import { Button } from "@/components/ui/button"

interface VideoPanelProps {
  isEditorOpen?: boolean
}

export function VideoPanel({ isEditorOpen = false }: VideoPanelProps) {
  const [isInterviewerMuted, setIsInterviewerMuted] = useState(false)
  const [userStream, setUserStream] = useState<MediaStream | null>(null)
  const [cameraError, setCameraError] = useState<string | null>(null)
  
  const aiVideoRef = useRef<HTMLVideoElement>(null)
  const userVideoRef = useRef<HTMLVideoElement>(null)

  // Request user camera permission and display stream
  useEffect(() => {
    async function requestCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: true, 
          audio: false 
        })
        setUserStream(stream)
        if (userVideoRef.current) {
          userVideoRef.current.srcObject = stream
        }
      } catch (error) {
        console.error("Camera access denied:", error)
        setCameraError("Camera access denied. Please enable camera permissions.")
      }
    }
    requestCamera()

    // Cleanup: Stop camera when component unmounts
    return () => {
      if (userStream) {
        userStream.getTracks().forEach(track => track.stop())
      }
    }
  }, [])

  // Update user video stream when it changes
  useEffect(() => {
    if (userVideoRef.current && userStream) {
      userVideoRef.current.srcObject = userStream
    }
  }, [userStream])

  // Single video looping with proper initialization
  useEffect(() => {
    const video = aiVideoRef.current
    if (!video) return

    const initVideo = () => {
      video.load()
      video.play().catch(err => {
        console.log("Video autoplay prevented:", err)
        // Try playing on user interaction
        document.addEventListener('click', () => {
          video.play().catch(e => console.log("Play failed:", e))
        }, { once: true })
      })
    }

    // Small delay to ensure DOM is ready
    setTimeout(initVideo, 100)

    // Ensure video loops
    video.addEventListener('ended', () => {
      video.currentTime = 0
      video.play()
    })

    return () => {
      video.removeEventListener('ended', () => {})
    }
  }, [])

  return (
    <div className="h-full bg-background relative">
      {/* Main Container - Changes layout based on editor state */}
      <div className={`h-full flex flex-col ${isEditorOpen ? 'p-3 gap-3' : 'p-0'}`}>
        {/* AI Interviewer Feed - Main Video */}
        <div 
          className={`
            rounded-xl border border-border bg-card/50 backdrop-blur-sm overflow-hidden relative
            transition-all duration-300 ease-in-out
            ${isEditorOpen 
              ? 'h-[60%] w-full' // 60% height when editor open
              : 'flex-1 w-full' // Full screen when editor closed
            }
          `}
        >
        {/* Video Feed */}
        <video
          ref={aiVideoRef}
          className="absolute inset-0 w-full h-full object-contain bg-black"
          muted={isInterviewerMuted}
          playsInline
          loop
          autoPlay
        >
          <source src="/Character_Video_talking.mp4" type="video/mp4" />
          Your browser does not support video playback.
        </video>

        {/* Name Tag */}
        <div className="absolute bottom-4 left-4 px-3 py-1 rounded-md bg-background/80 backdrop-blur border border-border">
            <p className="text-sm font-medium">Johan Liebert</p>
          <p className="text-xs text-muted-foreground">AI Interviewer</p>
        </div>

        {/* Mute Button */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 bg-background/80 backdrop-blur"
            onClick={() => setIsInterviewerMuted(!isInterviewerMuted)}
          >
            {isInterviewerMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </Button>
        </div>

        {/* User's Feed - Positioning changes based on editor state */}
        {isEditorOpen ? (
          // When editor is open: larger box at bottom (40% height)
          <div className="h-[40%] w-full rounded-xl border-2 border-border bg-card/50 backdrop-blur-sm overflow-hidden relative transition-all duration-300 ease-in-out">
            <video
              ref={userVideoRef}
              className="absolute inset-0 w-full h-full object-contain scale-x-[-1] bg-black"
              autoPlay
              muted
              playsInline
            />
            
            {cameraError && (
              <div className="absolute inset-0 bg-background/90 flex items-center justify-center p-4">
                <p className="text-xs text-destructive text-center">{cameraError}</p>
              </div>
            )}

            <div className="absolute bottom-3 left-3 px-2 py-1 rounded-md bg-background/80 backdrop-blur border border-border">
              <p className="text-xs font-medium">You</p>
            </div>
          </div>
        ) : (
          // When editor is closed: small floating box in bottom-right corner
          <div className="absolute bottom-6 right-6 w-52 aspect-video rounded-xl border-2 border-border bg-card/50 backdrop-blur-sm overflow-hidden shadow-xl z-10 transition-all duration-300 ease-in-out">
            <video
              ref={userVideoRef}
              className="absolute inset-0 w-full h-full object-contain scale-x-[-1] bg-black"
              autoPlay
              muted
              playsInline
            />
            
            {cameraError && (
              <div className="absolute inset-0 bg-background/90 flex items-center justify-center p-4">
                <p className="text-xs text-destructive text-center">{cameraError}</p>
              </div>
            )}

            <div className="absolute bottom-2 left-2 px-2 py-1 rounded-md bg-background/80 backdrop-blur border border-border">
              <p className="text-xs font-medium">You</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
