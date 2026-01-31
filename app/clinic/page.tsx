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
  Trash2,
  Loader2,
  MessageCircle,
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
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";
import { formatDistanceToNow } from "date-fns";

interface LinkWithTemplate {
  id: string;
  unique_code: string;
  patient_name: string;
  procedure_date: string;
  view_count: number;
  created_at: string;
  is_active: boolean;
  templates: {
    name: string;
    category: string;
  };
}

interface ClinicStats {
  totalLinks: number;
  totalViews: number;
  credits: number;
  recentLinks: LinkWithTemplate[];
}

export default function ClinicDashboard() {
  const [copiedLink, setCopiedLink] = useState<string | null>(null);
  const [stats, setStats] = useState<ClinicStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchData = async () => {
    const supabase = createClient();

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    // Get clinic
    const { data: clinic } = await supabase
      .from("clinics")
      .select("id, credits")
      .eq("user_id", user.id)
      .single();

    if (!clinic) return;

    // Get links with template info
    const { data: links } = await supabase
      .from("links")
      .select(`
        id,
        unique_code,
        patient_name,
        procedure_date,
        view_count,
        created_at,
        is_active,
        templates (
          name,
          category
        )
      `)
      .eq("clinic_id", clinic.id)
      .eq("is_active", true)
      .order("created_at", { ascending: false })
      .limit(10);

    // Calculate totals
    const { data: allLinks } = await supabase
      .from("links")
      .select("view_count")
      .eq("clinic_id", clinic.id)
      .eq("is_active", true);

    const totalLinks = allLinks?.length || 0;
    const totalViews = allLinks?.reduce((acc, link) => acc + (link.view_count || 0), 0) || 0;

    setStats({
      totalLinks,
      totalViews,
      credits: clinic.credits,
      recentLinks: (links as unknown as LinkWithTemplate[]) || [],
    });
    setIsLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const copyLink = (code: string) => {
    const url = `${window.location.origin}/p/${code}`;
    navigator.clipboard.writeText(url);
    setCopiedLink(code);
    toast.success("Link copied to clipboard!");
    setTimeout(() => setCopiedLink(null), 2000);
  };

  const shareWhatsApp = (link: LinkWithTemplate) => {
    const url = `${window.location.origin}/p/${link.unique_code}`;
    const message = `Hello ${link.patient_name},

Your ${link.templates.name} aftercare guide is ready:

${url}

Please review the instructions carefully and follow them for the best results.

Feel better soon! 🌸`;

    window.open(
      `https://wa.me/?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  const deleteLink = async (id: string) => {
    try {
      const response = await fetch(`/api/links/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        toast.success("Link deleted successfully");
        fetchData(); // Refresh data
      } else {
        toast.error("Failed to delete link");
      }
    } catch {
      toast.error("An error occurred");
    }
  };

  if (isLoading) {
    return (
      <div className="p-4 lg:p-6 flex items-center justify-center min-h-[400px]">
        <Loader2 className="size-8 animate-spin text-primary" />
      </div>
    );
  }

  const statsData = [
    {
      label: "Links Sent",
      value: stats?.totalLinks.toString() || "0",
      change: "Total active links",
      icon: Send,
      trend: "up",
    },
    {
      label: "Total Views",
      value: stats?.totalViews.toString() || "0",
      change: stats?.totalLinks ? `${Math.round((stats.totalViews / stats.totalLinks) * 100)}% avg view rate` : "No links yet",
      icon: Eye,
      trend: "up",
    },
    {
      label: "Credits Left",
      value: stats?.credits.toString() || "0",
      change: stats?.credits && stats.credits < 10 ? "Running low!" : "Available to use",
      icon: TrendingUp,
      trend: stats?.credits && stats.credits < 10 ? "down" : "neutral",
    },
    {
      label: "Recent Activity",
      value: stats?.recentLinks.length ? formatDistanceToNow(new Date(stats.recentLinks[0].created_at), { addSuffix: true }) : "No links",
      change: "Last link created",
      icon: Clock,
      trend: "up",
    },
  ];

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here&apos;s your clinic overview.
          </p>
        </div>
        <Button className="bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
          <Link href="/clinic/new">
            <Plus className="size-4 mr-2" />
            Create New Link
          </Link>
        </Button>
      </div>

      {/* Low Credits Warning */}
      {stats?.credits !== undefined && stats.credits < 10 && (
        <Card className="border-orange-200 bg-orange-50">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <TrendingUp className="size-5 text-orange-600" />
              <div>
                <p className="font-medium text-orange-800">Running Low on Credits</p>
                <p className="text-sm text-orange-600">
                  You have {stats.credits} credits remaining. Purchase more to keep creating links.
                </p>
              </div>
            </div>
            <Button variant="outline" className="border-orange-300 text-orange-700 hover:bg-orange-100" asChild>
              <Link href="/pricing">Buy Credits</Link>
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statsData.map((stat) => (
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
                {stat.trend === "down" && (
                  <Badge
                    variant="secondary"
                    className="bg-orange-100 text-orange-700 border-0"
                  >
                    Low
                  </Badge>
                )}
              </div>
              <div className="mt-3">
                <p className="text-2xl font-semibold text-foreground">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">{stat.change}</p>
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
            {stats?.recentLinks.length === 0 ? (
              <div className="p-8 text-center">
                <Send className="size-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-medium text-foreground mb-1">No links yet</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Create your first patient care link to get started.
                </p>
                <Button asChild>
                  <Link href="/clinic/new">
                    <Plus className="size-4 mr-2" />
                    Create First Link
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
                  {stats?.recentLinks.map((link) => (
                    <TableRow key={link.id}>
                      <TableCell className="pl-6 font-medium">
                        {link.patient_name}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {link.templates.name}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1.5">
                          {link.view_count > 0 ? (
                            <>
                              <CheckCircle2 className="size-4 text-accent" />
                              <span className="text-sm">
                                Viewed ({link.view_count})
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
                      <TableCell className="text-muted-foreground">
                        {formatDistanceToNow(new Date(link.created_at), { addSuffix: true })}
                      </TableCell>
                      <TableCell className="pr-6 text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="size-8">
                              <MoreHorizontal className="size-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => copyLink(link.unique_code)}>
                              <Copy className="size-4 mr-2" />
                              {copiedLink === link.unique_code ? "Copied!" : "Copy Link"}
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => shareWhatsApp(link)}>
                              <MessageCircle className="size-4 mr-2" />
                              Share on WhatsApp
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                              <Link href={`/p/${link.unique_code}`} target="_blank">
                                <ExternalLink className="size-4 mr-2" />
                                Open Link
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              className="text-destructive"
                              onClick={() => deleteLink(link.id)}
                            >
                              <Trash2 className="size-4 mr-2" />
                              Delete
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

        {/* Quick Actions */}
        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-medium">
                Credit Usage
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Available</span>
                  <span className="font-medium">{stats?.credits || 0} credits</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div
                    className={`h-full rounded-full ${(stats?.credits || 0) < 10 ? "bg-orange-500" : "bg-primary"
                      }`}
                    style={{ width: `${Math.min(((stats?.credits || 0) / 50) * 100, 100)}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  Each link uses 1 credit.
                </p>
                <Button variant="outline" className="w-full bg-transparent" size="sm" asChild>
                  <Link href="/pricing">Buy More Credits</Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-medium">
                Quick Start
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full justify-start" variant="outline" asChild>
                <Link href="/clinic/new">
                  <Plus className="size-4 mr-2" />
                  Create New Link
                </Link>
              </Button>
              <Button className="w-full justify-start" variant="outline" asChild>
                <Link href="/clinic/templates">
                  View All Templates
                  <ArrowRight className="size-4 ml-auto" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
