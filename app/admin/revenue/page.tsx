"use client";

import { useState, useEffect } from "react";
import {
  DollarSign,
  TrendingUp,
  CreditCard,
  Building2,
  ArrowUpRight,
  Download,
  Search,
  Loader2,
  Receipt,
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
import { formatDistanceToNow } from "date-fns";

interface Transaction {
  id: string;
  clinic_id: string;
  amount: number;
  credits_purchased: number;
  payment_provider: string;
  payment_id: string | null;
  status: string;
  created_at: string;
  clinic?: {
    clinic_name: string;
    email: string;
  };
}

interface RevenueStats {
  totalRevenue: number;
  thisMonthRevenue: number;
  transactionCount: number;
  avgPerClinic: number;
  transactions: Transaction[];
}

export default function RevenuePage() {
  const [data, setData] = useState<RevenueStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    async function fetchRevenue() {
      try {
        const response = await fetch("/api/admin/revenue");
        if (response.ok) {
          const result = await response.json();
          setData(result);
        }
      } catch (error) {
        console.error("Failed to fetch revenue:", error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchRevenue();
  }, []);

  if (isLoading) {
    return (
      <div className="p-4 lg:p-6 flex items-center justify-center min-h-[400px]">
        <Loader2 className="size-8 animate-spin text-primary" />
      </div>
    );
  }

  const transactions = data?.transactions || [];
  const filteredTransactions = transactions.filter((tx) => {
    const clinicName = tx.clinic?.clinic_name || "";
    const matchesSearch =
      clinicName.toLowerCase().includes(search.toLowerCase()) ||
      tx.id.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || tx.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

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
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                <DollarSign className="size-5 text-foreground" />
              </div>
            </div>
            <div className="mt-3">
              <p className="text-2xl font-semibold text-foreground">
                ${(data?.totalRevenue || 0).toLocaleString()}
              </p>
              <p className="text-sm text-muted-foreground">Total Revenue</p>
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
                ${(data?.thisMonthRevenue || 0).toLocaleString()}
              </p>
              <p className="text-sm text-muted-foreground">This Month</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                <CreditCard className="size-5 text-foreground" />
              </div>
            </div>
            <div className="mt-3">
              <p className="text-2xl font-semibold text-foreground">
                {data?.transactionCount || 0}
              </p>
              <p className="text-sm text-muted-foreground">Transactions</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                <Building2 className="size-5 text-foreground" />
              </div>
            </div>
            <div className="mt-3">
              <p className="text-2xl font-semibold text-foreground">
                ${(data?.avgPerClinic || 0).toFixed(2)}
              </p>
              <p className="text-sm text-muted-foreground">Avg. Per Clinic</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Transactions */}
      <div className="space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg font-semibold text-foreground">
            Transactions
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
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="refunded">Refunded</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Card>
          <CardContent className="p-0">
            {filteredTransactions.length === 0 ? (
              <div className="p-8 text-center">
                <Receipt className="size-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-medium text-foreground mb-1">
                  No transactions yet
                </h3>
                <p className="text-sm text-muted-foreground">
                  Transactions will appear here when clinics make purchases.
                </p>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="pl-6">Transaction ID</TableHead>
                    <TableHead>Clinic</TableHead>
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
                        {tx.id.slice(0, 8)}...
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">
                            {tx.clinic?.clinic_name || "Unknown"}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {tx.clinic?.email || "-"}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {tx.credits_purchased}
                      </TableCell>
                      <TableCell className="font-medium">
                        ${(tx.amount / 100).toFixed(2)}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            tx.status === "completed" ? "default" : "outline"
                          }
                          className={
                            tx.status === "completed"
                              ? "bg-accent/10 text-accent border-accent/20"
                              : ""
                          }
                        >
                          {tx.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="pr-6 text-muted-foreground text-sm">
                        {formatDistanceToNow(new Date(tx.created_at), {
                          addSuffix: true,
                        })}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
