"use client";

import { useState, useEffect } from "react";
import {
  Search,
  MoreHorizontal,
  Building2,
  Mail,
  CheckCircle2,
  Send,
  CreditCard,
  Loader2,
  Plus,
} from "lucide-react";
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
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { formatDistanceToNow, format } from "date-fns";

interface Clinic {
  id: string;
  name: string;
  email: string;
  credits: number;
  linksCount: number;
  joinedAt: string;
}

interface AdminStats {
  stats: {
    totalClinics: number;
    totalLinks: number;
    totalViews: number;
  };
  recentClinics: Clinic[];
}

export default function ClinicsPage() {
  const [data, setData] = useState<AdminStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedClinic, setSelectedClinic] = useState<Clinic | null>(null);

  useEffect(() => {
    async function fetchClinics() {
      try {
        const response = await fetch("/api/admin/stats");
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
            <p className="text-muted-foreground">Failed to load clinics</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const clinics = data.recentClinics;
  const filteredClinics = clinics.filter(
    (clinic) =>
      clinic.name.toLowerCase().includes(search.toLowerCase()) ||
      clinic.email.toLowerCase().includes(search.toLowerCase())
  );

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
                {data.stats.totalClinics}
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
                {data.stats.totalClinics}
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
                {data.stats.totalLinks.toLocaleString()}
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
                {data.stats.totalViews.toLocaleString()}
              </p>
              <p className="text-sm text-muted-foreground">Total Views</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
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
      </div>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          {filteredClinics.length === 0 ? (
            <div className="p-8 text-center">
              <Building2 className="size-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-medium text-foreground mb-1">
                {search ? "No clinics found" : "No clinics yet"}
              </h3>
              <p className="text-sm text-muted-foreground">
                {search
                  ? "Try adjusting your search."
                  : "Clinics will appear here when users sign up."}
              </p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="pl-6">Clinic</TableHead>
                  <TableHead>Links</TableHead>
                  <TableHead>Credits</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Joined</TableHead>
                  <TableHead className="pr-6 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredClinics.map((clinic) => (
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
                    <TableCell>
                      <Badge className="bg-accent/10 text-accent border-accent/20">
                        Active
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      {format(new Date(clinic.joinedAt), "MMM d, yyyy")}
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
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Mail className="size-4 mr-2" />
                            Send Email
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Plus className="size-4 mr-2" />
                            Add Credits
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
      <Dialog
        open={!!selectedClinic}
        onOpenChange={() => setSelectedClinic(null)}
      >
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{selectedClinic?.name}</DialogTitle>
            <DialogDescription>{selectedClinic?.email}</DialogDescription>
          </DialogHeader>
          {selectedClinic && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Links Sent</p>
                  <p className="font-medium">{selectedClinic.linksCount}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Credits</p>
                  <p className="font-medium">{selectedClinic.credits}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Joined</p>
                  <p className="font-medium">
                    {format(new Date(selectedClinic.joinedAt), "MMM d, yyyy")}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Status</p>
                  <Badge className="bg-accent/10 text-accent border-accent/20">
                    Active
                  </Badge>
                </div>
              </div>
              <div className="flex gap-2 pt-2">
                <Button variant="outline" className="flex-1 bg-transparent">
                  <Mail className="size-4 mr-2" />
                  Send Email
                </Button>
                <Button className="flex-1">
                  <Plus className="size-4 mr-2" />
                  Add Credits
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
