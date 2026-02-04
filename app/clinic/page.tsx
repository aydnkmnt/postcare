"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Send,
  Eye,
  TrendingUp,
  Clock,
  Plus,
  ArrowRight,
  CheckCircle2,
  Circle,
  ExternalLink,
  Copy,
  MoreHorizontal,
  Loader2,
  FileText,
  CreditCard,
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { formatDistanceToNow } from "date-fns";
import { toast } from "sonner";
import { BuyCreditsModal } from "@/components/buy-credits-modal";

interface DashboardData {
  stats: {
    linksSent: number;
    totalViews: number;
    creditsLeft: number;
    viewRate: string;
  };
  recentLinks: Array<{
    id: string;
    patient: string;
    procedure: string;
    sentAt: string;
    status: string;
    views: number;
    link: string;
    uniqueCode: string;
  }>;
  quickTemplates: Array<{
    id: string;
    name: string;
    slug: string;
    count: number;
  }>;
}

export default function ClinicDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState<string | null>(null);
  const [showBuyCredits, setShowBuyCredits] = useState(false);

  // Handle payment redirect from Stripe
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const payment = params.get("payment");
    if (payment === "success") {
      toast.success("Payment successful! Your credits have been added.");
      window.history.replaceState(null, "", "/clinic");
    } else if (payment === "cancelled") {
      toast.info("Payment was cancelled.");
      window.history.replaceState(null, "", "/clinic");
    }
  }, []);

  useEffect(() => {
    async function fetchDashboard() {
      try {
        const response = await fetch("/api/clinic/dashboard");
        if (response.ok) {
          const result = await response.json();
          setData(result);
        } else {
          setError("Failed to load dashboard data. Please try again.");
        }
      } catch (error) {
        console.error("Failed to fetch dashboard:", error);
        setError("Failed to load dashboard data. Please try again.");
      } finally {
        setIsLoading(false);
      }
    }

    fetchDashboard();
  }, []);

  const copyLink = (link: string) => {
    navigator.clipboard.writeText(`https://${link}`);
    setCopiedLink(link);
    setTimeout(() => setCopiedLink(null), 2000);
  };

  if (isLoading) {
    return (
      <div className="p-4 lg:p-6 flex items-center justify-center min-h-[400px]">
        <Loader2 className="size-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 lg:p-6 flex flex-col items-center justify-center min-h-[400px]">
        <p className="text-destructive font-medium mb-2">Something went wrong</p>
        <p className="text-sm text-muted-foreground">{error}</p>
        <Button variant="outline" className="mt-4" onClick={() => window.location.reload()}>Try Again</Button>
      </div>
    );
  }

  const stats = [
    {
      label: "Links Sent",
      value: data?.stats.linksSent || 0,
      icon: Send,
      trend: "up",
    },
    {
      label: "Total Views",
      value: data?.stats.totalViews || 0,
      change: `${data?.stats.viewRate || 0}% view rate`,
      icon: Eye,
      trend: "up",
    },
    {
      label: "Credits Left",
      value: data?.stats.creditsLeft || 0,
      icon: CreditCard,
      trend: "neutral",
    },
    {
      label: "View Rate",
      value: `${data?.stats.viewRate || 0}%`,
      icon: Clock,
      trend: "up",
    },
  ];

  const recentLinks = data?.recentLinks || [];
  const quickTemplates = data?.quickTemplates || [];

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here{"'"}s your clinic overview.
          </p>
        </div>
        <Button className="bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
          <Link href="/clinic/new">
            <Plus className="size-4 mr-2" />
            Create New Link
          </Link>
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                  <stat.icon className="size-5 text-primary" />
                </div>
                {stat.trend === "up" && (
                  <Badge
                    variant="secondary"
                    className="bg-accent/10 text-accent border-0"
                  >
                    <TrendingUp className="size-3 mr-1" />
                    Up
                  </Badge>
                )}
              </div>
              <div className="mt-3">
                <p className="text-2xl font-semibold text-foreground">
                  {typeof stat.value === "number" ? stat.value.toLocaleString() : stat.value}
                </p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
              {stat.change && (
                <p className="mt-1 text-xs text-muted-foreground">{stat.change}</p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Links Table */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base font-medium">Recent Links</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/clinic/sent">
                View All
                <ArrowRight className="size-4 ml-1" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            {recentLinks.length === 0 ? (
              <div className="p-8 text-center">
                <Send className="size-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-medium text-foreground mb-1">No links yet</h3>
                <p className="text-sm text-muted-foreground">
                  Create your first post-care link to get started.
                </p>
                <Button className="mt-4" asChild>
                  <Link href="/clinic/new">
                    <Plus className="size-4 mr-2" />
                    Create Link
                  </Link>
                </Button>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="pl-6">Patient</TableHead>
                    <TableHead>Procedure</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Sent</TableHead>
                    <TableHead className="pr-6 text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentLinks.map((link) => (
                    <TableRow key={link.id}>
                      <TableCell className="pl-6 font-medium">
                        {link.patient}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {link.procedure}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1.5">
                          {link.status === "viewed" ? (
                            <>
                              <CheckCircle2 className="size-4 text-accent" />
                              <span className="text-sm">
                                Viewed ({link.views})
                              </span>
                            </>
                          ) : (
                            <>
                              <Circle className="size-4 text-muted-foreground" />
                              <span className="text-sm text-muted-foreground">
                                Sent
                              </span>
                            </>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground text-sm">
                        {formatDistanceToNow(new Date(link.sentAt), { addSuffix: true })}
                      </TableCell>
                      <TableCell className="pr-6 text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="size-8">
                              <MoreHorizontal className="size-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => copyLink(link.link)}>
                              <Copy className="size-4 mr-2" />
                              {copiedLink === link.link ? "Copied!" : "Copy Link"}
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                              <a
                                href={`/p/${link.uniqueCode}`}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <ExternalLink className="size-4 mr-2" />
                                Open Link
                              </a>
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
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
          {/* Quick Send */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-medium">Quick Send</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {quickTemplates.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No templates available
                </p>
              ) : (
                quickTemplates.map((template) => (
                  <Link
                    key={template.id}
                    href={`/clinic/new?template=${template.slug}`}
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <span className="font-medium text-sm">{template.name}</span>
                    <Badge variant="secondary" className="text-xs">
                      {template.count} sent
                    </Badge>
                  </Link>
                ))
              )}
              <Button variant="ghost" size="sm" className="w-full mt-2" asChild>
                <Link href="/clinic/templates">
                  View All Templates
                  <ArrowRight className="size-4 ml-1" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* Credit Usage */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-medium">Credit Usage</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Used</span>
                  <span className="font-medium">
                    {data?.stats.linksSent || 0} of {(data?.stats.creditsLeft || 0) + (data?.stats.linksSent || 0)}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all"
                    style={{
                      width: `${((data?.stats.linksSent || 0) /
                          ((data?.stats.creditsLeft || 0) + (data?.stats.linksSent || 0) || 1)) *
                        100
                        }%`,
                    }}
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  {data?.stats.creditsLeft || 0} credits remaining
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => setShowBuyCredits(true)}
                >
                  Buy More Credits
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      <BuyCreditsModal open={showBuyCredits} onOpenChange={setShowBuyCredits} currentCredits={data?.stats.creditsLeft || 0} />
    </div>
  );
}
