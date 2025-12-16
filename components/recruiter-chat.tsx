"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { useInterview } from "@/context/InterviewContext"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Send, Upload, FileText, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { getGroqAPI, SYSTEM_PROMPTS } from "@/lib/grok-api"

interface Message {
  id: string
  role: "assistant" | "user"
  content: string
  timestamp: Date
}

interface RecruiterChatProps {
  onReady: (ready: boolean) => void
}

export function RecruiterChat({ onReady }: RecruiterChatProps) {
  const router = useRouter()
  const { updateInterviewData } = useInterview()
  
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "Hi there! I'm your AI recruiter assistant. Let's set up your mock interview. What role are you applying for?",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    try {
      // Get Groq API instance
      const groq = getGroqAPI()

      // Build conversation history
      const conversationHistory = messages.map((msg) => ({
        role: msg.role === "user" ? "user" as const : "assistant" as const,
        content: msg.content,
      }))

      // Add system prompt
      const apiMessages = [
        { role: "system" as const, content: SYSTEM_PROMPTS.recruiterSetup },
        ...conversationHistory,
        { role: "user" as const, content: input },
      ]

      console.log("Sending request to Groq API...")
      
      // Get AI response
      const aiResponse = await groq.chat(apiMessages)
      
      console.log("Received response from Grok API:", aiResponse)

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: aiResponse,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, aiMessage])

      // Check if we have enough info and resume to be ready
      if (uploadedFile) {
        onReady(true)
      }
    } catch (error) {
      console.error("Error getting AI response:", error)
      
      // Log more details
      if (error instanceof Error) {
        console.error("Error message:", error.message)
        console.error("Error stack:", error.stack)
      }
      
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Sorry, I'm having trouble connecting right now. Please try again.",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setUploadedFile(file)
      updateInterviewData({ resume: file })
      const fileMessage: Message = {
        id: Date.now().toString(),
        role: "user",
        content: `Uploaded: ${file.name}`,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, fileMessage])
    }
  }

  const handleStartInterview = () => {
    onReady(true)
    router.push("/meeting")
  }

  return (
    <div className="space-y-6">
      {/* Chat Messages */}
      <div className="h-[400px] overflow-y-auto space-y-4 p-4 rounded-lg border border-border bg-background/50">
        {messages.map((message) => (
          <div key={message.id} className={cn("flex gap-3", message.role === "user" ? "flex-row-reverse" : "flex-row")}>
            <Avatar className="w-8 h-8">
              <AvatarFallback
                className={message.role === "assistant" ? "bg-primary text-primary-foreground" : "bg-accent"}
              >
                {message.role === "assistant" ? "AI" : "You"}
              </AvatarFallback>
            </Avatar>
            <div
              className={cn(
                "rounded-lg p-3 max-w-[80%]",
                message.role === "assistant" ? "bg-accent/50" : "bg-primary text-primary-foreground",
              )}
            >
              <p className="text-sm">{message.content}</p>
              <p className="text-xs opacity-60 mt-1">{message.timestamp.toLocaleTimeString()}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-3">
            <Avatar className="w-8 h-8">
              <AvatarFallback className="bg-primary text-primary-foreground">AI</AvatarFallback>
            </Avatar>
            <div className="rounded-lg p-3 bg-accent/50">
              <Loader2 className="w-4 h-4 animate-spin" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Drag & Drop Zone */}
      <div
        className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer bg-accent/20"
        onClick={() => fileInputRef.current?.click()}
      >
        <input ref={fileInputRef} type="file" accept=".pdf,.doc,.docx" onChange={handleFileUpload} className="hidden" />
        <Upload className="w-8 h-8 mx-auto mb-3 text-muted-foreground" />
        <p className="font-medium mb-1">Drop your resume here</p>
        <p className="text-sm text-muted-foreground">or click to browse (PDF, DOC, DOCX)</p>
        {uploadedFile && (
          <div className="mt-4 inline-flex items-center gap-2 px-3 py-2 rounded-md bg-primary/10 border border-primary/20">
            <FileText className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">{uploadedFile.name}</span>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="flex gap-2">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && !isLoading && handleSend()}
          placeholder="Type your message..."
          className="flex-1 bg-background"
          disabled={isLoading}
        />
        <Button onClick={handleSend} size="icon" disabled={isLoading || !input.trim()}>
          {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
        </Button>
      </div>

      {/* Action Button */}
      <Button className="w-full" size="lg" disabled={!uploadedFile} onClick={handleStartInterview}>
        Start Interview
      </Button>
    </div>
  )
}
