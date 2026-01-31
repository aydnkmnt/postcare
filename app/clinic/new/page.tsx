"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Send,
  Copy,
  CheckCircle2,
  MessageCircle,
  Link2,
  User,
  Calendar,
  FileText,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { createClient } from "@/lib/supabase/client";
import { Template } from "@/lib/database.types";
import { toast } from "sonner";

export default function NewLinkPage() {
  const [step, setStep] = useState(1);
  const [patientName, setPatientName] = useState("");
  const [procedureDate, setProcedureDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [selectedTemplate, setSelectedTemplate] = useState("");
  const [generatedLink, setGeneratedLink] = useState("");
  const [copied, setCopied] = useState(false);
  const [templates, setTemplates] = useState<Template[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [creditsRemaining, setCreditsRemaining] = useState<number | null>(null);

  // Fetch templates on mount
  useEffect(() => {
    async function fetchTemplates() {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("templates")
        .select("*")
        .eq("is_active", true)
        .order("name");

      if (error) {
        console.error("Error fetching templates:", error);
        setError("Failed to load templates. Please refresh the page.");
      } else {
        setTemplates(data || []);
      }
      setIsLoading(false);
    }

    fetchTemplates();
  }, []);

  const handleGenerate = async () => {
    setError(null);
    setIsCreating(true);

    try {
      const response = await fetch("/api/create-link", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          template_id: selectedTemplate,
          patient_name: patientName || "Patient",
          procedure_date: procedureDate,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Failed to create link");
        return;
      }

      setGeneratedLink(data.link.url);
      setCreditsRemaining(data.credits_remaining);
      setStep(3);
      toast.success("Link created successfully!");
    } catch {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setIsCreating(false);
    }
  };

  const copyLink = () => {
    navigator.clipboard.writeText(generatedLink);
    setCopied(true);
    toast.success("Link copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const openWhatsApp = () => {
    const selectedTemplateName = templates.find(
      (t) => t.id === selectedTemplate
    )?.name;
    const message = `Hello ${patientName || "there"},

Your ${selectedTemplateName || "aftercare"} guide is ready:

${generatedLink}

Please review the instructions carefully and follow them for the best results.

Feel better soon! 🌸`;

    window.open(
      `https://wa.me/?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  if (isLoading) {
    return (
      <div className="p-4 lg:p-6 max-w-2xl mx-auto flex items-center justify-center min-h-[400px]">
        <Loader2 className="size-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="p-4 lg:p-6 max-w-2xl mx-auto">
      {/* Back Button */}
      <Button variant="ghost" className="mb-4" asChild>
        <Link href="/clinic">
          <ArrowLeft className="size-4 mr-2" />
          Back to Dashboard
        </Link>
      </Button>

      {/* Progress Steps */}
      <div className="flex items-center gap-2 mb-8">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center gap-2 flex-1">
            <div
              className={`flex size-8 items-center justify-center rounded-full text-sm font-medium ${s < step
                  ? "bg-accent text-accent-foreground"
                  : s === step
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
            >
              {s < step ? <CheckCircle2 className="size-4" /> : s}
            </div>
            <span
              className={`text-sm hidden sm:block ${s <= step ? "text-foreground" : "text-muted-foreground"
                }`}
            >
              {s === 1 ? "Select Template" : s === 2 ? "Patient Info" : "Send"}
            </span>
            {s < 3 && (
              <div
                className={`flex-1 h-px ${s < step ? "bg-accent" : "bg-border"
                  }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step 1: Select Template */}
      {step === 1 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Select Template</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              <Label htmlFor="template">Procedure Template</Label>
              <Select
                value={selectedTemplate}
                onValueChange={setSelectedTemplate}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choose a template" />
                </SelectTrigger>
                <SelectContent>
                  {templates.map((template) => (
                    <SelectItem key={template.id} value={template.id}>
                      <div className="flex items-center gap-2">
                        <FileText className="size-4 text-muted-foreground" />
                        <span>{template.name}</span>
                        <Badge variant="secondary" className="text-xs ml-auto">
                          {template.category}
                        </Badge>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {selectedTemplate && (
              <div className="rounded-lg border border-border bg-muted/50 p-4">
                <h4 className="font-medium text-foreground mb-2">
                  Template Preview
                </h4>
                <p className="text-sm text-muted-foreground">
                  {templates.find((t) => t.id === selectedTemplate)?.name}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Duration:{" "}
                  {templates.find((t) => t.id === selectedTemplate)
                    ?.duration_days}{" "}
                  days
                </p>
              </div>
            )}

            <Button
              className="w-full"
              disabled={!selectedTemplate}
              onClick={() => setStep(2)}
            >
              Continue
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Patient Information */}
      {step === 2 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Patient Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              <Label htmlFor="name">Patient Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input
                  id="name"
                  placeholder="e.g. Sarah Miller"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  className="pl-9"
                />
              </div>
              <p className="text-xs text-muted-foreground">
                Name will be shown on the care page for personalization
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="date">Procedure Date</Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input
                  id="date"
                  type="date"
                  value={procedureDate}
                  onChange={(e) => setProcedureDate(e.target.value)}
                  className="pl-9"
                />
              </div>
              <p className="text-xs text-muted-foreground">
                Used to calculate &quot;Day X since procedure&quot; on the care page
              </p>
            </div>

            <div className="flex gap-3 pt-2">
              <Button variant="outline" onClick={() => setStep(1)}>
                Back
              </Button>
              <Button
                className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground"
                onClick={handleGenerate}
                disabled={isCreating}
              >
                {isCreating ? (
                  <>
                    <Loader2 className="size-4 mr-2 animate-spin" />
                    Creating...
                  </>
                ) : (
                  "Generate Link"
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 3: Generated Link */}
      {step === 3 && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-full bg-accent/10">
                <CheckCircle2 className="size-5 text-accent" />
              </div>
              <div>
                <CardTitle className="text-lg">Link Generated!</CardTitle>
                <p className="text-sm text-muted-foreground">
                  1 credit used.{" "}
                  {creditsRemaining !== null
                    ? `${creditsRemaining} credits remaining.`
                    : ""}
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Link Display */}
            <div className="space-y-2">
              <Label>Your Link</Label>
              <div className="flex items-center gap-2">
                <div className="flex-1 flex items-center gap-2 rounded-lg border border-border bg-muted/50 px-3 py-2 overflow-hidden">
                  <Link2 className="size-4 text-muted-foreground flex-shrink-0" />
                  <span className="text-sm font-mono truncate">
                    {generatedLink}
                  </span>
                </div>
                <Button variant="outline" size="icon" onClick={copyLink}>
                  {copied ? (
                    <CheckCircle2 className="size-4 text-accent" />
                  ) : (
                    <Copy className="size-4" />
                  )}
                </Button>
              </div>
            </div>

            {/* Send Options */}
            <div className="space-y-2">
              <Label>Send via</Label>
              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant="outline"
                  className="h-auto py-4 flex-col gap-2 bg-[#25D366]/10 hover:bg-[#25D366]/20 border-[#25D366]/30"
                  onClick={openWhatsApp}
                >
                  <MessageCircle className="size-5 text-[#25D366]" />
                  <span className="text-xs">WhatsApp</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-auto py-4 flex-col gap-2 bg-transparent"
                  onClick={copyLink}
                >
                  <Copy className="size-5" />
                  <span className="text-xs">Copy Link</span>
                </Button>
              </div>
            </div>

            {/* Summary */}
            <div className="rounded-lg border border-border bg-muted/50 p-4 space-y-2">
              <h4 className="font-medium text-foreground text-sm">Summary</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <span className="text-muted-foreground">Template:</span>
                <span className="text-foreground">
                  {templates.find((t) => t.id === selectedTemplate)?.name}
                </span>
                <span className="text-muted-foreground">Patient:</span>
                <span className="text-foreground">
                  {patientName || "Patient"}
                </span>
                <span className="text-muted-foreground">Procedure Date:</span>
                <span className="text-foreground">{procedureDate}</span>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <Button variant="outline" asChild>
                <Link href="/clinic">Back to Dashboard</Link>
              </Button>
              <Button
                className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground"
                onClick={() => {
                  setStep(1);
                  setSelectedTemplate("");
                  setPatientName("");
                  setProcedureDate(new Date().toISOString().split("T")[0]);
                  setGeneratedLink("");
                  setError(null);
                }}
              >
                <Send className="size-4 mr-2" />
                Create Another
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
