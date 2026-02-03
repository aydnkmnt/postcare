"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    ArrowLeft,
    Send,
    Clock,
    CheckCircle2,
    XCircle,
    AlertTriangle,
    Loader2,
    Edit,
    Trash2,
    FileText,
    Pill,
    Apple,
    CalendarCheck,
    HelpCircle,
    Phone,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

interface TimelineEntry {
    dayStart: number;
    dayEnd: number;
    title: string;
    description: string;
    instructions: string[];
    isHighlight?: boolean;
}

interface Medication {
    name: string;
    dosage: string;
    frequency: string;
    duration: string;
    notes?: string;
}

interface Warning {
    symptom: string;
    severity: "low" | "medium" | "high" | "emergency";
    action: string;
}

interface NutritionAdvice {
    category: string;
    recommendations: string[];
    avoid: string[];
}

interface Checkup {
    day: number;
    type: string;
    description: string;
    mandatory: boolean;
}

interface FAQ {
    question: string;
    answer: string;
}

interface TemplateContent {
    overview: string;
    timeline: TimelineEntry[];
    dos: string[];
    donts: string[];
    medications?: Medication[];
    warnings?: Warning[];
    nutrition?: NutritionAdvice[];
    checkups?: Checkup[];
    faqs?: FAQ[];
    emergencyContact?: string;
}

interface Template {
    id: string;
    slug: string;
    name: string;
    category: string;
    duration_days: number;
    content: TemplateContent;
    is_active: boolean;
}

interface PageProps {
    params: Promise<{ id: string }>;
}

export default function TemplatePreviewPage({ params }: PageProps) {
    const router = useRouter();
    const [template, setTemplate] = useState<Template | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isDeleting, setIsDeleting] = useState(false);
    const [templateId, setTemplateId] = useState<string>("");

    useEffect(() => {
        async function init() {
            const { id } = await params;
            setTemplateId(id);

            try {
                const response = await fetch(`/api/templates/${id}`);
                if (response.ok) {
                    const data = await response.json();
                    setTemplate(data.template);
                }
            } catch (error) {
                console.error("Failed to fetch template:", error);
            } finally {
                setIsLoading(false);
            }
        }

        init();
    }, [params]);

    const handleDelete = async () => {
        setIsDeleting(true);
        try {
            const response = await fetch(`/api/templates/${templateId}`, {
                method: "DELETE",
            });
            if (response.ok) {
                router.push("/clinic/templates");
            }
        } catch (error) {
            console.error("Failed to delete template:", error);
        } finally {
            setIsDeleting(false);
        }
    };

    const getSeverityColor = (severity: Warning["severity"]) => {
        switch (severity) {
            case "low": return "text-green-600 bg-green-50 border-green-200";
            case "medium": return "text-yellow-600 bg-yellow-50 border-yellow-200";
            case "high": return "text-orange-600 bg-orange-50 border-orange-200";
            case "emergency": return "text-red-600 bg-red-50 border-red-200";
            default: return "text-gray-600 bg-gray-50 border-gray-200";
        }
    };

    if (isLoading) {
        return (
            <div className="p-4 lg:p-6 flex items-center justify-center min-h-[400px]">
                <Loader2 className="size-8 animate-spin text-primary" />
            </div>
        );
    }

    if (!template) {
        return (
            <div className="p-4 lg:p-6">
                <div className="text-center py-12">
                    <FileText className="size-12 mx-auto text-muted-foreground mb-4" />
                    <h2 className="text-xl font-semibold mb-2">Template not found</h2>
                    <p className="text-muted-foreground mb-4">
                        This template may have been deleted or doesn't exist.
                    </p>
                    <Button asChild>
                        <Link href="/clinic/templates">Back to Templates</Link>
                    </Button>
                </div>
            </div>
        );
    }

    const content = template.content;

    return (
        <div className="p-4 lg:p-6 space-y-6 max-w-4xl mx-auto">
            {/* Header */}
            <div className="flex items-center justify-between">
                <Button variant="ghost" asChild>
                    <Link href="/clinic/templates">
                        <ArrowLeft className="size-4 mr-2" />
                        Back to Templates
                    </Link>
                </Button>
                <div className="flex items-center gap-2">
                    <Button variant="outline" asChild>
                        <Link href={`/clinic/templates/${templateId}/edit`}>
                            <Edit className="size-4 mr-2" />
                            Edit
                        </Link>
                    </Button>
                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button variant="outline" className="text-destructive">
                                <Trash2 className="size-4 mr-2" />
                                Delete
                            </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Delete Template?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    This will deactivate the template. It won't be available for
                                    new links, but existing links will continue to work.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                    onClick={handleDelete}
                                    className="bg-destructive text-destructive-foreground"
                                    disabled={isDeleting}
                                >
                                    {isDeleting ? "Deleting..." : "Delete"}
                                </AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </div>
            </div>

            {/* Template Info */}
            <div>
                <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-2xl font-semibold text-foreground">
                        {template.name}
                    </h1>
                    <Badge variant="secondary">{template.category}</Badge>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="size-4" />
                    {template.duration_days} day recovery guide
                </div>
            </div>

            {/* Use Template Button */}
            <Button
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                size="lg"
                asChild
            >
                <Link href={`/clinic/new?template=${templateId}`}>
                    <Send className="size-4 mr-2" />
                    Use This Template
                </Link>
            </Button>

            {/* Overview */}
            {content.overview && (
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Overview</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">{content.overview}</p>
                    </CardContent>
                </Card>
            )}

            {/* Timeline */}
            {(content.timeline?.length ?? 0) > 0 && (
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Recovery Timeline</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {content.timeline?.map((entry, index) => (
                            <div
                                key={index}
                                className={`p-4 rounded-lg border ${entry.isHighlight
                                    ? "border-primary/50 bg-primary/5"
                                    : "border-border"
                                    }`}
                            >
                                <div className="flex items-center gap-2 mb-2">
                                    <Badge variant={entry.isHighlight ? "default" : "outline"}>
                                        {entry.dayStart === entry.dayEnd
                                            ? `Day ${entry.dayStart}`
                                            : `Days ${entry.dayStart}-${entry.dayEnd}`}
                                    </Badge>
                                    <h4 className="font-medium">{entry.title}</h4>
                                </div>
                                <p className="text-sm text-muted-foreground mb-3">
                                    {entry.description}
                                </p>
                                <ul className="space-y-2">
                                    {entry.instructions?.map((instruction, i) => (
                                        <li key={i} className="flex items-start gap-2 text-sm">
                                            <CheckCircle2 className="size-4 text-accent mt-0.5 flex-shrink-0" />
                                            <span>{instruction}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            )}

            {/* Do's and Don'ts */}
            <div className="grid gap-4 md:grid-cols-2">
                {(content.dos?.length ?? 0) > 0 && (
                    <Card className="border-accent/30">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-lg flex items-center gap-2 text-accent">
                                <CheckCircle2 className="size-5" />
                                Do's
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-2">
                                {content.dos?.map((item, i) => (
                                    <li key={i} className="flex items-start gap-2 text-sm">
                                        <CheckCircle2 className="size-4 text-accent mt-0.5 flex-shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                )}

                {(content.donts?.length ?? 0) > 0 && (
                    <Card className="border-destructive/30">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-lg flex items-center gap-2 text-destructive">
                                <XCircle className="size-5" />
                                Don'ts
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-2">
                                {content.donts?.map((item, i) => (
                                    <li key={i} className="flex items-start gap-2 text-sm">
                                        <XCircle className="size-4 text-destructive mt-0.5 flex-shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                )}
            </div>

            {/* Medications */}
            {(content.medications?.length ?? 0) > 0 && (
                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-lg flex items-center gap-2">
                            <Pill className="size-5 text-blue-600" />
                            Medications
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {content.medications?.map((med, i) => (
                            <div key={i} className="p-3 rounded-lg border">
                                <h4 className="font-semibold">{med.name}</h4>
                                <div className="grid grid-cols-2 gap-2 text-sm mt-2">
                                    <div><span className="text-muted-foreground">Dosage:</span> {med.dosage}</div>
                                    <div><span className="text-muted-foreground">Frequency:</span> {med.frequency}</div>
                                    <div><span className="text-muted-foreground">Duration:</span> {med.duration}</div>
                                </div>
                                {med.notes && <p className="text-sm text-muted-foreground mt-2 bg-muted p-2 rounded">📝 {med.notes}</p>}
                            </div>
                        ))}
                    </CardContent>
                </Card>
            )}

            {/* Warnings */}
            {(content.warnings?.length ?? 0) > 0 && (
                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-lg flex items-center gap-2">
                            <AlertTriangle className="size-5 text-orange-500" />
                            Warning Signs
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {content.warnings?.map((warning, i) => (
                            <div key={i} className={`p-3 rounded-lg border ${getSeverityColor(warning.severity)}`}>
                                <div className="flex items-start gap-3">
                                    <AlertTriangle className="size-5 mt-0.5 flex-shrink-0" />
                                    <div>
                                        <p className="font-medium">{warning.symptom}</p>
                                        <p className="text-sm opacity-80">{warning.action}</p>
                                        <Badge variant="outline" className="mt-2 text-xs">
                                            {warning.severity.toUpperCase()}
                                        </Badge>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            )}

            {/* Nutrition */}
            {(content.nutrition?.length ?? 0) > 0 && (
                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-lg flex items-center gap-2">
                            <Apple className="size-5 text-green-600" />
                            Nutrition Advice
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Accordion type="single" collapsible className="w-full">
                            {content.nutrition?.map((item, i) => (
                                <AccordionItem key={i} value={`nutrition-${i}`}>
                                    <AccordionTrigger>{item.category}</AccordionTrigger>
                                    <AccordionContent>
                                        <div className="grid gap-4 md:grid-cols-2">
                                            <div>
                                                <p className="text-sm font-medium text-green-700 mb-2">✅ Recommended:</p>
                                                <ul className="space-y-1">
                                                    {item.recommendations.map((rec, j) => (
                                                        <li key={j} className="text-sm">• {rec}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-red-700 mb-2">❌ Avoid:</p>
                                                <ul className="space-y-1">
                                                    {item.avoid.map((av, j) => (
                                                        <li key={j} className="text-sm">• {av}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </CardContent>
                </Card>
            )}

            {/* Checkups */}
            {(content.checkups?.length ?? 0) > 0 && (
                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-lg flex items-center gap-2">
                            <CalendarCheck className="size-5 text-blue-600" />
                            Checkup Schedule
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {content.checkups?.map((checkup, i) => (
                            <div key={i} className="flex items-center gap-3 p-3 rounded-lg border">
                                <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">
                                    {checkup.day}
                                </div>
                                <div className="flex-1">
                                    <p className="font-medium">{checkup.type}</p>
                                    <p className="text-sm text-muted-foreground">{checkup.description}</p>
                                </div>
                                {checkup.mandatory && (
                                    <Badge variant="secondary" className="bg-orange-100 text-orange-700">Required</Badge>
                                )}
                            </div>
                        ))}
                    </CardContent>
                </Card>
            )}

            {/* FAQs */}
            {(content.faqs?.length ?? 0) > 0 && (
                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-lg flex items-center gap-2">
                            <HelpCircle className="size-5 text-blue-600" />
                            FAQs
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Accordion type="single" collapsible className="w-full">
                            {content.faqs?.map((faq, i) => (
                                <AccordionItem key={i} value={`faq-${i}`}>
                                    <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                                    <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </CardContent>
                </Card>
            )}

            {/* Emergency Contact */}
            {content.emergencyContact && (
                <Card className="border-red-200 bg-red-50">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <Phone className="size-6 text-red-600" />
                            <div>
                                <p className="font-semibold text-red-700">Emergency Situations</p>
                                <p className="text-sm">{content.emergencyContact}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
