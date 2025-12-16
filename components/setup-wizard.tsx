"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card } from "@/components/ui/card"
import { RecruiterChat } from "@/components/recruiter-chat"
import { ManualForm } from "@/components/manual-form"

export function SetupWizard() {
  const [isReady, setIsReady] = useState(false)

  return (
    <div className="w-full max-w-5xl">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-3">Interview Setup</h1>
        <p className="text-muted-foreground text-lg">Configure your mock interview experience in your preferred way</p>
      </div>

      {/* Main Setup Interface */}
      <Card className="border-border bg-card/50 backdrop-blur-xl">
        <Tabs defaultValue="chat" className="w-full">
          <div className="border-b border-border p-4">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
              <TabsTrigger value="chat">Recruiter Chat</TabsTrigger>
              <TabsTrigger value="form">Manual Input</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="chat" className="p-6">
            <RecruiterChat onReady={setIsReady} />
          </TabsContent>

          <TabsContent value="form" className="p-6">
            <ManualForm onReady={setIsReady} />
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  )
}
