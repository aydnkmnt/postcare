"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Building2,
  Send,
  DollarSign,
  Eye,
  ArrowRight,
  CreditCard,
  Loader2,
  Users,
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
import { formatDistanceToNow, format } from "date-fns";

interface AdminStats {
  totalClinics: number;
  totalLinks: number;
  monthlyRevenue: number;
  viewRate: number;
  recentClinics: Array<{
    id: string;
    clinic_name: string;
    email: string;
    plan: string;
    credits: number;
    status: string;
    created_at: string;
    link_count?: number;
  }>;
  recentTransactions: Array<{
    id: string;
    amount: number;
    credits_purchased: number;
    created_at: string;
    clinic?: {
      clinic_name: string;
    };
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

  const stats = [
    {
      label: "Total Clinics",
      value: data?.totalClinics || 0,
      icon: Building2,
    },
    {
      label: "Links Generated",
      value: data?.totalLinks || 0,
      icon: Send,
    },
    {
      label: "Monthly Revenue",
      value: `$${(data?.monthlyRevenue || 0).toLocaleString()}`,
      icon: DollarSign,
    },
    {
      label: "View Rate",
      value: `${(data?.viewRate || 0).toFixed(1)}%`,
      icon: Eye,
    },
  ];

  const recentClinics = data?.recentClinics || [];
  const recentTransactions = data?.recentTransactions || [];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return (
          <Badge className="bg-accent/10 text-accent border-accent/20">
            Active
          </Badge>
        );
      case "expired":
        return <Badge variant="outline">Expired</Badge>;
      case "suspended":
        return <Badge variant="destructive">Suspended</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-foreground">
          Admin Dashboard
        </h1>
        <p className="text-muted-foreground">Platform overview and management</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                  <stat.icon className="size-5 text-foreground" />
                </div>
              </div>
              <div className="mt-3">
                <p className="text-2xl font-semibold text-foreground">
                  {typeof stat.value === "number"
                    ? stat.value.toLocaleString()
                    : stat.value}
                </p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Clinics */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">
              Recent Clinics
            </h2>
            <Link href="/admin/clinics">
              <Button variant="ghost" size="sm">
                View All
                <ArrowRight className="ml-1 size-4" />
              </Button>
            </Link>
          </div>
          <Card>
            <CardContent className="p-0">
              {recentClinics.length === 0 ? (
                <div className="p-8 text-center">
                  <Users className="size-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-medium text-foreground mb-1">
                    No clinics yet
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Clinics will appear here when they register.
                  </p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead className="pl-6">Clinic</TableHead>
                      <TableHead>Plan</TableHead>
                      <TableHead>Links</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="pr-6">Joined</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentClinics.slice(0, 5).map((clinic) => (
                      <TableRow key={clinic.id}>
                        <TableCell className="pl-6">
                          <div>
                            <p className="font-medium">{clinic.clinic_name}</p>
                            <p className="text-xs text-muted-foreground">
                              {clinic.email}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="capitalize">
                            {clinic.plan || "starter"}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {clinic.link_count || 0}
                        </TableCell>
                        <TableCell>{getStatusBadge(clinic.status || "active")}</TableCell>
                        <TableCell className="pr-6 text-muted-foreground text-sm">
                          {format(new Date(clinic.created_at), "MMM d, yyyy")}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Recent Transactions */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <CreditCard className="size-4" />
              Recent Transactions
            </h2>
          </div>
          <Card>
            <CardContent className="p-4">
              {recentTransactions.length === 0 ? (
                <div className="py-8 text-center">
                  <CreditCard className="size-10 text-muted-foreground mx-auto mb-3" />
                  <p className="text-sm text-muted-foreground">
                    No transactions yet
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {recentTransactions.slice(0, 5).map((tx) => (
                    <div
                      key={tx.id}
                      className="flex items-center justify-between py-2 border-b border-border last:border-0"
                    >
                      <div>
                        <p className="font-medium text-sm">
                          {tx.clinic?.clinic_name || "Unknown"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {tx.credits_purchased} credits •{" "}
                          {formatDistanceToNow(new Date(tx.created_at), {
                            addSuffix: true,
                          })}
                        </p>
                      </div>
                      <span className="font-semibold text-accent">
                        ${(tx.amount / 100).toFixed(0)}
                      </span>
                    </div>
                  ))}
                  <Link href="/admin/revenue">
                    <Button variant="ghost" size="sm" className="w-full">
                      View All Transactions
                      <ArrowRight className="ml-1 size-4" />
                    </Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
