"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

interface InterviewData {
  candidateName: string
  jobRole: string
  company: string
  experience: string
  techStack: string[]
  personality: string
  resume: File | null
  jobDescription: string
}

interface InterviewContextType {
  interviewData: InterviewData
  updateInterviewData: (data: Partial<InterviewData>) => void
  resetInterviewData: () => void
}

const defaultInterviewData: InterviewData = {
  candidateName: "",
  jobRole: "",
  company: "",
  experience: "",
  techStack: [],
  personality: "",
  resume: null,
  jobDescription: "",
}

const InterviewContext = createContext<InterviewContextType | undefined>(undefined)

export function InterviewProvider({ children }: { children: ReactNode }) {
  const [interviewData, setInterviewData] = useState<InterviewData>(defaultInterviewData)

  const updateInterviewData = (data: Partial<InterviewData>) => {
    setInterviewData((prev) => ({ ...prev, ...data }))
  }

  const resetInterviewData = () => {
    setInterviewData(defaultInterviewData)
  }

  return (
    <InterviewContext.Provider value={{ interviewData, updateInterviewData, resetInterviewData }}>
      {children}
    </InterviewContext.Provider>
  )
}

export function useInterview() {
  const context = useContext(InterviewContext)
  if (context === undefined) {
    throw new Error("useInterview must be used within an InterviewProvider")
  }
  return context
}
