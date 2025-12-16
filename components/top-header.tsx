"use client"

import { Bell, CreditCard } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export function TopHeader() {
  return (
    <header className="h-16 border-b border-border bg-card flex items-center justify-between px-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground">Welcome back, ready for your next interview?</p>
      </div>

      <div className="flex items-center gap-4">
        <Badge variant="secondary" className="gap-2 px-4 py-2 bg-primary/15 border border-primary/30 text-primary">
          <CreditCard className="w-4 h-4" />
          <span className="font-semibold">24 Credits</span>
        </Badge>

        {/* Notifications */}
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-[hsl(var(--orange))] rounded-full" />
        </Button>

        {/* User Profile */}
        <div className="flex items-center gap-3 pl-4 border-l border-border">
          <div className="text-right">
            <p className="text-sm font-medium text-foreground">Alex Chen</p>
            <p className="text-xs text-primary">Premium Member</p>
          </div>
          <Avatar className="border-2 border-primary/30">
            <AvatarImage src="/professional-avatar.png" />
            <AvatarFallback className="bg-primary/20 text-primary">AC</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  )
}
