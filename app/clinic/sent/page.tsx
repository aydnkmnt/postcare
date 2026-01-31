"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Send,
  Search,
  Plus,
  CheckCircle2,
  Circle,
  ExternalLink,
  Copy,
  MoreHorizontal,
  Trash2,
  Loader2,
  MessageCircle,
  Eye,
  Calendar,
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";
import { formatDistanceToNow, format } from "date-fns";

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

export default function SentLinksPage() {
  const [links, setLinks] = useState<LinkWithTemplate[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedLink, setCopiedLink] = useState<string | null>(null);

  const fetchLinks = async () => {
    const supabase = createClient();

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data: clinic } = await supabase
      .from("clinics")
      .select("id")
      .eq("user_id", user.id)
      .single();

    if (!clinic) return;

    const { data } = await supabase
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
      .order("created_at", { ascending: false });

    setLinks((data as unknown as LinkWithTemplate[]) || []);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchLinks();
  }, []);

  const filteredLinks = links.filter(
    (link) =>
      link.patient_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      link.templates.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const copyLink = (code: string) => {
    const url = `${window.location.origin}/p/${code}`;
    navigator.clipboard.writeText(url);
    setCopiedLink(code);
    toast.success("Link copied!");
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
        toast.success("Link deleted");
        fetchLinks();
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

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Sent Links</h1>
          <p className="text-muted-foreground">
            View and manage all your sent care links
          </p>
        </div>
        <Button className="bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
          <Link href="/clinic/new">
            <Plus className="size-4 mr-2" />
            New Link
          </Link>
        </Button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        <Input
          placeholder="Search by patient or procedure..."
          className="pl-9"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
              <Send className="size-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-semibold">{links.length}</p>
              <p className="text-sm text-muted-foreground">Total Links</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-accent/10">
              <CheckCircle2 className="size-5 text-accent" />
            </div>
            <div>
              <p className="text-2xl font-semibold">
                {links.filter((l) => l.view_count > 0).length}
              </p>
              <p className="text-sm text-muted-foreground">Viewed</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-blue-100">
              <Eye className="size-5 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-semibold">
                {links.reduce((acc, l) => acc + l.view_count, 0)}
              </p>
              <p className="text-sm text-muted-foreground">Total Views</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Links Table */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-medium">All Links</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {filteredLinks.length === 0 ? (
            <div className="p-8 text-center">
              <Send className="size-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-medium text-foreground mb-1">
                {searchQuery ? "No links found" : "No links yet"}
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                {searchQuery
                  ? "Try adjusting your search."
                  : "Create your first link to get started."}
              </p>
              {!searchQuery && (
                <Button asChild>
                  <Link href="/clinic/new">
                    <Plus className="size-4 mr-2" />
                    Create Link
                  </Link>
                </Button>
              )}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="pl-6">Patient</TableHead>
                  <TableHead>Procedure</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Views</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="pr-6 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLinks.map((link) => (
                  <TableRow key={link.id}>
                    <TableCell className="pl-6 font-medium">
                      {link.patient_name}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {link.templates.name}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="size-4" />
                        {format(new Date(link.procedure_date), "MMM d, yyyy")}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="text-xs">
                        <Eye className="size-3 mr-1" />
                        {link.view_count}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {link.view_count > 0 ? (
                        <div className="flex items-center gap-1.5">
                          <CheckCircle2 className="size-4 text-accent" />
                          <span className="text-sm">Viewed</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5">
                          <Circle className="size-4 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">
                            Sent
                          </span>
                        </div>
                      )}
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
                            WhatsApp
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <Link href={`/p/${link.unique_code}`} target="_blank">
                              <ExternalLink className="size-4 mr-2" />
                              Open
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
    </div>
  );
}
