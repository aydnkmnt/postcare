"use client";

import { useState } from "react";
import {
    Heart,
    Calendar,
    CheckCircle2,
    XCircle,
    AlertTriangle,
    AlertCircle,
    Phone,
    ChevronDown,
    Pill,
    Apple,
    CalendarCheck,
    HelpCircle,
    Clock,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    Link,
    Template,
    TemplateContent,
    TimelinePhase,
    Warning,
} from "@/lib/database.types";

interface Props {
    link: Link;
    template: Template;
    daysSinceProcedure: number;
    clinicName: string;
}

export default function PatientCareContent({
    link,
    template,
    daysSinceProcedure,
    clinicName,
}: Props) {
    const [activeTab, setActiveTab] = useState("timeline");
    const content = template.content as unknown as TemplateContent;

    // Find today's timeline phase
    const todayPhase = content.timeline.find(
        (phase: TimelinePhase) =>
            daysSinceProcedure >= phase.dayStart && daysSinceProcedure <= phase.dayEnd
    );

    // Get severity color and icon
    const getSeverityStyles = (severity: Warning["severity"]) => {
        switch (severity) {
            case "low":
                return {
                    bg: "bg-green-50",
                    border: "border-green-200",
                    text: "text-green-700",
                    icon: CheckCircle2,
                };
            case "medium":
                return {
                    bg: "bg-yellow-50",
                    border: "border-yellow-200",
                    text: "text-yellow-700",
                    icon: AlertCircle,
                };
            case "high":
                return {
                    bg: "bg-orange-50",
                    border: "border-orange-200",
                    text: "text-orange-700",
                    icon: AlertTriangle,
                };
            case "emergency":
                return {
                    bg: "bg-red-50",
                    border: "border-red-200",
                    text: "text-red-700",
                    icon: AlertTriangle,
                };
            default:
                return {
                    bg: "bg-gray-50",
                    border: "border-gray-200",
                    text: "text-gray-700",
                    icon: AlertCircle,
                };
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
            {/* Header */}
            <header className="bg-white border-b border-gray-100 sticky top-0 z-10">
                <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB]">
                            <Heart className="h-4 w-4 text-white" />
                        </div>
                        <span className="text-lg font-bold text-gray-900">Postcare</span>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                        <Calendar className="h-3 w-3 mr-1" />
                        {daysSinceProcedure < 1 ? "Upcoming" : `Day ${daysSinceProcedure}`}
                    </Badge>
                </div>
            </header>

            <main className="max-w-3xl mx-auto px-4 py-6 space-y-6">
                {/* Hero Section */}
                <div className="text-center space-y-2">
                    <h1 className="text-2xl font-bold text-gray-900">
                        Hello, {link.patient_name}! 👋
                    </h1>
                    <p className="text-gray-600">{template.name}</p>
                    <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                        <Clock className="h-4 w-4" />
                        <span>
                            {daysSinceProcedure < 1
                                ? "Upcoming procedure"
                                : `Day ${daysSinceProcedure} of ${template.duration_days}`}
                        </span>
                    </div>
                </div>

                {/* Overview */}
                {content.overview && (
                    <Card className="bg-white">
                        <CardContent className="p-4">
                            <p className="text-gray-700 leading-relaxed">{content.overview}</p>
                        </CardContent>
                    </Card>
                )}

                {/* Today's Instructions - Highlighted */}
                {todayPhase && (
                    <Card className="border-2 border-[#2563EB] bg-blue-50/50">
                        <CardHeader className="pb-2">
                            <div className="flex items-center gap-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2563EB]">
                                    <Calendar className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                    <CardTitle className="text-lg text-[#2563EB]">
                                        Today&apos;s Instructions
                                    </CardTitle>
                                    <p className="text-sm text-gray-600">{todayPhase.title}</p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-gray-700 mb-4">{todayPhase.description}</p>
                            <ul className="space-y-2">
                                {todayPhase.instructions.map(
                                    (instruction: string, idx: number) => (
                                        <li key={idx} className="flex items-start gap-2">
                                            <CheckCircle2 className="h-5 w-5 text-[#10B981] flex-shrink-0 mt-0.5" />
                                            <span className="text-gray-700">{instruction}</span>
                                        </li>
                                    )
                                )}
                            </ul>
                        </CardContent>
                    </Card>
                )}

                {/* Content Tabs */}
                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                    <TabsList className="grid w-full grid-cols-4 h-auto">
                        <TabsTrigger value="timeline" className="text-xs py-2">
                            Timeline
                        </TabsTrigger>
                        <TabsTrigger value="dosdonts" className="text-xs py-2">
                            Do&apos;s/Don&apos;ts
                        </TabsTrigger>
                        <TabsTrigger value="meds" className="text-xs py-2">
                            Meds
                        </TabsTrigger>
                        <TabsTrigger value="warnings" className="text-xs py-2">
                            Warnings
                        </TabsTrigger>
                    </TabsList>

                    {/* Timeline Tab */}
                    <TabsContent value="timeline" className="mt-4 space-y-4">
                        <Accordion type="single" collapsible className="w-full">
                            {content.timeline.map((phase: TimelinePhase, idx: number) => {
                                const isCurrent =
                                    daysSinceProcedure >= phase.dayStart &&
                                    daysSinceProcedure <= phase.dayEnd;
                                const isPast = daysSinceProcedure > phase.dayEnd;

                                return (
                                    <AccordionItem key={idx} value={`phase-${idx}`}>
                                        <AccordionTrigger
                                            className={`hover:no-underline ${isCurrent ? "text-[#2563EB]" : ""}`}
                                        >
                                            <div className="flex items-center gap-3 text-left">
                                                <div
                                                    className={`flex h-8 w-8 items-center justify-center rounded-full ${isPast
                                                            ? "bg-green-100 text-green-600"
                                                            : isCurrent
                                                                ? "bg-[#2563EB] text-white"
                                                                : "bg-gray-100 text-gray-500"
                                                        }`}
                                                >
                                                    {isPast ? (
                                                        <CheckCircle2 className="h-4 w-4" />
                                                    ) : (
                                                        <span className="text-xs font-medium">
                                                            {phase.dayStart === phase.dayEnd
                                                                ? phase.dayStart
                                                                : `${phase.dayStart}-${phase.dayEnd}`}
                                                        </span>
                                                    )}
                                                </div>
                                                <div>
                                                    <p className="font-medium">{phase.title}</p>
                                                    {isCurrent && (
                                                        <Badge
                                                            variant="secondary"
                                                            className="text-xs mt-1 bg-blue-100 text-[#2563EB]"
                                                        >
                                                            You are here
                                                        </Badge>
                                                    )}
                                                </div>
                                            </div>
                                        </AccordionTrigger>
                                        <AccordionContent className="pl-11">
                                            <p className="text-gray-600 mb-3">{phase.description}</p>
                                            <ul className="space-y-2">
                                                {phase.instructions.map(
                                                    (instruction: string, i: number) => (
                                                        <li key={i} className="flex items-start gap-2">
                                                            <ChevronDown className="h-4 w-4 text-gray-400 rotate-[-90deg] mt-0.5" />
                                                            <span className="text-gray-700">
                                                                {instruction}
                                                            </span>
                                                        </li>
                                                    )
                                                )}
                                            </ul>
                                        </AccordionContent>
                                    </AccordionItem>
                                );
                            })}
                        </Accordion>
                    </TabsContent>

                    {/* Do's and Don'ts Tab */}
                    <TabsContent value="dosdonts" className="mt-4">
                        <div className="grid gap-4 md:grid-cols-2">
                            {/* Do's */}
                            <Card className="border-green-200 bg-green-50/50">
                                <CardHeader className="pb-2">
                                    <CardTitle className="text-lg flex items-center gap-2 text-green-700">
                                        <CheckCircle2 className="h-5 w-5" />
                                        Do&apos;s
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <ul className="space-y-3">
                                        {content.dos.map((item: string, idx: number) => (
                                            <li key={idx} className="flex items-start gap-2">
                                                <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                                                <span className="text-gray-700">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                            </Card>

                            {/* Don'ts */}
                            <Card className="border-red-200 bg-red-50/50">
                                <CardHeader className="pb-2">
                                    <CardTitle className="text-lg flex items-center gap-2 text-red-700">
                                        <XCircle className="h-5 w-5" />
                                        Don&apos;ts
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <ul className="space-y-3">
                                        {content.donts.map((item: string, idx: number) => (
                                            <li key={idx} className="flex items-start gap-2">
                                                <XCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                                                <span className="text-gray-700">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>

                    {/* Medications Tab */}
                    <TabsContent value="meds" className="mt-4 space-y-4">
                        <Card>
                            <CardHeader className="pb-2">
                                <CardTitle className="text-lg flex items-center gap-2">
                                    <Pill className="h-5 w-5 text-[#2563EB]" />
                                    Medications
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {content.medications.map((med, idx) => (
                                        <div
                                            key={idx}
                                            className="border border-gray-200 rounded-lg p-4 space-y-2"
                                        >
                                            <h4 className="font-semibold text-gray-900">{med.name}</h4>
                                            <div className="grid grid-cols-2 gap-2 text-sm">
                                                <div>
                                                    <span className="text-gray-500">Dosage:</span>{" "}
                                                    <span className="text-gray-700">{med.dosage}</span>
                                                </div>
                                                <div>
                                                    <span className="text-gray-500">Frequency:</span>{" "}
                                                    <span className="text-gray-700">{med.frequency}</span>
                                                </div>
                                                <div>
                                                    <span className="text-gray-500">Duration:</span>{" "}
                                                    <span className="text-gray-700">{med.duration}</span>
                                                </div>
                                            </div>
                                            {med.notes && (
                                                <p className="text-sm text-gray-500 bg-gray-50 p-2 rounded">
                                                    📝 {med.notes}
                                                </p>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Nutrition */}
                        {content.nutrition && content.nutrition.length > 0 && (
                            <Card>
                                <CardHeader className="pb-2">
                                    <CardTitle className="text-lg flex items-center gap-2">
                                        <Apple className="h-5 w-5 text-green-600" />
                                        Nutrition Advice
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <Accordion type="single" collapsible className="w-full">
                                        {content.nutrition.map((item, idx) => (
                                            <AccordionItem key={idx} value={`nutrition-${idx}`}>
                                                <AccordionTrigger className="text-left">
                                                    {item.category}
                                                </AccordionTrigger>
                                                <AccordionContent>
                                                    <div className="space-y-3">
                                                        <div>
                                                            <p className="text-sm font-medium text-green-700 mb-1">
                                                                ✅ Recommended:
                                                            </p>
                                                            <ul className="text-sm text-gray-600 space-y-1">
                                                                {item.recommendations.map((rec, i) => (
                                                                    <li key={i}>• {rec}</li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                        <div>
                                                            <p className="text-sm font-medium text-red-700 mb-1">
                                                                ❌ Avoid:
                                                            </p>
                                                            <ul className="text-sm text-gray-600 space-y-1">
                                                                {item.avoid.map((av, i) => (
                                                                    <li key={i}>• {av}</li>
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
                    </TabsContent>

                    {/* Warnings Tab */}
                    <TabsContent value="warnings" className="mt-4 space-y-4">
                        <Card>
                            <CardHeader className="pb-2">
                                <CardTitle className="text-lg flex items-center gap-2">
                                    <AlertTriangle className="h-5 w-5 text-orange-500" />
                                    Warning Signs to Watch
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                {content.warnings.map((warning: Warning, idx: number) => {
                                    const styles = getSeverityStyles(warning.severity);
                                    const Icon = styles.icon;

                                    return (
                                        <div
                                            key={idx}
                                            className={`${styles.bg} ${styles.border} border rounded-lg p-4`}
                                        >
                                            <div className="flex items-start gap-3">
                                                <Icon
                                                    className={`h-5 w-5 ${styles.text} flex-shrink-0 mt-0.5`}
                                                />
                                                <div className="space-y-1">
                                                    <p className={`font-medium ${styles.text}`}>
                                                        {warning.symptom}
                                                    </p>
                                                    <p className="text-sm text-gray-600">
                                                        {warning.action}
                                                    </p>
                                                    <Badge
                                                        variant="outline"
                                                        className={`text-xs ${styles.text} ${styles.border}`}
                                                    >
                                                        {warning.severity.toUpperCase()}
                                                    </Badge>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </CardContent>
                        </Card>

                        {/* Emergency Contact */}
                        {content.emergencyContact && (
                            <Card className="border-red-200 bg-red-50">
                                <CardContent className="p-4">
                                    <div className="flex items-center gap-3">
                                        <Phone className="h-6 w-6 text-red-600" />
                                        <div className="flex-1">
                                            <p className="font-semibold text-red-700">
                                                Emergency Situations
                                            </p>
                                            <p className="text-sm text-gray-700">
                                                {content.emergencyContact}
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        )}
                    </TabsContent>
                </Tabs>

                {/* Checkups Section */}
                {content.checkups && content.checkups.length > 0 && (
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-lg flex items-center gap-2">
                                <CalendarCheck className="h-5 w-5 text-[#2563EB]" />
                                Checkup Schedule
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {content.checkups.map((checkup, idx) => {
                                    const isPast = daysSinceProcedure > checkup.day;
                                    const isToday = daysSinceProcedure === checkup.day;

                                    return (
                                        <div
                                            key={idx}
                                            className={`flex items-center gap-3 p-3 rounded-lg ${isToday
                                                    ? "bg-blue-50 border border-blue-200"
                                                    : isPast
                                                        ? "bg-gray-50"
                                                        : "bg-white border border-gray-200"
                                                }`}
                                        >
                                            <div
                                                className={`flex h-10 w-10 items-center justify-center rounded-full ${isPast
                                                        ? "bg-green-100"
                                                        : isToday
                                                            ? "bg-[#2563EB]"
                                                            : "bg-gray-100"
                                                    }`}
                                            >
                                                {isPast ? (
                                                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                                                ) : (
                                                    <span
                                                        className={`text-sm font-bold ${isToday ? "text-white" : "text-gray-600"}`}
                                                    >
                                                        {checkup.day}
                                                    </span>
                                                )}
                                            </div>
                                            <div className="flex-1">
                                                <p
                                                    className={`font-medium ${isPast ? "text-gray-500" : "text-gray-900"}`}
                                                >
                                                    {checkup.type}
                                                </p>
                                                <p className="text-sm text-gray-500">
                                                    {checkup.description}
                                                </p>
                                            </div>
                                            {checkup.mandatory && (
                                                <Badge
                                                    variant="secondary"
                                                    className="bg-orange-100 text-orange-700"
                                                >
                                                    Required
                                                </Badge>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </CardContent>
                    </Card>
                )}

                {/* FAQs Section */}
                {content.faqs && content.faqs.length > 0 && (
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-lg flex items-center gap-2">
                                <HelpCircle className="h-5 w-5 text-[#2563EB]" />
                                Frequently Asked Questions
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Accordion type="single" collapsible className="w-full">
                                {content.faqs.map((faq, idx) => (
                                    <AccordionItem key={idx} value={`faq-${idx}`}>
                                        <AccordionTrigger className="text-left">
                                            {faq.question}
                                        </AccordionTrigger>
                                        <AccordionContent className="text-gray-600">
                                            {faq.answer}
                                        </AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>
                        </CardContent>
                    </Card>
                )}

                {/* Footer Disclaimer */}
                <div className="border-t border-gray-200 pt-6 pb-8 space-y-3 text-center text-xs text-gray-400">
                    <div className="flex items-start justify-center gap-2">
                        <AlertTriangle className="h-4 w-4 text-gray-400 shrink-0 mt-0.5" />
                        <div className="text-left">
                            <p className="font-medium text-gray-500">Disclaimer</p>
                            <p className="mt-1">
                                This information is provided by <span className="text-gray-500">{clinicName}</span> for general guidance only.
                                It is not medical advice. Contact your clinic with questions or concerns.
                            </p>
                        </div>
                    </div>
                    <p>
                        Postcare.link is a communication platform. We do not provide medical services.
                    </p>
                    <div className="flex items-center justify-center gap-3">
                        <a href="/privacy" className="text-[#2563EB] hover:underline">
                            Privacy Policy
                        </a>
                        <span className="text-gray-300">|</span>
                        <a href="/terms" className="text-[#2563EB] hover:underline">
                            Terms of Service
                        </a>
                    </div>
                    <p className="mt-2">
                        Powered by{" "}
                        <a href="/" className="text-[#2563EB] hover:underline">
                            Postcare
                        </a>
                    </p>
                </div>
            </main>

            {/* Floating Emergency Button */}
            <div className="fixed bottom-4 right-4 md:bottom-8 md:right-8">
                <Button
                    size="lg"
                    className="rounded-full h-14 w-14 bg-red-600 hover:bg-red-700 shadow-lg"
                    onClick={() => window.open("tel:911", "_self")}
                >
                    <Phone className="h-6 w-6" />
                </Button>
            </div>
        </div>
    );
}
