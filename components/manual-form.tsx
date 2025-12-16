"use client"

import { useState } from "react"
import { useInterview } from "@/context/InterviewContext"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { X } from "lucide-react"
import { useRouter } from "next/navigation"

interface ManualFormProps {
  onReady: (ready: boolean) => void
}

const techStackOptions = [
  "React",
  "Vue",
  "Angular",
  "Python",
  "Node.js",
  "TypeScript",
  "JavaScript",
  "AWS",
  "Docker",
  "Kubernetes",
  "PostgreSQL",
  "MongoDB",
]

export function ManualForm({ onReady }: ManualFormProps) {
  const router = useRouter()
  const { updateInterviewData } = useInterview()
  
  const [formData, setFormData] = useState({
    candidateName: "",
    company: "",
    role: "",
    experience: "",
    personality: "",
    jobDescription: "",
  })
  const [selectedTech, setSelectedTech] = useState<string[]>([])

  const addTech = (tech: string) => {
    if (!selectedTech.includes(tech)) {
      setSelectedTech([...selectedTech, tech])
    }
  }

  const removeTech = (tech: string) => {
    setSelectedTech(selectedTech.filter((t) => t !== tech))
  }

  const isFormValid = formData.candidateName && formData.company && formData.role && formData.experience && formData.personality

  const handleStartInterview = () => {
    // Save data to context
    updateInterviewData({
      candidateName: formData.candidateName,
      company: formData.company,
      jobRole: formData.role,
      experience: formData.experience,
      personality: formData.personality,
      techStack: selectedTech,
      jobDescription: formData.jobDescription,
    })
    
    onReady(true)
    router.push("/meeting")
  }

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Candidate Name */}
        <div className="space-y-2">
          <Label htmlFor="candidateName">Your Name *</Label>
          <Input
            id="candidateName"
            placeholder="e.g., John Doe"
            value={formData.candidateName}
            onChange={(e) => setFormData({ ...formData, candidateName: e.target.value })}
          />
        </div>

        {/* Target Company */}
        <div className="space-y-2">
          <Label htmlFor="company">Target Company *</Label>
          <Input
            id="company"
            placeholder="e.g., Google, Meta, Amazon"
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Job Role */}
        <div className="space-y-2">
          <Label htmlFor="role">Job Role *</Label>
          <Input
            id="role"
            placeholder="e.g., Senior Frontend Engineer"
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Years of Experience */}
        <div className="space-y-2">
          <Label htmlFor="experience">Years of Experience *</Label>
          <Select
            value={formData.experience}
            onValueChange={(value) => setFormData({ ...formData, experience: value })}
          >
            <SelectTrigger id="experience">
              <SelectValue placeholder="Select experience level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="0-2">0-2 years (Junior)</SelectItem>
              <SelectItem value="3-5">3-5 years (Mid-level)</SelectItem>
              <SelectItem value="6-10">6-10 years (Senior)</SelectItem>
              <SelectItem value="10+">10+ years (Lead/Principal)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Interviewer Personality */}
        <div className="space-y-2">
          <Label htmlFor="personality">Interviewer Personality *</Label>
          <Select
            value={formData.personality}
            onValueChange={(value) => setFormData({ ...formData, personality: value })}
          >
            <SelectTrigger id="personality">
              <SelectValue placeholder="Select personality" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="friendly">Friendly & Supportive</SelectItem>
              <SelectItem value="neutral">Neutral & Professional</SelectItem>
              <SelectItem value="challenging">Challenging & Critical</SelectItem>
              <SelectItem value="ruthless">Ruthless & Demanding</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Tech Stack Selector */}
      <div className="space-y-2">
        <Label>Tech Stack</Label>
        <Select onValueChange={addTech}>
          <SelectTrigger>
            <SelectValue placeholder="Add technologies..." />
          </SelectTrigger>
          <SelectContent>
            {techStackOptions.map((tech) => (
              <SelectItem key={tech} value={tech}>
                {tech}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {selectedTech.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {selectedTech.map((tech) => (
              <Badge key={tech} variant="secondary" className="gap-1">
                {tech}
                <button onClick={() => removeTech(tech)} className="ml-1 hover:text-destructive">
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            ))}
          </div>
        )}
      </div>

      {/* Job Description */}
      <div className="space-y-2">
        <Label htmlFor="jobDescription">Paste Job Description (Optional)</Label>
        <Textarea
          id="jobDescription"
          placeholder="Paste the job description here to help tailor the interview questions..."
          className="min-h-[120px] resize-none"
          value={formData.jobDescription}
          onChange={(e) => setFormData({ ...formData, jobDescription: e.target.value })}
        />
      </div>

      {/* Action Button */}
      <div className="pt-4 border-t border-border">
        <Button
          className="w-full"
          size="lg"
          disabled={!isFormValid}
          onClick={handleStartInterview}
        >
          Start Interview
        </Button>
        {!isFormValid && (
          <p className="text-sm text-muted-foreground text-center mt-2">
            Please fill in all required fields (*) to continue
          </p>
        )}
      </div>
    </div>
  )
}
