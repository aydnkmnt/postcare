"use client";

import { useState, useEffect } from "react";
import {
  Eye,
  Send,
  Clock,
  TrendingUp,
  Users,
  FileText,
  Loader2,
  BarChart3,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface AnalyticsData {
  totalViews: number;
  totalLinks: number;
  avgViewTime: string;
  viewRate: number;
  topTemplates: Array<{ name: string; usage: number; percentage: number }>;
  topClinics: Array<{ name: string; links: number; views: number }>;
  weeklyData: Array<{ day: string; links: number; views: number }>;
}

export default function AnalyticsPage() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchAnalytics() {
      try {
        const response = await fetch("/api/admin/analytics");
        if (response.ok) {
          const result = await response.json();
          setData(result);
        }
      } catch (error) {
        console.error("Failed to fetch analytics:", error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchAnalytics();
  }, []);

  if (isLoading) {
    return (
      <div className="p-4 lg:p-6 flex items-center justify-center min-h-[400px]">
        <Loader2 className="size-8 animate-spin text-primary" />
      </div>
    );
  }

  const weeklyData = data?.weeklyData || [];
  const topTemplates = data?.topTemplates || [];
  const topClinics = data?.topClinics || [];
  const maxLinks = Math.max(...weeklyData.map((d) => d.links), 1);
  const maxViews = Math.max(...weeklyData.map((d) => d.views), 1);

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
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                <Eye className="size-5 text-foreground" />
              </div>
            </div>
            <div className="mt-3">
              <p className="text-2xl font-semibold text-foreground">
                {(data?.totalViews || 0).toLocaleString()}
              </p>
              <p className="text-sm text-muted-foreground">Total Page Views</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                <Send className="size-5 text-foreground" />
              </div>
            </div>
            <div className="mt-3">
              <p className="text-2xl font-semibold text-foreground">
                {(data?.totalLinks || 0).toLocaleString()}
              </p>
              <p className="text-sm text-muted-foreground">Links Generated</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                <Clock className="size-5 text-foreground" />
              </div>
            </div>
            <div className="mt-3">
              <p className="text-2xl font-semibold text-foreground">
                {data?.avgViewTime || "N/A"}
              </p>
              <p className="text-sm text-muted-foreground">Avg. View Time</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                <TrendingUp className="size-5 text-foreground" />
              </div>
            </div>
            <div className="mt-3">
              <p className="text-2xl font-semibold text-foreground">
                {(data?.viewRate || 0).toFixed(1)}%
              </p>
              <p className="text-sm text-muted-foreground">View Rate</p>
            </div>
          </CardContent>
        </Card>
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
            {weeklyData.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-48 text-muted-foreground">
                <BarChart3 className="size-12 mb-2" />
                <p>No activity data yet</p>
              </div>
            ) : (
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
            )}
          </CardContent>
        </Card>

        {/* Placeholder for device breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-medium">
              Device Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center h-48 text-muted-foreground">
            <BarChart3 className="size-12 mb-2" />
            <p>Device analytics coming soon</p>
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
            {topTemplates.length === 0 ? (
              <p className="text-muted-foreground text-center py-4">
                No template usage data yet
              </p>
            ) : (
              topTemplates.map((template, i) => (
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
                        style={{ width: `${Math.min(template.percentage * 5, 100)}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))
            )}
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
            {topClinics.length === 0 ? (
              <p className="text-muted-foreground text-center py-4">
                No clinic usage data yet
              </p>
            ) : (
              topClinics.map((clinic, i) => (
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
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
