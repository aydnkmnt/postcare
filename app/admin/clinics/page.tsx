"use client";

import { useState, useEffect } from "react";
import {
  Search,
  MoreHorizontal,
  Building2,
  Mail,
  ExternalLink,
  Ban,
  CheckCircle2,
  Eye,
  Send,
  CreditCard,
  Loader2,
  Users,
  Phone,
  Plus,
} from "lucide-react";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { formatDistanceToNow, format } from "date-fns";

interface Clinic {
  id: string;
  user_id: string;
  clinic_name: string;
  email: string;
  phone: string | null;
  plan: string;
  status: string;
  credits: number;
  last_active_at: string;
  created_at: string;
  updated_at: string;
  link_count?: number;
  total_views?: number;
  total_revenue?: number;
}

interface ClinicsData {
  clinics: Clinic[];
  totalLinks: number;
  totalRevenue: number;
}

export default function ClinicsPage() {
  const [data, setData] = useState<ClinicsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [planFilter, setPlanFilter] = useState("all");
  const [selectedClinic, setSelectedClinic] = useState<Clinic | null>(null);
  const [isAddingCredits, setIsAddingCredits] = useState(false);
  const [creditAmount, setCreditAmount] = useState(0);

  useEffect(() => {
    async function fetchClinics() {
      try {
        const response = await fetch("/api/admin/clinics");
        if (response.ok) {
          const result = await response.json();
          setData(result);
        }
      } catch (error) {
        console.error("Failed to fetch clinics:", error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchClinics();
  }, []);


  async function handleAddCredits() {
    if (!selectedClinic || creditAmount <= 0) return;

    setIsAddingCredits(true);
    try {
      const response = await fetch(`/api/admin/clinics/${selectedClinic.id}/credits`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: creditAmount })
      });

      if (response.ok) {
        // Update local state
        const result = await response.json();

        // Update the selected clinic
        setSelectedClinic(prev => prev ? { ...prev, credits: result.newCredits } : null);

        // Update the main list
        setData(prev => prev ? {
          ...prev,
          clinics: prev.clinics.map(c =>
            c.id === selectedClinic.id ? { ...c, credits: result.newCredits } : c
          )
        } : null);

        setCreditAmount(0);
        // We could show a success toast here
      }
    } catch (error) {
      console.error('Failed to add credits:', error);
    } finally {
      setIsAddingCredits(false);
    }
  }


  if (isLoading) {
    return (
      <div className="p-4 lg:p-6 flex items-center justify-center min-h-[400px]">
        <Loader2 className="size-8 animate-spin text-primary" />
      </div>
    );
  }

  const clinics = data?.clinics || [];
  const filteredClinics = clinics.filter((clinic) => {
    const matchesSearch =
      clinic.clinic_name.toLowerCase().includes(search.toLowerCase()) ||
      clinic.email.toLowerCase().includes(search.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || clinic.status === statusFilter;
    const matchesPlan =
      planFilter === "all" || clinic.plan.toLowerCase() === planFilter.toLowerCase();
    return matchesSearch && matchesStatus && matchesPlan;
  });

  const activeClinics = clinics.filter((c) => c.status === "active").length;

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

  const getPlanBadge = (plan: string) => {
    return (
      <Badge variant="secondary" className="capitalize">
        {plan}
      </Badge>
    );
  };

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Clinics</h1>
        <p className="text-muted-foreground">
          Manage all registered clinics on the platform
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-4">
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
              <Building2 className="size-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-foreground">
                {clinics.length}
              </p>
              <p className="text-sm text-muted-foreground">Total Clinics</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="flex size-10 items-center justify-center rounded-lg bg-accent/10">
              <CheckCircle2 className="size-5 text-accent" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-foreground">
                {activeClinics}
              </p>
              <p className="text-sm text-muted-foreground">Active</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
              <Send className="size-5 text-foreground" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-foreground">
                {(data?.totalLinks || 0).toLocaleString()}
              </p>
              <p className="text-sm text-muted-foreground">Total Links</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
              <CreditCard className="size-5 text-foreground" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-foreground">
                ${(data?.totalRevenue || 0).toLocaleString()}
              </p>
              <p className="text-sm text-muted-foreground">Total Revenue</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            placeholder="Search clinics..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-36">
            <SelectValue placeholder="All Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="expired">Expired</SelectItem>
            <SelectItem value="suspended">Suspended</SelectItem>
          </SelectContent>
        </Select>
        <Select value={planFilter} onValueChange={setPlanFilter}>
          <SelectTrigger className="w-full sm:w-36">
            <SelectValue placeholder="All Plans" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Plans</SelectItem>
            <SelectItem value="starter">Starter</SelectItem>
            <SelectItem value="professional">Professional</SelectItem>
            <SelectItem value="enterprise">Enterprise</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          {filteredClinics.length === 0 ? (
            <div className="p-8 text-center">
              <Users className="size-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-medium text-foreground mb-1">
                {clinics.length === 0 ? "No clinics yet" : "No clinics found"}
              </h3>
              <p className="text-sm text-muted-foreground">
                {clinics.length === 0
                  ? "Clinics will appear here when they register."
                  : "Try adjusting your search or filters."}
              </p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="pl-6">Clinic</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead>Links</TableHead>
                  <TableHead>Credits</TableHead>
                  <TableHead>Revenue</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Last Active</TableHead>
                  <TableHead className="pr-6 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredClinics.map((clinic) => (
                  <TableRow key={clinic.id}>
                    <TableCell className="pl-6">
                      <div>
                        <p className="font-medium">{clinic.clinic_name}</p>
                        <p className="text-xs text-muted-foreground">
                          {clinic.email}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>{getPlanBadge(clinic.plan)}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {clinic.link_count || 0}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {clinic.credits}
                    </TableCell>
                    <TableCell className="font-medium">
                      ${(clinic.total_revenue || 0).toLocaleString()}
                    </TableCell>
                    <TableCell>{getStatusBadge(clinic.status)}</TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      {formatDistanceToNow(new Date(clinic.last_active_at || clinic.updated_at), {
                        addSuffix: true,
                      })}
                    </TableCell>
                    <TableCell className="pr-6 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="size-8">
                            <MoreHorizontal className="size-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() => setSelectedClinic(clinic)}
                          >
                            <Eye className="size-4 mr-2" />
                            View Details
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

      {/* Clinic Detail Dialog */}
      <Dialog open={!!selectedClinic} onOpenChange={() => setSelectedClinic(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{selectedClinic?.clinic_name}</DialogTitle>
            <DialogDescription>Clinic Details</DialogDescription>
          </DialogHeader>
          {selectedClinic && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                {getStatusBadge(selectedClinic.status)}
                {getPlanBadge(selectedClinic.plan)}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium">{selectedClinic.email}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <p className="font-medium">{selectedClinic.phone || "Not provided"}</p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground">Credits</p>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm" className="h-6 text-xs" onClick={() => setCreditAmount(0)}>
                          <Plus className="h-3 w-3 mr-1" /> Add
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Add Manual Credits</DialogTitle>
                          <DialogDescription>
                            Add credits to {selectedClinic.clinic_name}. These credits do not expire.
                          </DialogDescription>
                        </DialogHeader>
                        <div className="py-4">
                          <Label htmlFor="credits">Amount</Label>
                          <Input
                            id="credits"
                            type="number"
                            value={creditAmount}
                            onChange={(e) => setCreditAmount(parseInt(e.target.value) || 0)}
                            placeholder="Enter amount"
                          />
                        </div>
                        <div className="flex justify-end gap-2">
                          <Button
                            onClick={handleAddCredits}
                            disabled={isAddingCredits || creditAmount <= 0}
                          >
                            {isAddingCredits ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Add Credits'}
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                  <p className="font-medium">{selectedClinic.credits}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Links Created</p>
                  <p className="font-medium">{selectedClinic.link_count || 0}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Total Revenue</p>
                  <p className="font-medium">${(selectedClinic.total_revenue || 0).toLocaleString()}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Joined</p>
                  <p className="font-medium">
                    {format(new Date(selectedClinic.created_at), "MMM d, yyyy")}
                  </p>
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Last Active</p>
                <p className="font-medium">
                  {formatDistanceToNow(new Date(selectedClinic.last_active_at || selectedClinic.updated_at), {
                    addSuffix: true,
                  })}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
