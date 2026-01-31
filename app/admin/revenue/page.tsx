"use client";

import { useState } from "react";
import {
  DollarSign,
  TrendingUp,
  CreditCard,
  Building2,
  ArrowUpRight,
  Download,
  Search,
  Filter,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const revenueStats = [
  {
    label: "Total Revenue",
    value: "$12,847",
    change: "+23%",
    changeLabel: "vs last month",
    icon: DollarSign,
  },
  {
    label: "This Month",
    value: "$4,230",
    change: "+18%",
    changeLabel: "vs last month",
    icon: TrendingUp,
  },
  {
    label: "Transactions",
    value: "156",
    change: "+12",
    changeLabel: "this month",
    icon: CreditCard,
  },
  {
    label: "Avg. Per Clinic",
    value: "$273",
    change: "+8%",
    changeLabel: "vs last month",
    icon: Building2,
  },
];

const transactions = [
  {
    id: "TXN-001",
    clinic: "Beauty Clinic NYC",
    email: "contact@beautyclinic.com",
    plan: "Professional",
    credits: 150,
    amount: "$59",
    status: "completed",
    date: "Jan 31, 2026 10:24 AM",
  },
  {
    id: "TXN-002",
    clinic: "Glow Dermatology",
    email: "info@glowderm.com",
    plan: "Professional",
    credits: 150,
    amount: "$59",
    status: "completed",
    date: "Jan 30, 2026 2:15 PM",
  },
  {
    id: "TXN-003",
    clinic: "Premier Aesthetics",
    email: "contact@premieraesthetics.com",
    plan: "Enterprise",
    credits: 400,
    amount: "$99",
    status: "completed",
    date: "Jan 29, 2026 11:30 AM",
  },
  {
    id: "TXN-004",
    clinic: "Aesthetic Med Spa",
    email: "hello@aestheticmed.com",
    plan: "Starter",
    credits: 50,
    amount: "$29",
    status: "completed",
    date: "Jan 28, 2026 4:45 PM",
  },
  {
    id: "TXN-005",
    clinic: "Elite Cosmetic Center",
    email: "admin@elitecosmetic.com",
    plan: "Professional",
    credits: 150,
    amount: "$59",
    status: "completed",
    date: "Jan 27, 2026 9:20 AM",
  },
  {
    id: "TXN-006",
    clinic: "Radiance Skin Clinic",
    email: "info@radianceskin.com",
    plan: "Starter",
    credits: 50,
    amount: "$29",
    status: "completed",
    date: "Jan 26, 2026 3:10 PM",
  },
  {
    id: "TXN-007",
    clinic: "Beauty Clinic NYC",
    email: "contact@beautyclinic.com",
    plan: "Professional",
    credits: 150,
    amount: "$59",
    status: "completed",
    date: "Jan 25, 2026 10:00 AM",
  },
  {
    id: "TXN-008",
    clinic: "Skin Solutions LA",
    email: "team@skinsolutions.la",
    plan: "Starter",
    credits: 50,
    amount: "$29",
    status: "refunded",
    date: "Jan 24, 2026 2:30 PM",
  },
];

const monthlyRevenue = [
  { month: "Aug", revenue: 2100 },
  { month: "Sep", revenue: 2800 },
  { month: "Oct", revenue: 3200 },
  { month: "Nov", revenue: 3100 },
  { month: "Dec", revenue: 3580 },
  { month: "Jan", revenue: 4230 },
];

export default function RevenuePage() {
  const [search, setSearch] = useState("");
  const [planFilter, setPlanFilter] = useState("all");

  const filteredTransactions = transactions.filter((tx) => {
    const matchesSearch =
      tx.clinic.toLowerCase().includes(search.toLowerCase()) ||
      tx.id.toLowerCase().includes(search.toLowerCase());
    const matchesPlan = planFilter === "all" || tx.plan === planFilter;
    return matchesSearch && matchesPlan;
  });

  const maxRevenue = Math.max(...monthlyRevenue.map((m) => m.revenue));

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Revenue</h1>
          <p className="text-muted-foreground">
            Track platform revenue and transactions
          </p>
        </div>
        <Button variant="outline">
          <Download className="size-4 mr-2" />
          Export Report
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {revenueStats.map((stat) => (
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
              <p className="mt-1 text-xs text-muted-foreground">
                {stat.changeLabel}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Revenue Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-medium">
            Monthly Revenue
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-end gap-2 h-48">
            {monthlyRevenue.map((month) => (
              <div key={month.month} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full flex flex-col items-center">
                  <span className="text-xs font-medium text-foreground mb-1">
                    ${(month.revenue / 1000).toFixed(1)}k
                  </span>
                  <div
                    className="w-full bg-primary rounded-t-sm transition-all"
                    style={{
                      height: `${(month.revenue / maxRevenue) * 140}px`,
                    }}
                  />
                </div>
                <span className="text-xs text-muted-foreground">
                  {month.month}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Transactions */}
      <div className="space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg font-semibold text-foreground">
            Recent Transactions
          </h2>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                placeholder="Search transactions..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={planFilter} onValueChange={setPlanFilter}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Plan" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Plans</SelectItem>
                <SelectItem value="Starter">Starter</SelectItem>
                <SelectItem value="Professional">Professional</SelectItem>
                <SelectItem value="Enterprise">Enterprise</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="pl-6">Transaction ID</TableHead>
                  <TableHead>Clinic</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead>Credits</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="pr-6">Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTransactions.map((tx) => (
                  <TableRow key={tx.id}>
                    <TableCell className="pl-6 font-mono text-sm">
                      {tx.id}
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{tx.clinic}</p>
                        <p className="text-xs text-muted-foreground">
                          {tx.email}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{tx.plan}</Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {tx.credits}
                    </TableCell>
                    <TableCell className="font-medium">{tx.amount}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          tx.status === "completed" ? "default" : "outline"
                        }
                        className={
                          tx.status === "completed"
                            ? "bg-accent/10 text-accent border-accent/20"
                            : "text-muted-foreground"
                        }
                      >
                        {tx.status === "completed" ? "Completed" : "Refunded"}
                      </Badge>
                    </TableCell>
                    <TableCell className="pr-6 text-muted-foreground text-sm">
                      {tx.date}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
