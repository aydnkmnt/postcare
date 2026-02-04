"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import {
  Check,
  Eye,
  Link2,
  Clock,
  TrendingUp,
  Bell,
  Calendar,
  ChevronRight,
  Smartphone,
  AlertCircle,
  CheckCircle2,
  Pill,
  ListChecks,
  Plus,
  FileText,
  Send,
} from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#2563EB]/5 via-background to-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left content */}
          <div className="max-w-xl">
            <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Send Professional Post-Care Instructions{" "}
              <span className="text-[#2563EB]">In One Link</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              End WhatsApp chaos. Create your own aftercare templates, generate a link in 30 seconds,
              and track when patients read their post-care instructions. Built for aesthetic clinics.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link href="/signup">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-[#10B981] text-white hover:bg-[#059669] px-8 py-6 text-base font-semibold shadow-lg"
                >
                  Start Today
                </Button>
              </Link>
            </div>
          </div>

          {/* Right mockup - Dashboard + iPhone Patient View */}
          <div className="relative">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Dashboard mockup */}
              <div className="flex-1 rounded-2xl border border-border bg-background p-5 shadow-2xl">
                {/* Dashboard header */}
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#1d4ed8] flex items-center justify-center">
                      <TrendingUp className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">Beverly Hills Aesthetics</p>
                      <p className="text-xs text-muted-foreground">Clinic Dashboard</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button type="button" className="relative p-2 rounded-lg hover:bg-secondary">
                      <Bell className="h-4 w-4 text-muted-foreground" />
                      <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-[#ef4444]" />
                    </button>
                  </div>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-3 mb-5">
                  <div className="rounded-xl bg-gradient-to-br from-[#2563EB]/10 to-[#2563EB]/5 p-3 border border-[#2563EB]/10">
                    <div className="flex items-center gap-2 mb-1">
                      <Link2 className="h-3.5 w-3.5 text-[#2563EB]" />
                      <span className="text-[10px] text-muted-foreground">Sent</span>
                    </div>
                    <p className="text-xl font-bold text-foreground">247</p>
                    <p className="text-[10px] text-[#10B981] flex items-center gap-1">
                      <TrendingUp className="h-2.5 w-2.5" /> +12 this week
                    </p>
                  </div>
                  <div className="rounded-xl bg-gradient-to-br from-[#10B981]/10 to-[#10B981]/5 p-3 border border-[#10B981]/10">
                    <div className="flex items-center gap-2 mb-1">
                      <Eye className="h-3.5 w-3.5 text-[#10B981]" />
                      <span className="text-[10px] text-muted-foreground">Viewed</span>
                    </div>
                    <p className="text-xl font-bold text-foreground">94%</p>
                    <p className="text-[10px] text-[#10B981] flex items-center gap-1">
                      <TrendingUp className="h-2.5 w-2.5" /> +3% vs last
                    </p>
                  </div>
                  <div className="rounded-xl bg-secondary p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <FileText className="h-3.5 w-3.5 text-muted-foreground" />
                      <span className="text-[10px] text-muted-foreground">Templates</span>
                    </div>
                    <p className="text-xl font-bold text-foreground">12</p>
                    <p className="text-[10px] text-muted-foreground">custom created</p>
                  </div>
                </div>

                {/* Quick actions */}
                <div className="grid grid-cols-2 gap-2 mb-4">
                  <button type="button" className="flex items-center gap-2 rounded-xl bg-[#2563EB] p-3 text-white hover:bg-[#1d4ed8] transition-colors">
                    <Plus className="h-4 w-4" />
                    <span className="text-xs font-medium">New Template</span>
                  </button>
                  <button type="button" className="flex items-center gap-2 rounded-xl bg-[#10B981] p-3 text-white hover:bg-[#059669] transition-colors">
                    <Send className="h-4 w-4" />
                    <span className="text-xs font-medium">Send Link</span>
                  </button>
                </div>

                {/* Recent activity */}
                <div className="rounded-xl border border-border p-3">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-xs font-semibold text-foreground">Recent Activity</p>
                    <button type="button" className="text-[10px] text-[#2563EB] flex items-center gap-1 hover:underline">
                      View all <ChevronRight className="h-3 w-3" />
                    </button>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between py-2 px-2.5 rounded-lg bg-[#10B981]/5 border border-[#10B981]/10">
                      <div className="flex items-center gap-2.5">
                        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#2563EB] to-[#7c3aed] flex items-center justify-center text-white text-xs font-medium">
                          SM
                        </div>
                        <div>
                          <p className="text-xs font-medium text-foreground">Sarah Mitchell</p>
                          <p className="text-[10px] text-muted-foreground">Botox - Full Face</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[#10B981]">
                          <Eye className="h-2.5 w-2.5" /> Viewed
                        </span>
                        <p className="text-[10px] text-muted-foreground">Just now</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between py-2 px-2.5 rounded-lg hover:bg-secondary/50">
                      <div className="flex items-center gap-2.5">
                        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#f59e0b] to-[#ea580c] flex items-center justify-center text-white text-xs font-medium">
                          JK
                        </div>
                        <div>
                          <p className="text-xs font-medium text-foreground">James Kim</p>
                          <p className="text-[10px] text-muted-foreground">Dermal Filler - Lips</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[#10B981]">
                          <Eye className="h-2.5 w-2.5" /> Viewed
                        </span>
                        <p className="text-[10px] text-muted-foreground">15m ago</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between py-2 px-2.5 rounded-lg hover:bg-secondary/50">
                      <div className="flex items-center gap-2.5">
                        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#10B981] to-[#059669] flex items-center justify-center text-white text-xs font-medium">
                          ER
                        </div>
                        <div>
                          <p className="text-xs font-medium text-foreground">Emily Roberts</p>
                          <p className="text-[10px] text-muted-foreground">Rhinoplasty - Day 3</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="inline-flex items-center gap-1 text-[10px] text-amber-600">
                          <Clock className="h-2.5 w-2.5" /> Pending
                        </span>
                        <p className="text-[10px] text-muted-foreground">Sent 1h ago</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* iPhone Patient View Mockup - More Realistic */}
              <div className="relative mx-auto lg:mx-0 w-[220px] shrink-0">
                {/* iPhone frame */}
                <div className="relative rounded-[2.5rem] bg-foreground p-2 shadow-2xl">
                  <div className="relative rounded-[2rem] bg-gradient-to-b from-[#2563EB] to-[#1d4ed8] overflow-hidden">
                    {/* Notch */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-foreground rounded-b-2xl z-10" />

                    {/* Screen content */}
                    <div className="pt-8 pb-4 px-3 min-h-[400px]">
                      {/* Status bar */}
                      <div className="flex justify-between items-center text-white/80 text-[9px] px-2 mb-4">
                        <span>9:41</span>
                        <div className="flex items-center gap-1">
                          <Smartphone className="h-2.5 w-2.5" />
                          <span>100%</span>
                        </div>
                      </div>

                      {/* Clinic branding */}
                      <div className="flex items-center gap-2 mb-4 px-1">
                        <div className="h-8 w-8 rounded-lg bg-white/20 flex items-center justify-center">
                          <span className="text-white text-xs font-bold">BH</span>
                        </div>
                        <div>
                          <p className="text-white text-[10px] font-medium">Beverly Hills Aesthetics</p>
                          <p className="text-white/60 text-[8px]">Your care instructions</p>
                        </div>
                      </div>

                      {/* Main content card */}
                      <div className="rounded-2xl bg-white p-3 shadow-lg">
                        {/* Greeting */}
                        <div className="mb-3">
                          <p className="text-foreground text-sm font-semibold">Hello, Sarah!</p>
                          <p className="text-muted-foreground text-[10px]">Your Botox Aftercare Guide</p>
                        </div>

                        {/* Progress badge */}
                        <div className="rounded-xl bg-[#2563EB]/10 p-2.5 mb-3">
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-[10px] font-medium text-[#2563EB] flex items-center gap-1">
                              <Calendar className="h-3 w-3" /> DAY 2 OF 7
                            </span>
                            <span className="text-[10px] text-[#2563EB]">28%</span>
                          </div>
                          <div className="h-1.5 rounded-full bg-[#2563EB]/20">
                            <div className="h-full w-[28%] rounded-full bg-[#2563EB]" />
                          </div>
                        </div>

                        {/* Today's instructions */}
                        <div className="rounded-xl bg-gradient-to-br from-[#2563EB] to-[#1d4ed8] p-2.5 mb-3 text-white">
                          <p className="text-[10px] font-semibold mb-2 flex items-center gap-1">
                            <ListChecks className="h-3 w-3" /> TODAY&apos;S INSTRUCTIONS
                          </p>
                          <ul className="space-y-1.5">
                            <li className="flex items-start gap-1.5 text-[9px]">
                              <CheckCircle2 className="h-3 w-3 shrink-0 mt-0.5" />
                              <span>Avoid touching injection sites</span>
                            </li>
                            <li className="flex items-start gap-1.5 text-[9px]">
                              <CheckCircle2 className="h-3 w-3 shrink-0 mt-0.5" />
                              <span>No strenuous exercise</span>
                            </li>
                            <li className="flex items-start gap-1.5 text-[9px]">
                              <CheckCircle2 className="h-3 w-3 shrink-0 mt-0.5" />
                              <span>Stay upright for 4 hours</span>
                            </li>
                          </ul>
                        </div>

                        {/* Tab navigation */}
                        <div className="flex gap-1 bg-secondary rounded-lg p-1">
                          <div className="flex-1 py-1.5 px-2 rounded-md bg-background text-center">
                            <span className="text-[8px] font-medium text-foreground">Timeline</span>
                          </div>
                          <div className="flex-1 py-1.5 px-2 rounded-md text-center">
                            <span className="text-[8px] font-medium text-muted-foreground flex items-center justify-center gap-0.5">
                              <ListChecks className="h-2.5 w-2.5" /> Care
                            </span>
                          </div>
                          <div className="flex-1 py-1.5 px-2 rounded-md text-center">
                            <span className="text-[8px] font-medium text-muted-foreground flex items-center justify-center gap-0.5">
                              <Pill className="h-2.5 w-2.5" /> Meds
                            </span>
                          </div>
                          <div className="flex-1 py-1.5 px-2 rounded-md text-center">
                            <span className="text-[8px] font-medium text-muted-foreground flex items-center justify-center gap-0.5">
                              <AlertCircle className="h-2.5 w-2.5" /> Alert
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Emergency button hint */}
                      <div className="mt-3 mx-auto w-fit">
                        <div className="flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1.5">
                          <div className="h-2 w-2 rounded-full bg-[#ef4444] animate-pulse" />
                          <span className="text-[8px] text-white font-medium">Emergency? Tap here</span>
                        </div>
                      </div>
                    </div>

                    {/* Home indicator */}
                    <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-24 h-1 rounded-full bg-white/30" />
                  </div>
                </div>

                {/* Floating badge */}
                <div className="absolute -bottom-3 -right-3 rounded-xl bg-background border border-border shadow-lg px-3 py-2">
                  <p className="text-2xl font-bold text-[#2563EB]">30s</p>
                  <p className="text-[10px] text-muted-foreground">to create & send</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
