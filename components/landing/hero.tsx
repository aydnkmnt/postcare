"use client"

import { Button } from "@/components/ui/button"
import { Play, Check, Eye, Link2, Clock, TrendingUp, Users, FileText } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left content */}
          <div className="max-w-xl">
            <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Send Professional Post-Care Instructions{" "}
              <span className="text-[#2563EB]">In One Link</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              End WhatsApp chaos. Create a link in 30 seconds, send it, track views.
              Your patients get beautiful, mobile-friendly care guides.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button
                size="lg"
                className="bg-[#10B981] text-white hover:bg-[#059669] px-8 py-6 text-base font-semibold shadow-lg"
              >
                Start Free - 50 Links Free
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="px-8 py-6 text-base bg-transparent"
              >
                <Play className="mr-2 h-4 w-4" />
                {"See How It Works"}
              </Button>
            </div>
            {/* Trust badges */}
            <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#10B981]" />
                <span>HIPAA Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#10B981]" />
                <span>256-bit Encryption</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#10B981]" />
                <span>No Credit Card Required</span>
              </div>
            </div>
          </div>

          {/* Right mockup - Realistic Dashboard */}
          <div className="relative">
            <div className="flex flex-col gap-4 lg:gap-6">
              {/* Dashboard mockup */}
              <div className="rounded-xl border border-border bg-background p-5 shadow-2xl">
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-lg bg-[#2563EB] flex items-center justify-center">
                      <TrendingUp className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">Clinic Dashboard</p>
                      <p className="text-xs text-muted-foreground">postcare.link/dashboard</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#10B981] animate-pulse" />
                    <span className="text-xs text-muted-foreground">Live</span>
                  </div>
                </div>
                
                {/* Stats row */}
                <div className="grid grid-cols-3 gap-3 mb-5">
                  <div className="rounded-lg bg-secondary p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Link2 className="h-3.5 w-3.5 text-[#2563EB]" />
                      <span className="text-xs text-muted-foreground">Links Sent</span>
                    </div>
                    <p className="text-xl font-bold text-foreground">247</p>
                    <p className="text-xs text-[#10B981]">+12 this week</p>
                  </div>
                  <div className="rounded-lg bg-secondary p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Eye className="h-3.5 w-3.5 text-[#2563EB]" />
                      <span className="text-xs text-muted-foreground">View Rate</span>
                    </div>
                    <p className="text-xl font-bold text-foreground">94%</p>
                    <p className="text-xs text-[#10B981]">+3% vs last month</p>
                  </div>
                  <div className="rounded-lg bg-secondary p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Clock className="h-3.5 w-3.5 text-[#2563EB]" />
                      <span className="text-xs text-muted-foreground">Avg. Read</span>
                    </div>
                    <p className="text-xl font-bold text-foreground">2:34</p>
                    <p className="text-xs text-muted-foreground">minutes</p>
                  </div>
                </div>

                {/* Recent activity */}
                <div className="border-t border-border pt-4">
                  <p className="text-xs font-medium text-muted-foreground mb-3">RECENT ACTIVITY</p>
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-secondary/50">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-[#2563EB]/10 flex items-center justify-center">
                          <Users className="h-4 w-4 text-[#2563EB]" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">Sarah M.</p>
                          <p className="text-xs text-muted-foreground">Botox - Post Treatment</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#10B981]">
                          <Eye className="h-3 w-3" /> Viewed
                        </span>
                        <p className="text-xs text-muted-foreground">2 min ago</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-secondary/50">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-[#2563EB]/10 flex items-center justify-center">
                          <Users className="h-4 w-4 text-[#2563EB]" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">James K.</p>
                          <p className="text-xs text-muted-foreground">Dermal Filler - Lips</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#10B981]">
                          <Eye className="h-3 w-3" /> Viewed
                        </span>
                        <p className="text-xs text-muted-foreground">15 min ago</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-secondary/50">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-[#2563EB]/10 flex items-center justify-center">
                          <Users className="h-4 w-4 text-[#2563EB]" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">Emily R.</p>
                          <p className="text-xs text-muted-foreground">Rhinoplasty - Day 3</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" /> Pending
                        </span>
                        <p className="text-xs text-muted-foreground">Sent 1h ago</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mobile patient view preview */}
              <div className="hidden sm:flex items-center gap-4">
                <div className="flex-1 rounded-xl border border-border bg-background p-4 shadow-lg">
                  <div className="flex items-center gap-2 mb-3">
                    <FileText className="h-4 w-4 text-[#2563EB]" />
                    <span className="text-xs font-medium text-foreground">Patient View</span>
                  </div>
                  <div className="rounded-lg bg-secondary p-3">
                    <p className="text-xs font-semibold text-foreground">Botox Aftercare</p>
                    <p className="text-[10px] text-muted-foreground mt-1">
                      Avoid touching the treated area for 4 hours...
                    </p>
                    <div className="mt-2 flex gap-1">
                      <span className="rounded bg-[#2563EB]/10 px-1.5 py-0.5 text-[9px] text-[#2563EB]">Day 1</span>
                      <span className="rounded bg-[#10B981]/10 px-1.5 py-0.5 text-[9px] text-[#10B981]">Important</span>
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-[#2563EB]">30s</p>
                  <p className="text-xs text-muted-foreground">to create & send</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
