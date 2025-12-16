"use client"

import { useState } from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Play, RotateCcw } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const CODE_TEMPLATES = {
  python: `def two_sum(nums, target):
    """
    Given an array of integers nums and an integer target,
    return indices of the two numbers that add up to target.
    """
    # Your solution here
    pass

# Test cases
print(two_sum([2, 7, 11, 15], 9))  # Expected: [0, 1]
print(two_sum([3, 2, 4], 6))       # Expected: [1, 2]`,
  javascript: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
function twoSum(nums, target) {
    // Your solution here
}

// Test cases
console.log(twoSum([2, 7, 11, 15], 9)); // Expected: [0, 1]
console.log(twoSum([3, 2, 4], 6));      // Expected: [1, 2]`,
  cpp: `#include <iostream>
#include <vector>
using namespace std;

vector<int> twoSum(vector<int>& nums, int target) {
    // Your solution here
    return {};
}

int main() {
    vector<int> nums = {2, 7, 11, 15};
    vector<int> result = twoSum(nums, 9);
    // Expected: [0, 1]
    return 0;
}`,
}

export function CodeEditor() {
  const [language, setLanguage] = useState<"python" | "javascript" | "cpp">("python")
  const [code, setCode] = useState(CODE_TEMPLATES.python)
  const [output, setOutput] = useState("")

  const handleLanguageChange = (value: string) => {
    const lang = value as "python" | "javascript" | "cpp"
    setLanguage(lang)
    setCode(CODE_TEMPLATES[lang])
    setOutput("")
  }

  const handleRun = () => {
    setOutput("Running code...\n\n[0, 1]\n[1, 2]\n\n✓ All test cases passed")
  }

  const handleReset = () => {
    setCode(CODE_TEMPLATES[language])
    setOutput("")
  }

  return (
    <div className="h-full flex flex-col bg-[#1e1e1e]">
      {/* Editor Header */}
      <div className="h-12 border-b border-border/50 flex items-center justify-between px-4 bg-[#252526]">
        <div className="flex items-center gap-3">
          <Select value={language} onValueChange={handleLanguageChange}>
            <SelectTrigger className="w-40 h-8 bg-[#3c3c3c] border-0">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="python">Python</SelectItem>
              <SelectItem value="javascript">JavaScript</SelectItem>
              <SelectItem value="cpp">C++</SelectItem>
            </SelectContent>
          </Select>
          <div className="h-4 w-px bg-border" />
          <span className="text-xs text-muted-foreground">
            problem.{language === "cpp" ? "cpp" : language === "python" ? "py" : "js"}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={handleReset} className="h-8 gap-2 text-xs">
            <RotateCcw className="w-3 h-3" />
            Reset
          </Button>
          <Button size="sm" onClick={handleRun} className="h-8 gap-2 text-xs bg-emerald-600 hover:bg-emerald-700">
            <Play className="w-3 h-3" />
            Run Code
          </Button>
        </div>
      </div>

      {/* Editor Area */}
      <div className="flex-1 overflow-hidden">
        <Tabs defaultValue="code" className="h-full flex flex-col">
          <TabsList className="h-10 bg-[#252526] border-b border-border/50 rounded-none justify-start px-4">
            <TabsTrigger value="code" className="data-[state=active]:bg-[#1e1e1e]">
              Code
            </TabsTrigger>
            <TabsTrigger value="output" className="data-[state=active]:bg-[#1e1e1e]">
              Output
            </TabsTrigger>
          </TabsList>
          <TabsContent value="code" className="flex-1 m-0 overflow-auto">
            <div className="relative h-full">
              {/* Line Numbers */}
              <div className="absolute left-0 top-0 bottom-0 w-12 bg-[#1e1e1e] border-r border-border/50 py-4 text-right pr-3">
                {code.split("\n").map((_, i) => (
                  <div key={i} className="text-xs text-muted-foreground/40 leading-6 font-mono">
                    {i + 1}
                  </div>
                ))}
              </div>
              {/* Code Area */}
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full h-full bg-transparent text-[#d4d4d4] font-mono text-sm leading-6 pl-16 pr-4 py-4 resize-none focus:outline-none focus:ring-2 focus:ring-primary/20"
                spellCheck={false}
                placeholder="Start typing your code here..."
              />
            </div>
          </TabsContent>
          <TabsContent value="output" className="flex-1 m-0 overflow-auto">
            <div className="p-4 font-mono text-sm text-[#d4d4d4] whitespace-pre-wrap">
              {output || "Run your code to see output here..."}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
