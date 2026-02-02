"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Send,
  Copy,
  CheckCircle2,
  MessageCircle,
  Mail,
  Link2,
  User,
  Phone,
  FileText,
  Loader2,
  AlertCircle,
  Calendar,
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

interface Template {
  id: string;
  name: string;
  category: string;
  slug: string;
}

function NewLinkPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const preselectedTemplate = searchParams.get("template");

  const [step, setStep] = useState(1);
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [procedureDate, setProcedureDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [selectedTemplate, setSelectedTemplate] = useState("");
  const [generatedLink, setGeneratedLink] = useState("");
  const [copied, setCopied] = useState(false);
  const [templates, setTemplates] = useState<Template[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [error, setError] = useState("");
  const [creditsRemaining, setCreditsRemaining] = useState<number | null>(null);

  // Fetch templates from database
  useEffect(() => {
    async function fetchTemplates() {
      try {
        const response = await fetch("/api/templates");
        if (response.ok) {
          const data = await response.json();
          setTemplates(data.templates || []);

          // Pre-select template if provided in URL
          if (preselectedTemplate) {
            const templateExists = (data.templates || []).some(
              (t: Template) => t.id === preselectedTemplate
            );
            if (templateExists) {
              setSelectedTemplate(preselectedTemplate);
              setStep(2); // Skip to patient info step
            }
          }
        }
      } catch (error) {
        console.error("Failed to fetch templates:", error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchTemplates();
  }, [preselectedTemplate]);

  const handleGenerate = async () => {
    setError("");
    setIsCreating(true);

    try {
      const response = await fetch("/api/create-link", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          template_id: selectedTemplate,
          patient_name: patientName,
          procedure_date: procedureDate,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Failed to create link");
        setIsCreating(false);
        return;
      }

      setGeneratedLink(data.link.url);
      setCreditsRemaining(data.credits_remaining);
      setStep(3);
    } catch (error) {
      setError("Network error. Please try again.");
    } finally {
      setIsCreating(false);
    }
  };

  const copyLink = () => {
    navigator.clipboard.writeText(generatedLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const openWhatsApp = () => {
    const message = `Hi ${patientName || "there"}! Here are your post-care instructions: ${generatedLink}`;
    window.open(
      `https://wa.me/${patientPhone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  const selectedTemplateName = templates.find(
    (t) => t.id === selectedTemplate
  )?.name;

  if (isLoading) {
    return (
      <div className="p-4 lg:p-6 flex items-center justify-center min-h-[400px]">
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
                className={`flex-1 h-0.5 ${s < step ? "bg-accent" : "bg-muted"
                  }`}
              />
            )}
          </div>
        ))}
      </div>

      {error && (
        <Alert variant="destructive" className="mb-6">
          <AlertCircle className="size-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Step 1: Select Template */}
      {step === 1 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="size-5" />
              Select Care Template
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {templates.length === 0 ? (
              <div className="text-center py-8">
                <FileText className="size-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-medium mb-1">No templates available</h3>
                <p className="text-sm text-muted-foreground">
                  Please contact your administrator to set up templates.
                </p>
              </div>
            ) : (
              <>
                <div className="grid gap-3">
                  {templates.map((template) => (
                    <div
                      key={template.id}
                      onClick={() => setSelectedTemplate(template.id)}
                      className={`p-4 rounded-lg border cursor-pointer transition-all ${selectedTemplate === template.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                        }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{template.name}</p>
                          <Badge variant="secondary" className="mt-1 text-xs">
                            {template.category}
                          </Badge>
                        </div>
                        {selectedTemplate === template.id && (
                          <CheckCircle2 className="size-5 text-primary" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <Button
                  className="w-full"
                  disabled={!selectedTemplate}
                  onClick={() => setStep(2)}
                >
                  Continue
                </Button>
              </>
            )}
          </CardContent>
        </Card>
      )}

      {/* Step 2: Patient Info */}
      {step === 2 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="size-5" />
              Patient Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="patientName">Patient Name *</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input
                  id="patientName"
                  placeholder="Enter patient's name"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="procedureDate">Procedure Date *</Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input
                  id="procedureDate"
                  type="date"
                  value={procedureDate}
                  onChange={(e) => setProcedureDate(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="patientPhone">
                Phone Number (optional - for WhatsApp)
              </Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input
                  id="patientPhone"
                  placeholder="+1 (555) 123-4567"
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="p-4 rounded-lg bg-muted/50">
              <p className="text-sm text-muted-foreground">
                Selected template:{" "}
                <span className="font-medium text-foreground">
                  {selectedTemplateName}
                </span>
              </p>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(1)}>
                Back
              </Button>
              <Button
                className="flex-1"
                disabled={!patientName || !procedureDate || isCreating}
                onClick={handleGenerate}
              >
                {isCreating ? (
                  <>
                    <Loader2 className="size-4 mr-2 animate-spin" />
                    Creating Link...
                  </>
                ) : (
                  <>
                    <Send className="size-4 mr-2" />
                    Generate Link
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 3: Share Link */}
      {step === 3 && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-center mb-4">
              <div className="size-16 rounded-full bg-accent/20 flex items-center justify-center">
                <CheckCircle2 className="size-8 text-accent" />
              </div>
            </div>
            <CardTitle className="text-center">Link Created!</CardTitle>
            <p className="text-center text-muted-foreground text-sm mt-1">
              Share this link with your patient
            </p>
            {creditsRemaining !== null && (
              <p className="text-center text-xs text-muted-foreground mt-2">
                Credits remaining: {creditsRemaining}
              </p>
            )}
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Link Display */}
            <div className="flex items-center gap-2 p-3 rounded-lg bg-muted">
              <Link2 className="size-4 text-muted-foreground flex-shrink-0" />
              <code className="text-sm flex-1 truncate">{generatedLink}</code>
              <Button size="sm" variant="ghost" onClick={copyLink}>
                {copied ? (
                  <CheckCircle2 className="size-4 text-accent" />
                ) : (
                  <Copy className="size-4" />
                )}
              </Button>
            </div>

            {/* Share Options */}
            <div className="space-y-3">
              <p className="text-sm font-medium">Share via:</p>
              <div className="grid gap-3 sm:grid-cols-2">
                <Button
                  variant="outline"
                  className="justify-start"
                  onClick={openWhatsApp}
                  disabled={!patientPhone}
                >
                  <MessageCircle className="size-4 mr-2 text-green-600" />
                  WhatsApp
                </Button>
                <Button
                  variant="outline"
                  className="justify-start"
                  onClick={() => {
                    const subject = "Your Post-Care Instructions";
                    const body = `Hi ${patientName || "there"},\n\nHere are your personalized post-care instructions:\n${generatedLink}\n\nPlease review them carefully and reach out if you have any questions.`;
                    window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
                  }}
                >
                  <Mail className="size-4 mr-2 text-blue-600" />
                  Email
                </Button>
              </div>
            </div>

            {/* Preview */}
            <div className="pt-4 border-t border-border">
              <Button variant="outline" className="w-full" asChild>
                <a href={generatedLink} target="_blank" rel="noopener noreferrer">
                  Preview Patient View
                </a>
              </Button>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Button variant="outline" asChild>
                <Link href="/clinic">Done</Link>
              </Button>
              <Button
                className="flex-1"
                onClick={() => {
                  setStep(1);
                  setPatientName("");
                  setPatientPhone("");
                  setSelectedTemplate("");
                  setGeneratedLink("");
                  setProcedureDate(new Date().toISOString().split("T")[0]);
                }}
              >
                Create Another Link
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

export default function NewLinkPage() {
  return (
    <Suspense fallback={
      <div className="p-4 lg:p-6 flex items-center justify-center min-h-[400px]">
        <Loader2 className="size-8 animate-spin text-primary" />
      </div>
    }>
      <NewLinkPageContent />
    </Suspense>
  );
}
