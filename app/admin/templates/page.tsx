"use client";

import { useState } from "react";
import {
  Search,
  Plus,
  MoreHorizontal,
  FileText,
  Eye,
  Edit,
  Trash2,
  Copy,
  Syringe,
  Droplets,
  Sparkles,
  Scissors,
  Sun,
  Heart,
  CheckCircle2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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

const templates = [
  {
    id: "1",
    name: "Botox - Forehead & Frown Lines",
    category: "Injectable",
    icon: Syringe,
    instructions: 12,
    usageCount: 1245,
    status: "active",
    createdAt: "Oct 15, 2025",
    updatedAt: "Jan 20, 2026",
  },
  {
    id: "2",
    name: "Botox - Crow's Feet",
    category: "Injectable",
    icon: Syringe,
    instructions: 10,
    usageCount: 892,
    status: "active",
    createdAt: "Oct 15, 2025",
    updatedAt: "Jan 18, 2026",
  },
  {
    id: "3",
    name: "Dermal Filler - Lips",
    category: "Injectable",
    icon: Droplets,
    instructions: 11,
    usageCount: 1567,
    status: "active",
    createdAt: "Oct 18, 2025",
    updatedAt: "Jan 22, 2026",
  },
  {
    id: "4",
    name: "Dermal Filler - Cheeks",
    category: "Injectable",
    icon: Droplets,
    instructions: 10,
    usageCount: 734,
    status: "active",
    createdAt: "Oct 18, 2025",
    updatedAt: "Dec 10, 2025",
  },
  {
    id: "5",
    name: "Dermal Filler - Jawline",
    category: "Injectable",
    icon: Droplets,
    instructions: 10,
    usageCount: 456,
    status: "active",
    createdAt: "Nov 5, 2025",
    updatedAt: "Jan 5, 2026",
  },
  {
    id: "6",
    name: "Chemical Peel - Light",
    category: "Skin Treatment",
    icon: Sparkles,
    instructions: 8,
    usageCount: 623,
    status: "active",
    createdAt: "Oct 20, 2025",
    updatedAt: "Jan 15, 2026",
  },
  {
    id: "7",
    name: "Chemical Peel - Medium",
    category: "Skin Treatment",
    icon: Sparkles,
    instructions: 11,
    usageCount: 412,
    status: "active",
    createdAt: "Oct 20, 2025",
    updatedAt: "Jan 12, 2026",
  },
  {
    id: "8",
    name: "Chemical Peel - Deep",
    category: "Skin Treatment",
    icon: Sparkles,
    instructions: 15,
    usageCount: 189,
    status: "draft",
    createdAt: "Jan 10, 2026",
    updatedAt: "Jan 28, 2026",
  },
  {
    id: "9",
    name: "Rhinoplasty - Post-Op",
    category: "Surgery",
    icon: Scissors,
    instructions: 18,
    usageCount: 567,
    status: "active",
    createdAt: "Nov 1, 2025",
    updatedAt: "Jan 25, 2026",
  },
  {
    id: "10",
    name: "Blepharoplasty - Post-Op",
    category: "Surgery",
    icon: Scissors,
    instructions: 16,
    usageCount: 234,
    status: "active",
    createdAt: "Nov 8, 2025",
    updatedAt: "Dec 20, 2025",
  },
  {
    id: "11",
    name: "Laser Hair Removal",
    category: "Laser",
    icon: Sun,
    instructions: 7,
    usageCount: 1890,
    status: "active",
    createdAt: "Oct 25, 2025",
    updatedAt: "Jan 10, 2026",
  },
  {
    id: "12",
    name: "Microneedling",
    category: "Skin Treatment",
    icon: Heart,
    instructions: 9,
    usageCount: 756,
    status: "active",
    createdAt: "Nov 12, 2025",
    updatedAt: "Jan 8, 2026",
  },
];

const categories = [
  "All",
  "Injectable",
  "Skin Treatment",
  "Surgery",
  "Laser",
];

export default function AdminTemplatesPage() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredTemplates = templates.filter((template) => {
    const matchesSearch = template.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesCategory =
      categoryFilter === "All" || template.category === categoryFilter;
    const matchesStatus =
      statusFilter === "all" || template.status === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const totalUsage = templates.reduce((acc, t) => acc + t.usageCount, 0);

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Templates</h1>
          <p className="text-muted-foreground">
            Manage post-care instruction templates
          </p>
        </div>
        <Button>
          <Plus className="size-4 mr-2" />
          Create Template
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
              <FileText className="size-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-foreground">
                {templates.length}
              </p>
              <p className="text-sm text-muted-foreground">Total Templates</p>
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
                {templates.filter((t) => t.status === "active").length}
              </p>
              <p className="text-sm text-muted-foreground">Active</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
              <Eye className="size-5 text-foreground" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-foreground">
                {totalUsage.toLocaleString()}
              </p>
              <p className="text-sm text-muted-foreground">Total Usage</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            placeholder="Search templates..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-full sm:w-44">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-36">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="draft">Draft</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="pl-6">Template</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Instructions</TableHead>
                <TableHead>Usage</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Updated</TableHead>
                <TableHead className="pr-6 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTemplates.map((template) => (
                <TableRow key={template.id}>
                  <TableCell className="pl-6">
                    <div className="flex items-center gap-3">
                      <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10">
                        <template.icon className="size-4 text-primary" />
                      </div>
                      <span className="font-medium">{template.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">{template.category}</Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {template.instructions} steps
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {template.usageCount.toLocaleString()}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        template.status === "active" ? "default" : "outline"
                      }
                      className={
                        template.status === "active"
                          ? "bg-accent/10 text-accent border-accent/20"
                          : ""
                      }
                    >
                      {template.status === "active" ? "Active" : "Draft"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">
                    {template.updatedAt}
                  </TableCell>
                  <TableCell className="pr-6 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="size-8">
                          <MoreHorizontal className="size-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Eye className="size-4 mr-2" />
                          Preview
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit className="size-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Copy className="size-4 mr-2" />
                          Duplicate
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive">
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
        </CardContent>
      </Card>
    </div>
  );
}
