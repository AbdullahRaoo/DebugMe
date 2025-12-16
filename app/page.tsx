import { Sidebar } from "@/components/sidebar"
import { TopHeader } from "@/components/top-header"
import { HeroCard } from "@/components/hero-card"
import { StatsGrid } from "@/components/stats-grid"
import { AnalyticsChart } from "@/components/analytics-chart"
import { RecentActivity } from "@/components/recent-activity"
import { SkillRadar } from "@/components/skill-radar"
import { QuickActions } from "@/components/quick-actions"

export default function DashboardPage() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopHeader />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-[1600px] mx-auto">
            {/* Bento Box Grid Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {/* Hero Card - Spans full width on mobile, 8 cols on large */}
              <div className="lg:col-span-8">
                <HeroCard />
              </div>

              {/* Quick Actions - Spans 4 cols on large */}
              <div className="lg:col-span-4">
                <QuickActions />
              </div>

              {/* Stats Grid - Spans full width */}
              <div className="lg:col-span-12">
                <StatsGrid />
              </div>

              {/* Analytics Chart - Spans 8 cols */}
              <div className="lg:col-span-8">
                <AnalyticsChart />
              </div>

              {/* Skill Radar - Spans 4 cols */}
              <div className="lg:col-span-4">
                <SkillRadar />
              </div>

              {/* Recent Activity - Spans full width */}
              <div className="lg:col-span-12">
                <RecentActivity />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
