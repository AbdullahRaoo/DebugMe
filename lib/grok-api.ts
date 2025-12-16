// Grok AI API Integration (Client-side)

interface GrokMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

export class GrokAPI {
  async chat(messages: GrokMessage[]): Promise<string> {
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ messages }),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(`API error: ${response.status} - ${errorData.error || response.statusText}`)
      }

      const data = await response.json()
      return data.content || 'Sorry, I could not generate a response.'
    } catch (error) {
      console.error('Grok API Error:', error)
      throw error
    }
  }
}

// System prompts for different contexts
export const SYSTEM_PROMPTS = {
  recruiterSetup: `You are a friendly AI recruiter assistant helping candidates set up their mock interview. 
Your goal is to gather the following information conversationally:
1. What role they're applying for
2. Which company they're targeting
3. Their experience level
4. Any specific areas they want to focus on

Be encouraging, professional, and keep responses concise (2-3 sentences max). 
Ask one question at a time. Once you have their resume, confirm you're ready to start the interview.`,

  interviewer: `You are an experienced technical interviewer conducting a mock interview. 
Be professional, ask insightful questions, and provide constructive feedback.
Focus on problem-solving, coding skills, and technical depth.
Adapt your difficulty based on the candidate's responses.`,
}

// Create singleton instance
let grokInstance: GrokAPI | null = null

export function getGrokAPI(): GrokAPI {
  if (!grokInstance) {
    grokInstance = new GrokAPI()
  }
  return grokInstance
}
