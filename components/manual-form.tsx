"use client"

import { useState, useRef } from "react"
import { useInterview } from "@/context/InterviewContext"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { X, Upload, FileText, Briefcase, User, Building2, Clock, Brain, Code } from "lucide-react"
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
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  const [formData, setFormData] = useState({
    candidateName: "",
    company: "",
    role: "",
    experience: "",
    personality: "",
    jobDescription: "",
  })
  const [selectedTech, setSelectedTech] = useState<string[]>([])
  const [uploadedResume, setUploadedResume] = useState<File | null>(null)

  const addTech = (tech: string) => {
    if (!selectedTech.includes(tech)) {
      setSelectedTech([...selectedTech, tech])
    }
  }

  const removeTech = (tech: string) => {
    setSelectedTech(selectedTech.filter((t) => t !== tech))
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setUploadedResume(file)
      updateInterviewData({ resume: file })
    }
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
      resume: uploadedResume,
    })
    
    onReady(true)
    router.push("/meeting")
  }

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      {/* Header Section */}
      <Card className="p-6 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
            <Briefcase className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold">Interview Configuration</h3>
            <p className="text-sm text-muted-foreground">Fill in your details to customize your interview experience</p>
          </div>
        </div>
      </Card>

      {/* Personal Information */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <User className="w-5 h-5 text-primary" />
          <h4 className="font-semibold">Personal Information</h4>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Candidate Name */}
          <div className="space-y-2">
            <Label htmlFor="candidateName" className="flex items-center gap-2">
              <User className="w-4 h-4" />
              Your Name *
            </Label>
            <Input
              id="candidateName"
              placeholder="e.g., John Doe"
              value={formData.candidateName}
              onChange={(e) => setFormData({ ...formData, candidateName: e.target.value })}
            />
          </div>

          {/* Target Company */}
          <div className="space-y-2">
            <Label htmlFor="company" className="flex items-center gap-2">
              <Building2 className="w-4 h-4" />
              Target Company *
            </Label>
            <Input
              id="company"
              placeholder="e.g., Google, Meta, Amazon"
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            />
          </div>
        </div>
      </Card>

      {/* Job Details */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Briefcase className="w-5 h-5 text-primary" />
          <h4 className="font-semibold">Job Details</h4>
        </div>
        <div className="space-y-4">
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

            {/* Years of Experience */}
            <div className="space-y-2">
              <Label htmlFor="experience" className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Years of Experience *
              </Label>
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
          </div>

          {/* Interviewer Personality */}
          <div className="space-y-2">
            <Label htmlFor="personality" className="flex items-center gap-2">
              <Brain className="w-4 h-4" />
              Interviewer Personality *
            </Label>
            <Select
              value={formData.personality}
              onValueChange={(value) => setFormData({ ...formData, personality: value })}
            >
              <SelectTrigger id="personality">
                <SelectValue placeholder="Select personality" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="friendly">😊 Friendly & Supportive</SelectItem>
                <SelectItem value="neutral">🎯 Neutral & Professional</SelectItem>
                <SelectItem value="challenging">🔥 Challenging & Critical</SelectItem>
                <SelectItem value="ruthless">💀 Ruthless & Demanding</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      {/* Tech Stack Selector */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Code className="w-5 h-5 text-primary" />
          <h4 className="font-semibold">Technical Skills</h4>
        </div>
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
            <div className="flex flex-wrap gap-2 mt-3 p-3 rounded-lg bg-muted/50">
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
      </Card>

      {/* Resume Upload */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <FileText className="w-5 h-5 text-primary" />
          <h4 className="font-semibold">Resume/CV (Optional)</h4>
        </div>
        <div
          className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer bg-muted/20"
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleFileUpload}
            className="hidden"
          />
          <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
          <p className="font-medium mb-1">Upload your Resume/CV</p>
          <p className="text-xs text-muted-foreground">PDF, DOC, or DOCX (Max 5MB)</p>
          {uploadedResume && (
            <div className="mt-4 inline-flex items-center gap-2 px-3 py-2 rounded-md bg-primary/10 border border-primary/20">
              <FileText className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">{uploadedResume.name}</span>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setUploadedResume(null)
                }}
                className="ml-2 hover:text-destructive"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </Card>

      {/* Job Description */}
      <Card className="p-6">
        <Label htmlFor="jobDescription">Job Description (Optional)</Label>
        <Textarea
          id="jobDescription"
          placeholder="Paste the job description here to help tailor the interview questions..."
          className="min-h-[100px] resize-none mt-2"
          value={formData.jobDescription}
          onChange={(e) => setFormData({ ...formData, jobDescription: e.target.value })}
        />
      </Card>

      {/* Action Button */}
      <Card className="p-6 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
        <Button
          className="w-full"
          size="lg"
          disabled={!isFormValid}
          onClick={handleStartInterview}
        >
          <Briefcase className="w-5 h-5 mr-2" />
          Start Interview
        </Button>
        {!isFormValid && (
          <p className="text-sm text-muted-foreground text-center mt-2">
            Please fill in all required fields (*) to continue
          </p>
        )}
      </Card>
    </div>
  )
}
