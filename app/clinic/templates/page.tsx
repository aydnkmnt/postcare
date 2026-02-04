"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Search,
  Plus,
  Eye,
  Send,
  FileText,
  Loader2,
  Sparkles,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface Template {
  id: string;
  slug: string;
  name: string;
  category: string;
  duration_days: number;
  timesSent: number;
}

export default function TemplatesPage() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [categories, setCategories] = useState<string[]>(["All"]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    async function fetchTemplates() {
      try {
        const response = await fetch("/api/clinic/templates");
        if (response.ok) {
          const data = await response.json();
          setTemplates(data.templates || []);
          setCategories(data.categories || ["All"]);
        }
      } catch (error) {
        console.error("Failed to fetch templates:", error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchTemplates();
  }, []);

  const filteredTemplates = templates.filter((template) => {
    const matchesSearch = template.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesCategory =
      activeCategory === "All" || template.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  // Sort by usage - most used first
  const sortedTemplates = [...filteredTemplates].sort(
    (a, b) => b.timesSent - a.timesSent
  );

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
          <h1 className="text-2xl font-semibold text-foreground">Templates</h1>
          <p className="text-muted-foreground">
            Choose a template to send post-care instructions
          </p>
        </div>
        <Button asChild>
          <Link href="/clinic/templates/new">
            <Plus className="size-4 mr-2" />
            Create Template
          </Link>
        </Button>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            placeholder="Search templates..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Tabs
          value={activeCategory}
          onValueChange={setActiveCategory}
          className="w-full sm:w-auto"
        >
          <TabsList className="h-9 flex-wrap">
            {categories.map((category) => (
              <TabsTrigger key={category} value={category} className="text-xs">
                {category}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {/* Templates Grid */}
      {templates.length === 0 ? (
        <div className="text-center py-12">
          <FileText className="size-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">
            No templates available
          </h3>
          <p className="text-muted-foreground mb-4">
            Templates will appear here when created by your administrator.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sortedTemplates.map((template) => (
            <Card
              key={template.id}
              className="group hover:border-primary/50 transition-colors"
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                    <Sparkles className="size-5 text-primary" />
                  </div>
                  {template.timesSent > 10 && (
                    <Badge variant="secondary" className="text-xs">
                      Popular
                    </Badge>
                  )}
                </div>

                <h3 className="font-medium text-foreground mb-1">
                  {template.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {template.category}
                </p>

                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <FileText className="size-3" />
                    {template.duration_days} days
                  </div>
                  <div className="flex items-center gap-1">
                    <Send className="size-3" />
                    {template.timesSent} sent
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground"
                    size="sm"
                    asChild
                  >
                    <Link href={`/clinic/new?template=${template.id}`}>
                      <Send className="size-3 mr-1.5" />
                      Use Template
                    </Link>
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/clinic/templates/${template.id}`}>
                      <Eye className="size-3 mr-1.5" />
                      Edit & Preview
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {filteredTemplates.length === 0 && templates.length > 0 && (
        <div className="text-center py-12">
          <FileText className="size-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">
            No templates found
          </h3>
          <p className="text-muted-foreground mb-4">
            Try adjusting your search or filter
          </p>
          <Button
            variant="outline"
            onClick={() => {
              setSearch("");
              setActiveCategory("All");
            }}
          >
            Clear Filters
          </Button>
        </div>
      )}
    </div>
  );
}
