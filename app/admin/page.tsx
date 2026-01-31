"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Building2,
  Send,
  Eye,
  TrendingUp,
  ArrowRight,
  ArrowUpRight,
  CreditCard,
  Loader2,
  FileText,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDistanceToNow } from "date-fns";

interface AdminStats {
  stats: {
    totalClinics: number;
    totalLinks: number;
    totalViews: number;
    viewRate: string;
    totalTemplates: number;
    avgLinksPerClinic: string;
  };
  recentClinics: Array<{
    id: string;
    name: string;
    email: string;
    credits: number;
    linksCount: number;
    joinedAt: string;
  }>;
  recentTransactions: Array<{
    id: string;
    amount: number;
    credits_purchased: number;
    status: string;
    created_at: string;
    clinics: { clinic_name: string };
  }>;
}

export default function AdminDashboard() {
  const [data, setData] = useState<AdminStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const response = await fetch("/api/admin/stats");
        if (response.ok) {
          const result = await response.json();
          setData(result);
        }
      } catch (error) {
        console.error("Failed to fetch admin stats:", error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchStats();
  }, []);

  if (isLoading) {
    return (
      <div className="p-4 lg:p-6 flex items-center justify-center min-h-[400px]">
        <Loader2 className="size-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="p-4 lg:p-6">
        <Card>
          <CardContent className="p-8 text-center">
            <p className="text-muted-foreground">Failed to load statistics</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const platformStats = [
    {
      label: "Total Clinics",
      value: data.stats.totalClinics.toString(),
      icon: Building2,
    },
    {
      label: "Links Generated",
      value: data.stats.totalLinks.toLocaleString(),
      icon: Send,
    },
    {
      label: "Total Views",
      value: data.stats.totalViews.toLocaleString(),
      icon: Eye,
    },
    {
      label: "View Rate",
      value: data.stats.viewRate,
      icon: TrendingUp,
    },
  ];

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-foreground">
          Admin Dashboard
        </h1>
        <p className="text-muted-foreground">
          Platform overview and management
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
                  Live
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

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Clinics Table */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base font-medium">
              Recent Clinics
            </CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/admin/clinics">
                View All
                <ArrowRight className="size-4 ml-1" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            {data.recentClinics.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground">
                No clinics registered yet
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="pl-6">Clinic</TableHead>
                    <TableHead>Links</TableHead>
                    <TableHead>Credits</TableHead>
                    <TableHead className="pr-6">Joined</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.recentClinics.map((clinic) => (
                    <TableRow key={clinic.id}>
                      <TableCell className="pl-6">
                        <div>
                          <p className="font-medium">{clinic.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {clinic.email}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {clinic.linksCount}
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">{clinic.credits}</Badge>
                      </TableCell>
                      <TableCell className="pr-6 text-muted-foreground">
                        {formatDistanceToNow(new Date(clinic.joinedAt), { addSuffix: true })}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Quick Stats */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-medium">
                Quick Stats
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground text-sm">
                  Total Clinics
                </span>
                <span className="font-medium">{data.stats.totalClinics}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground text-sm">
                  Templates Available
                </span>
                <span className="font-medium">{data.stats.totalTemplates}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground text-sm">
                  Total Page Views
                </span>
                <span className="font-medium">{data.stats.totalViews.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground text-sm">
                  Avg Links/Clinic
                </span>
                <span className="font-medium">{data.stats.avgLinksPerClinic}</span>
              </div>
            </CardContent>
          </Card>

          {/* Recent Transactions */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-medium flex items-center gap-2">
                <CreditCard className="size-4" />
                Recent Transactions
              </CardTitle>
            </CardHeader>
            <CardContent>
              {data.recentTransactions.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No transactions yet
                </p>
              ) : (
                <div className="space-y-3">
                  {data.recentTransactions.map((tx) => (
                    <div
                      key={tx.id}
                      className="flex items-center justify-between py-2 border-b border-border last:border-0"
                    >
                      <div>
                        <p className="font-medium text-sm">{tx.clinics?.clinic_name || 'Unknown'}</p>
                        <p className="text-xs text-muted-foreground">
                          {tx.credits_purchased} credits
                        </p>
                      </div>
                      <span className="font-semibold text-accent">${tx.amount}</span>
                    </div>
                  ))}
                </div>
              )}
              <Button
                variant="ghost"
                className="w-full text-muted-foreground mt-3"
                size="sm"
                asChild
              >
                <Link href="/admin/revenue">
                  View All Transactions
                  <ArrowRight className="size-4 ml-1" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
