"use client"

import {
  User,
  MessageCircle,
  Copy,
  Send,
  Check,
  ArrowRight,
  Sparkles,
  Calendar,
  CheckCircle2,
  ListChecks,
  Pill,
  AlertCircle,
  Phone,
  Mail,
  Smartphone,
  Plus,
  Type,
  Save,
  FileText,
} from "lucide-react"

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-secondary/30 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#2563EB]/10 px-4 py-2 text-sm font-medium text-[#2563EB] mb-4">
            <Sparkles className="h-4 w-4" />
            Simple Workflow
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Patient Care in 4 Simple Steps
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Create your own templates, personalize for each patient, and share instantly.
            No training needed - if you can use WhatsApp, you can use Postcare.
          </p>
        </div>

        {/* Steps */}
        <div className="mt-16 relative">
          <div className="grid gap-8 lg:grid-cols-4">
            {/* Step 1: Create Template */}
            <div className="relative">
              <div className="mb-6 flex items-center gap-4">
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#1d4ed8] text-xl font-bold text-white shadow-lg shadow-[#2563EB]/25">
                  1
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Create Template</h3>
                  <p className="text-sm text-muted-foreground">One-time setup</p>
                </div>
              </div>
              <p className="mb-5 text-sm text-muted-foreground">
                Build your own care templates for any procedure. Use our samples as starting points.
              </p>
              
              {/* Template Builder Mockup */}
              <div className="rounded-2xl border border-border bg-background p-4 shadow-xl">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="h-6 w-6 rounded-lg bg-[#2563EB]/10 flex items-center justify-center">
                      <Plus className="h-3 w-3 text-[#2563EB]" />
                    </div>
                    <span className="text-xs font-medium text-foreground">New Template</span>
                  </div>
                  <button type="button" className="text-[10px] text-[#10B981] flex items-center gap-1 bg-[#10B981]/10 px-2 py-1 rounded-md">
                    <Save className="h-3 w-3" /> Save
                  </button>
                </div>
                
                <div className="space-y-2">
                  <div className="rounded-lg border border-[#2563EB] bg-[#2563EB]/5 px-3 py-2">
                    <label className="text-[9px] text-muted-foreground uppercase">Template Name</label>
                    <p className="text-xs font-medium text-foreground flex items-center gap-1">
                      <FileText className="h-3 w-3 text-[#2563EB]" /> Botox Aftercare
                    </p>
                  </div>
                  
                  <div className="rounded-lg border border-border px-3 py-2">
                    <label className="text-[9px] text-muted-foreground uppercase">Day 1 Instructions</label>
                    <div className="mt-1 space-y-1">
                      <p className="text-[10px] text-foreground flex items-center gap-1">
                        <Type className="h-2.5 w-2.5 text-muted-foreground" /> Avoid lying down for 4 hours
                      </p>
                      <p className="text-[10px] text-foreground flex items-center gap-1">
                        <Type className="h-2.5 w-2.5 text-muted-foreground" /> No touching the treated area
                      </p>
                    </div>
                  </div>
                  
                  <button type="button" className="w-full rounded-lg border border-dashed border-border py-2 text-[10px] text-muted-foreground hover:border-[#2563EB] hover:text-[#2563EB] transition-colors">
                    + Add Day 2 Instructions
                  </button>
                </div>
                
                <div className="mt-3 flex items-center justify-between text-[10px] text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Sparkles className="h-3 w-3" /> Or start from sample
                  </span>
                  <span className="text-[#2563EB]">7 days total</span>
                </div>
              </div>
              
              {/* Arrow for mobile */}
              <div className="lg:hidden flex justify-center mt-6">
                <ArrowRight className="h-6 w-6 text-[#2563EB] rotate-90" />
              </div>
            </div>

            {/* Step 2: Add Patient */}
            <div className="relative">
              <div className="mb-6 flex items-center gap-4">
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#1d4ed8] text-xl font-bold text-white shadow-lg shadow-[#2563EB]/25">
                  2
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Select & Personalize</h3>
                  <p className="text-sm text-muted-foreground">5 seconds</p>
                </div>
              </div>
              <p className="mb-5 text-sm text-muted-foreground">
                Pick a template and add patient details to generate a unique link instantly.
              </p>
              
              {/* Mockup */}
              <div className="rounded-2xl border border-border bg-background p-4 shadow-xl">
                <label className="text-[10px] font-medium text-muted-foreground uppercase tracking-wide">Select Template</label>
                <div className="mt-2 rounded-xl border border-border overflow-hidden mb-3">
                  <div className="px-3 py-2 bg-[#2563EB]/5 border-l-2 border-[#2563EB] flex items-center justify-between">
                    <span className="text-xs font-medium text-foreground">Botox Aftercare</span>
                    <Check className="h-3 w-3 text-[#2563EB]" />
                  </div>
                  <div className="px-3 py-2 flex items-center justify-between hover:bg-secondary/50 cursor-pointer border-t border-border">
                    <span className="text-xs text-muted-foreground">Dermal Filler Care</span>
                  </div>
                  <div className="px-3 py-2 flex items-center justify-between hover:bg-secondary/50 cursor-pointer border-t border-border">
                    <span className="text-xs text-muted-foreground">Rhinoplasty Recovery</span>
                  </div>
                </div>
                
                <label className="text-[10px] font-medium text-muted-foreground uppercase tracking-wide">Patient Details</label>
                <div className="mt-2 flex items-center gap-2 rounded-xl border border-border bg-secondary/50 px-3 py-2.5">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-foreground">Sarah Mitchell</span>
                  <span className="ml-auto h-4 w-0.5 bg-[#2563EB] animate-pulse" />
                </div>
                
                <div className="mt-2 flex items-center gap-2 rounded-xl border border-border bg-secondary/50 px-3 py-2.5">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-foreground">+1 (555) 123-4567</span>
                </div>

                <button type="button" className="mt-4 w-full rounded-xl bg-gradient-to-r from-[#2563EB] to-[#1d4ed8] py-3 text-sm font-medium text-white flex items-center justify-center gap-2 shadow-lg shadow-[#2563EB]/25 hover:shadow-xl transition-shadow">
                  <Send className="h-4 w-4" />
                  Generate Link
                </button>
              </div>
              
              {/* Arrow for mobile */}
              <div className="lg:hidden flex justify-center mt-6">
                <ArrowRight className="h-6 w-6 text-[#2563EB] rotate-90" />
              </div>
            </div>

            {/* Step 3: Share */}
            <div className="relative">
              <div className="mb-6 flex items-center gap-4">
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#10B981] to-[#059669] text-xl font-bold text-white shadow-lg shadow-[#10B981]/25">
                  3
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Share via WhatsApp</h3>
                  <p className="text-sm text-muted-foreground">Instant</p>
                </div>
              </div>
              <p className="mb-5 text-sm text-muted-foreground">
                One tap to share via WhatsApp, SMS, or email - whatever your patient prefers.
              </p>
              
              {/* Mockup */}
              <div className="rounded-2xl border border-border bg-background p-4 shadow-xl">
                <div className="rounded-xl bg-[#10B981]/10 p-3 border border-[#10B981]/20 mb-3">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-[10px] font-medium text-[#10B981] flex items-center gap-1">
                      <Check className="h-3 w-3" /> Link Generated!
                    </p>
                    <button type="button" className="flex items-center gap-1 text-[10px] text-[#10B981] hover:underline">
                      <Copy className="h-3 w-3" /> Copy
                    </button>
                  </div>
                  <p className="text-xs font-mono text-[#10B981]/80 truncate">
                    postcare.link/c/sarah-m7x2k
                  </p>
                </div>
                
                <div className="rounded-xl bg-[#25D366]/10 p-3 border border-[#25D366]/20">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="h-8 w-8 rounded-full bg-[#25D366] flex items-center justify-center">
                      <MessageCircle className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <span className="text-xs font-medium text-foreground">WhatsApp</span>
                      <p className="text-[10px] text-muted-foreground">Sarah Mitchell</p>
                    </div>
                  </div>
                  <div className="rounded-xl bg-background p-2.5 border border-border shadow-sm">
                    <p className="text-[11px] text-foreground leading-relaxed">
                      Hi Sarah! Here are your post-treatment care instructions:
                    </p>
                    <p className="mt-2 text-[11px] font-medium text-[#2563EB]">
                      postcare.link/c/sarah-m7x2k
                    </p>
                  </div>
                </div>
                
                <div className="mt-3 grid grid-cols-3 gap-2">
                  <button type="button" className="flex flex-col items-center justify-center gap-1 rounded-xl bg-[#25D366] py-2.5 text-white">
                    <MessageCircle className="h-4 w-4" />
                    <span className="text-[10px] font-medium">WhatsApp</span>
                  </button>
                  <button type="button" className="flex flex-col items-center justify-center gap-1 rounded-xl border border-border py-2.5 text-foreground hover:bg-secondary">
                    <MessageCircle className="h-4 w-4" />
                    <span className="text-[10px] font-medium">SMS</span>
                  </button>
                  <button type="button" className="flex flex-col items-center justify-center gap-1 rounded-xl border border-border py-2.5 text-foreground hover:bg-secondary">
                    <Mail className="h-4 w-4" />
                    <span className="text-[10px] font-medium">Email</span>
                  </button>
                </div>
              </div>
              
              {/* Arrow for mobile */}
              <div className="lg:hidden flex justify-center mt-6">
                <ArrowRight className="h-6 w-6 text-[#2563EB] rotate-90" />
              </div>
            </div>

            {/* Step 4: Patient Receives */}
            <div className="relative">
              <div className="mb-6 flex items-center gap-4">
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#7c3aed] text-xl font-bold text-white shadow-lg shadow-[#7c3aed]/25">
                  4
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Patient Receives</h3>
                  <p className="text-sm text-muted-foreground">Beautiful guide</p>
                </div>
              </div>
              <p className="mb-5 text-sm text-muted-foreground">
                Patient opens a professional, mobile-friendly care guide with daily instructions.
              </p>
              
              {/* iPhone Mockup */}
              <div className="flex justify-center">
                <div className="relative w-[180px]">
                  {/* iPhone frame */}
                  <div className="rounded-[2rem] bg-foreground p-1.5 shadow-2xl">
                    <div className="rounded-[1.75rem] bg-gradient-to-b from-[#2563EB] to-[#1d4ed8] overflow-hidden">
                      {/* Notch */}
                      <div className="absolute top-[6px] left-1/2 -translate-x-1/2 w-16 h-4 bg-foreground rounded-b-xl z-10" />
                      
                      {/* Screen content */}
                      <div className="pt-7 pb-3 px-2.5 min-h-[280px]">
                        {/* Status bar */}
                        <div className="flex justify-between items-center text-white/70 text-[8px] px-1 mb-3">
                          <span>9:41</span>
                          <div className="flex items-center gap-0.5">
                            <Smartphone className="h-2 w-2" />
                          </div>
                        </div>

                        {/* Clinic header */}
                        <div className="flex items-center gap-1.5 mb-3">
                          <div className="h-5 w-5 rounded-md bg-white/20 flex items-center justify-center">
                            <span className="text-white text-[8px] font-bold">BH</span>
                          </div>
                          <p className="text-white text-[8px]">Beverly Hills Aesthetics</p>
                        </div>

                        {/* Main card */}
                        <div className="rounded-xl bg-white p-2.5 shadow-lg">
                          <p className="text-foreground text-[10px] font-semibold">Hello, Sarah!</p>
                          <p className="text-muted-foreground text-[8px] mb-2">Botox Aftercare</p>

                          {/* Progress */}
                          <div className="rounded-lg bg-[#2563EB]/10 p-2 mb-2">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-[8px] font-medium text-[#2563EB] flex items-center gap-0.5">
                                <Calendar className="h-2 w-2" /> DAY 2 OF 7
                              </span>
                            </div>
                            <div className="h-1 rounded-full bg-[#2563EB]/20">
                              <div className="h-full w-[28%] rounded-full bg-[#2563EB]" />
                            </div>
                          </div>

                          {/* Instructions */}
                          <div className="rounded-lg bg-gradient-to-br from-[#2563EB] to-[#1d4ed8] p-2 text-white mb-2">
                            <p className="text-[8px] font-semibold mb-1.5 flex items-center gap-0.5">
                              <ListChecks className="h-2 w-2" /> TODAY
                            </p>
                            <ul className="space-y-1">
                              <li className="flex items-start gap-1 text-[7px]">
                                <CheckCircle2 className="h-2 w-2 shrink-0 mt-0.5" />
                                <span>Avoid injection sites</span>
                              </li>
                              <li className="flex items-start gap-1 text-[7px]">
                                <CheckCircle2 className="h-2 w-2 shrink-0 mt-0.5" />
                                <span>No exercise today</span>
                              </li>
                            </ul>
                          </div>

                          {/* Tabs */}
                          <div className="flex gap-0.5 bg-secondary rounded-md p-0.5">
                            <div className="flex-1 py-1 rounded bg-background text-center">
                              <span className="text-[7px] font-medium text-foreground">Timeline</span>
                            </div>
                            <div className="flex-1 py-1 rounded text-center">
                              <Pill className="h-2 w-2 mx-auto text-muted-foreground" />
                            </div>
                            <div className="flex-1 py-1 rounded text-center">
                              <AlertCircle className="h-2 w-2 mx-auto text-muted-foreground" />
                            </div>
                          </div>
                        </div>

                        {/* Emergency */}
                        <div className="mt-2 flex justify-center">
                          <div className="flex items-center gap-1 rounded-full bg-white/20 px-2 py-1">
                            <div className="h-1.5 w-1.5 rounded-full bg-[#ef4444] animate-pulse" />
                            <span className="text-[7px] text-white">Emergency?</span>
                          </div>
                        </div>
                      </div>

                      {/* Home indicator */}
                      <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-12 h-0.5 rounded-full bg-white/30" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom summary */}
        <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-6 p-6 rounded-2xl bg-gradient-to-r from-[#2563EB]/10 via-[#10B981]/10 to-[#2563EB]/10 border border-border">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-xl bg-[#2563EB]/10 flex items-center justify-center">
              <Sparkles className="h-6 w-6 text-[#2563EB]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">30 seconds</p>
              <p className="text-sm text-muted-foreground">From template to patient</p>
            </div>
          </div>
          <div className="hidden sm:block h-12 w-px bg-border" />
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-xl bg-[#10B981]/10 flex items-center justify-center">
              <Check className="h-6 w-6 text-[#10B981]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">Your Templates</p>
              <p className="text-sm text-muted-foreground">Custom care for every procedure</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
