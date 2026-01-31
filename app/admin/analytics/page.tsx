"use client";

import {
  Eye,
  Send,
  Clock,
  TrendingUp,
  ArrowUpRight,
  Users,
  FileText,
  Smartphone,
  Monitor,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const platformStats = [
  {
    label: "Total Page Views",
    value: "12,847",
    change: "+24%",
    icon: Eye,
  },
  {
    label: "Links Generated",
    value: "3,842",
    change: "+18%",
    icon: Send,
  },
  {
    label: "Avg. View Time",
    value: "2m 48s",
    change: "+12%",
    icon: Clock,
  },
  {
    label: "View Rate",
    value: "91.4%",
    change: "+3.2%",
    icon: TrendingUp,
  },
];

const topTemplates = [
  { name: "Laser Hair Removal", usage: 1890, percentage: 19 },
  { name: "Dermal Filler - Lips", usage: 1567, percentage: 16 },
  { name: "Botox - Forehead", usage: 1245, percentage: 13 },
  { name: "Botox - Crow's Feet", usage: 892, percentage: 9 },
  { name: "Microneedling", usage: 756, percentage: 8 },
];

const topClinics = [
  { name: "Premier Aesthetics", links: 312, views: 1247 },
  { name: "Elite Cosmetic Center", links: 156, views: 623 },
  { name: "Beauty Clinic NYC", links: 127, views: 508 },
  { name: "Glow Dermatology", links: 89, views: 356 },
  { name: "Aesthetic Med Spa", links: 34, views: 136 },
];

const weeklyData = [
  { day: "Mon", links: 45, views: 180 },
  { day: "Tue", links: 52, views: 208 },
  { day: "Wed", links: 48, views: 192 },
  { day: "Thu", links: 61, views: 244 },
  { day: "Fri", links: 58, views: 232 },
  { day: "Sat", links: 32, views: 128 },
  { day: "Sun", links: 28, views: 112 },
];

const deviceStats = [
  { device: "Mobile", percentage: 68, icon: Smartphone },
  { device: "Desktop", percentage: 32, icon: Monitor },
];

export default function AnalyticsPage() {
  const maxLinks = Math.max(...weeklyData.map((d) => d.links));
  const maxViews = Math.max(...weeklyData.map((d) => d.views));

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Analytics</h1>
        <p className="text-muted-foreground">
          Platform usage and performance metrics
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {platformStats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                  <stat.icon className="size-5 text-foreground" />
                </div>
                <Badge
                  variant="secondary"
                  className="bg-accent/10 text-accent border-0"
                >
                  <ArrowUpRight className="size-3 mr-0.5" />
                  {stat.change}
                </Badge>
              </div>
              <div className="mt-3">
                <p className="text-2xl font-semibold text-foreground">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Weekly Activity Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-medium">
              Weekly Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Chart Legend */}
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="size-3 rounded-full bg-primary" />
                  <span className="text-muted-foreground">Links Created</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="size-3 rounded-full bg-accent" />
                  <span className="text-muted-foreground">Page Views</span>
                </div>
              </div>

              {/* Chart */}
              <div className="space-y-3">
                {weeklyData.map((day) => (
                  <div key={day.day} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="w-8 text-muted-foreground">{day.day}</span>
                      <span className="text-xs text-muted-foreground">
                        {day.links} links / {day.views} views
                      </span>
                    </div>
                    <div className="flex gap-1 h-4">
                      <div
                        className="bg-primary rounded-sm"
                        style={{ width: `${(day.links / maxLinks) * 50}%` }}
                      />
                      <div
                        className="bg-accent rounded-sm"
                        style={{ width: `${(day.views / maxViews) * 50}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Device Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-medium">
              Device Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-sm text-muted-foreground">
              Where patients view their post-care instructions
            </p>
            {deviceStats.map((device) => (
              <div key={device.device} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <device.icon className="size-4 text-muted-foreground" />
                    <span className="font-medium">{device.device}</span>
                  </div>
                  <span className="font-semibold">{device.percentage}%</span>
                </div>
                <div className="h-3 rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full"
                    style={{ width: `${device.percentage}%` }}
                  />
                </div>
              </div>
            ))}
            <p className="text-xs text-muted-foreground">
              Mobile-first design ensures optimal viewing on all devices
            </p>
          </CardContent>
        </Card>

        {/* Top Templates */}
        <Card>
          <CardHeader className="flex flex-row items-center gap-2">
            <FileText className="size-4" />
            <CardTitle className="text-base font-medium">
              Top Templates
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {topTemplates.map((template, i) => (
              <div key={template.name} className="flex items-center gap-4">
                <span className="w-6 text-sm text-muted-foreground font-medium">
                  #{i + 1}
                </span>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-sm">{template.name}</span>
                    <span className="text-sm text-muted-foreground">
                      {template.usage.toLocaleString()}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full"
                      style={{ width: `${template.percentage * 5}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Top Clinics */}
        <Card>
          <CardHeader className="flex flex-row items-center gap-2">
            <Users className="size-4" />
            <CardTitle className="text-base font-medium">
              Top Clinics by Usage
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {topClinics.map((clinic, i) => (
              <div
                key={clinic.name}
                className="flex items-center justify-between py-2 border-b border-border last:border-0"
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-6 items-center justify-center rounded-full bg-muted text-xs font-medium">
                    {i + 1}
                  </span>
                  <span className="font-medium">{clinic.name}</span>
                </div>
                <div className="text-right">
                  <p className="font-medium">{clinic.links} links</p>
                  <p className="text-xs text-muted-foreground">
                    {clinic.views} views
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
