"use client";

import { useState, useEffect } from "react";
import {
  Search,
  Filter,
  Copy,
  ExternalLink,
  CheckCircle2,
  Circle,
  Clock,
  MoreHorizontal,
  Download,
  Eye,
  Loader2,
  Send,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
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
import { format, formatDistanceToNow } from "date-fns";

function safeFormatDate(dateStr: string, formatStr: string): string {
    try {
        const date = new Date(dateStr)
        if (isNaN(date.getTime())) return 'N/A'
        return format(date, formatStr)
    } catch {
        return 'N/A'
    }
}

interface LinkData {
  id: string;
  patient: string;
  procedure: string;
  link: string;
  uniqueCode: string;
  sentAt: string;
  status: string;
  views: number;
  lastViewed: string | null;
}

interface LinksData {
  links: LinkData[];
  stats: {
    totalLinks: number;
    viewRate: string;
    totalViews: number;
  };
}

export default function SentLinksPage() {
  const [data, setData] = useState<LinksData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [copiedLink, setCopiedLink] = useState<string | null>(null);

  useEffect(() => {
    async function fetchLinks() {
      try {
        const response = await fetch("/api/clinic/links");
        if (response.ok) {
          const result = await response.json();
          setData(result);
        } else {
          setError("Failed to load sent links. Please try again.");
        }
      } catch (error) {
        console.error("Failed to fetch links:", error);
        setError("Failed to load sent links. Please try again.");
      } finally {
        setIsLoading(false);
      }
    }

    fetchLinks();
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

  const allLinks = data?.links || [];
  const filteredLinks = allLinks.filter((link) => {
    const matchesSearch =
      link.patient.toLowerCase().includes(search.toLowerCase()) ||
      link.procedure.toLowerCase().includes(search.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || link.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Sent Links</h1>
        <p className="text-muted-foreground">
          View and manage all your sent post-care links
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
              <Eye className="size-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-foreground">
                {data?.stats.totalLinks || 0}
              </p>
              <p className="text-sm text-muted-foreground">Total Links Sent</p>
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
                {data?.stats.viewRate || 0}%
              </p>
              <p className="text-sm text-muted-foreground">View Rate</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
              <Clock className="size-5 text-muted-foreground" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-foreground">
                {data?.stats.totalViews || 0}
              </p>
              <p className="text-sm text-muted-foreground">Total Page Views</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              placeholder="Search patient or procedure..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-36">
              <Filter className="size-4 mr-2" />
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="viewed">Viewed</SelectItem>
              <SelectItem value="sent">Not Viewed</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button variant="outline" size="sm">
          <Download className="size-4 mr-2" />
          Export CSV
        </Button>
      </div>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          {allLinks.length === 0 ? (
            <div className="p-8 text-center">
              <Send className="size-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-medium text-foreground mb-1">No links yet</h3>
              <p className="text-sm text-muted-foreground">
                Create your first post-care link to get started.
              </p>
            </div>
          ) : filteredLinks.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-muted-foreground">No links match your filters</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="pl-6">Patient</TableHead>
                  <TableHead>Procedure</TableHead>
                  <TableHead>Link</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Sent</TableHead>
                  <TableHead className="pr-6 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLinks.map((link) => (
                  <TableRow key={link.id}>
                    <TableCell className="pl-6 font-medium">
                      {link.patient}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {link.procedure}
                    </TableCell>
                    <TableCell>
                      <code className="text-xs bg-muted px-1.5 py-0.5 rounded">
                        {link.link}
                      </code>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5">
                        {link.status === "viewed" ? (
                          <>
                            <CheckCircle2 className="size-4 text-accent" />
                            <span className="text-sm">
                              {link.views} view{link.views !== 1 ? "s" : ""}
                            </span>
                          </>
                        ) : (
                          <>
                            <Circle className="size-4 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">
                              Not viewed
                            </span>
                          </>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      {safeFormatDate(link.sentAt, "MMM d, yyyy h:mm a")}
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
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>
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
    </div>
  );
}
