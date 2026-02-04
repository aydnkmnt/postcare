"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    ArrowLeft,
    Plus,
    Trash2,
    Save,
    Loader2,
    AlertCircle,
    Pill,
    AlertTriangle,
    Apple,
    CalendarCheck,
    HelpCircle,
    Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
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

interface PageProps {
    params: Promise<{ id: string }>;
}

const categories = ["Injectable", "Skin Treatment", "Surgery", "Laser", "Wellness", "Other"];

export default function EditClinicTemplatePage({ params }: PageProps) {
    const router = useRouter();
    const [templateId, setTemplateId] = useState("");
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");

    // Basic Info
    const [name, setName] = useState("");
    const [slug, setSlug] = useState("");
    const [category, setCategory] = useState("");
    const [durationDays, setDurationDays] = useState(7);
    const [overview, setOverview] = useState("");

    // Timeline
    const [timeline, setTimeline] = useState<TimelineEntry[]>([]);

    // Do's and Don'ts
    const [dos, setDos] = useState<string[]>([""]);
    const [donts, setDonts] = useState<string[]>([""]);

    // Other sections
    const [medications, setMedications] = useState<Medication[]>([]);
    const [warnings, setWarnings] = useState<Warning[]>([]);
    const [nutrition, setNutrition] = useState<NutritionAdvice[]>([]);
    const [checkups, setCheckups] = useState<Checkup[]>([]);
    const [faqs, setFaqs] = useState<FAQ[]>([]);
    const [emergencyContact, setEmergencyContact] = useState("");

    // Fetch template data
    useEffect(() => {
        async function fetchTemplate() {
            const { id } = await params;
            setTemplateId(id);

            try {
                const response = await fetch(`/api/templates/${id}`);
                if (response.ok) {
                    const data = await response.json();
                    const template = data.template;
                    const content = template.content || {};

                    setName(template.name || "");
                    setSlug(template.slug || "");
                    setCategory(template.category || "");
                    setDurationDays(template.duration_days || 7);
                    setOverview(content.overview || "");
                    setTimeline(content.timeline?.length ? content.timeline : [{ dayStart: 1, dayEnd: 1, title: "", description: "", instructions: [""] }]);
                    setDos(content.dos?.length ? content.dos : [""]);
                    setDonts(content.donts?.length ? content.donts : [""]);
                    setMedications(content.medications || []);
                    setWarnings(content.warnings || []);
                    setNutrition(content.nutrition || []);
                    setCheckups(content.checkups || []);
                    setFaqs(content.faqs || []);
                    setEmergencyContact(content.emergencyContact || "");
                } else {
                    setError("Template not found");
                }
            } catch {
                setError("Failed to load template");
            } finally {
                setIsLoading(false);
            }
        }

        fetchTemplate();
    }, [params]);

    // Timeline helpers
    const addTimelineEntry = () => {
        const lastPhase = timeline[timeline.length - 1];
        const nextDayStart = lastPhase ? Math.min(lastPhase.dayEnd + 1, durationDays) : 1;
        setTimeline([...timeline, {
            dayStart: nextDayStart,
            dayEnd: Math.min(nextDayStart + 1, durationDays),
            title: "",
            description: "",
            instructions: [""]
        }]);
    };

    const removeTimelineEntry = (i: number) => {
        if (timeline.length > 1) setTimeline(timeline.filter((_, idx) => idx !== i));
    };

    const updateTimeline = (i: number, field: keyof TimelineEntry, value: any) => {
        if (field === 'dayStart' || field === 'dayEnd') {
            value = Math.max(1, Math.min(parseInt(value) || 1, durationDays));
        }
        const updated = [...timeline];
        updated[i] = { ...updated[i], [field]: value };
        setTimeline(updated);
    };

    const addTimelineInstruction = (i: number) => {
        const updated = [...timeline];
        updated[i].instructions.push("");
        setTimeline(updated);
    };

    const updateTimelineInstruction = (ei: number, ii: number, value: string) => {
        const updated = [...timeline];
        updated[ei].instructions[ii] = value;
        setTimeline(updated);
    };

    const removeTimelineInstruction = (ei: number, ii: number) => {
        const updated = [...timeline];
        if (updated[ei].instructions.length > 1) {
            updated[ei].instructions = updated[ei].instructions.filter((_, i) => i !== ii);
            setTimeline(updated);
        }
    };

    // Array helpers
    const addItem = (arr: string[], setter: (v: string[]) => void) => setter([...arr, ""]);
    const updateItem = (arr: string[], setter: (v: string[]) => void, i: number, v: string) => {
        const updated = [...arr];
        updated[i] = v;
        setter(updated);
    };
    const removeItem = (arr: string[], setter: (v: string[]) => void, i: number) => {
        if (arr.length > 1) setter(arr.filter((_, idx) => idx !== i));
    };

    // Medication helpers
    const addMedication = () => setMedications([...medications, { name: "", dosage: "", frequency: "", duration: "" }]);
    const updateMedication = (i: number, field: keyof Medication, value: string) => {
        const updated = [...medications];
        updated[i] = { ...updated[i], [field]: value };
        setMedications(updated);
    };
    const removeMedication = (i: number) => setMedications(medications.filter((_, idx) => idx !== i));

    // Warning helpers
    const addWarning = () => setWarnings([...warnings, { symptom: "", severity: "low", action: "" }]);
    const updateWarning = (i: number, field: keyof Warning, value: any) => {
        const updated = [...warnings];
        updated[i] = { ...updated[i], [field]: value };
        setWarnings(updated);
    };
    const removeWarning = (i: number) => setWarnings(warnings.filter((_, idx) => idx !== i));

    // Nutrition helpers
    const addNutrition = () => setNutrition([...nutrition, { category: "", recommendations: [""], avoid: [""] }]);
    const updateNutritionCategory = (i: number, v: string) => {
        const updated = [...nutrition];
        updated[i].category = v;
        setNutrition(updated);
    };
    const addNutritionRec = (i: number) => {
        const updated = [...nutrition];
        updated[i].recommendations.push("");
        setNutrition(updated);
    };
    const updateNutritionRec = (ni: number, ri: number, v: string) => {
        const updated = [...nutrition];
        updated[ni].recommendations[ri] = v;
        setNutrition(updated);
    };
    const addNutritionAvoid = (i: number) => {
        const updated = [...nutrition];
        updated[i].avoid.push("");
        setNutrition(updated);
    };
    const updateNutritionAvoid = (ni: number, ai: number, v: string) => {
        const updated = [...nutrition];
        updated[ni].avoid[ai] = v;
        setNutrition(updated);
    };
    const removeNutrition = (i: number) => setNutrition(nutrition.filter((_, idx) => idx !== i));

    // Checkup helpers
    const addCheckup = () => setCheckups([...checkups, { day: 7, type: "", description: "", mandatory: false }]);
    const updateCheckup = (i: number, field: keyof Checkup, value: any) => {
        const updated = [...checkups];
        updated[i] = { ...updated[i], [field]: value };
        setCheckups(updated);
    };
    const removeCheckup = (i: number) => setCheckups(checkups.filter((_, idx) => idx !== i));

    // FAQ helpers
    const addFaq = () => setFaqs([...faqs, { question: "", answer: "" }]);
    const updateFaq = (i: number, field: keyof FAQ, value: string) => {
        const updated = [...faqs];
        updated[i] = { ...updated[i], [field]: value };
        setFaqs(updated);
    };
    const removeFaq = (i: number) => setFaqs(faqs.filter((_, idx) => idx !== i));

    const handleSubmit = async () => {
        setError("");
        if (!name.trim() || !slug.trim() || !category) {
            setError("Name, slug, and category are required");
            return;
        }

        setIsSubmitting(true);
        try {
            const content = {
                overview,
                timeline: timeline.map(t => ({ ...t, instructions: t.instructions.filter(i => i.trim()) })).filter(t => t.title.trim()),
                dos: dos.filter(d => d.trim()),
                donts: donts.filter(d => d.trim()),
                medications: medications.filter(m => m.name.trim()),
                warnings: warnings.filter(w => w.symptom.trim()),
                nutrition: nutrition.filter(n => n.category.trim()).map(n => ({
                    ...n,
                    recommendations: n.recommendations.filter(r => r.trim()),
                    avoid: n.avoid.filter(a => a.trim()),
                })),
                checkups: checkups.filter(c => c.type.trim()),
                faqs: faqs.filter(f => f.question.trim() && f.answer.trim()),
                emergencyContact,
            };

            const response = await fetch(`/api/templates/${templateId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, slug, category, duration_days: durationDays, content }),
            });

            const data = await response.json();
            if (!response.ok) {
                setError(data.error || "Failed to update template");
                setIsSubmitting(false);
                return;
            }

            // Use the returned template ID (may differ if clone was created)
            const redirectId = data.template?.id || templateId;
            router.push(`/clinic/templates/${redirectId}`);
        } catch {
            setError("Network error. Please try again.");
            setIsSubmitting(false);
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
        <div className="p-4 lg:p-6 space-y-6 max-w-4xl mx-auto">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" asChild>
                        <Link href={`/clinic/templates/${templateId}`}><ArrowLeft className="size-4 mr-2" />Back</Link>
                    </Button>
                    <div>
                        <h1 className="text-2xl font-semibold">Edit Template</h1>
                        <p className="text-muted-foreground text-sm">Update your aftercare instruction template</p>
                    </div>
                </div>
                <Button onClick={handleSubmit} disabled={isSubmitting}>
                    {isSubmitting ? <><Loader2 className="size-4 mr-2 animate-spin" />Saving...</> : <><Save className="size-4 mr-2" />Save Changes</>}
                </Button>
            </div>

            {error && <Alert variant="destructive"><AlertCircle className="size-4" /><AlertDescription>{error}</AlertDescription></Alert>}

            <Accordion type="multiple" defaultValue={["basic", "timeline", "dosdonts"]} className="space-y-4">
                {/* Basic Info */}
                <AccordionItem value="basic" className="border rounded-lg px-4">
                    <AccordionTrigger className="text-lg font-semibold">Basic Information</AccordionTrigger>
                    <AccordionContent className="space-y-4 pt-4">
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-2">
                                <Label>Template Name *</Label>
                                <Input placeholder="e.g., Botox Aftercare Guide" value={name} onChange={(e) => setName(e.target.value)} />
                            </div>
                            <div className="space-y-2">
                                <Label>Slug *</Label>
                                <Input placeholder="e.g., botox-aftercare" value={slug} onChange={(e) => setSlug(e.target.value)} />
                            </div>
                        </div>
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-2">
                                <Label>Category *</Label>
                                <Select value={category} onValueChange={setCategory}>
                                    <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
                                    <SelectContent>{categories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label>Recovery Duration (days)</Label>
                                <Input type="number" min={1} max={90} value={durationDays} onChange={(e) => setDurationDays(parseInt(e.target.value) || 7)} />
                                <p className="text-xs text-muted-foreground">How long the recovery timeline lasts</p>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label>Overview</Label>
                            <Textarea placeholder="Brief introduction to the aftercare guide..." value={overview} onChange={(e) => setOverview(e.target.value)} rows={3} />
                        </div>
                    </AccordionContent>
                </AccordionItem>

                {/* Timeline */}
                <AccordionItem value="timeline" className="border rounded-lg px-4">
                    <AccordionTrigger className="text-lg font-semibold">Recovery Timeline</AccordionTrigger>
                    <AccordionContent className="space-y-4 pt-4">
                        <p className="text-sm text-muted-foreground">
                            Define recovery phases. Day 1 = treatment day. Maximum day value is {durationDays} (based on your duration setting above).
                        </p>

                        {timeline.map((entry, i) => (
                            <div key={i} className="p-4 rounded-lg border space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="font-medium">Phase {i + 1}</span>
                                    {timeline.length > 1 && (
                                        <Button variant="ghost" size="sm" onClick={() => removeTimelineEntry(i)}>
                                            <Trash2 className="size-4 text-destructive" />
                                        </Button>
                                    )}
                                </div>

                                <div className="grid gap-3 sm:grid-cols-4">
                                    <div className="space-y-1">
                                        <Label className="text-xs text-muted-foreground">From Day</Label>
                                        <Input
                                            type="number"
                                            min={1}
                                            max={durationDays}
                                            value={entry.dayStart}
                                            onChange={(e) => updateTimeline(i, "dayStart", e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <Label className="text-xs text-muted-foreground">To Day</Label>
                                        <Input
                                            type="number"
                                            min={entry.dayStart || 1}
                                            max={durationDays}
                                            value={entry.dayEnd}
                                            onChange={(e) => updateTimeline(i, "dayEnd", e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-1 sm:col-span-2">
                                        <Label className="text-xs text-muted-foreground">Phase Title</Label>
                                        <Input
                                            placeholder="e.g., Days 1-3: Initial Recovery"
                                            value={entry.title}
                                            onChange={(e) => updateTimeline(i, "title", e.target.value)}
                                        />
                                    </div>
                                </div>

                                <Textarea
                                    placeholder="What to expect during this phase..."
                                    value={entry.description}
                                    onChange={(e) => updateTimeline(i, "description", e.target.value)}
                                    rows={2}
                                />

                                <div className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <Label className="text-sm">Instructions</Label>
                                        <Button variant="ghost" size="sm" onClick={() => addTimelineInstruction(i)}>
                                            <Plus className="size-3" />
                                        </Button>
                                    </div>
                                    {entry.instructions.map((instr, ii) => (
                                        <div key={ii} className="flex gap-2">
                                            <Input
                                                placeholder="e.g., Apply cold compress for 10 minutes every hour"
                                                value={instr}
                                                onChange={(e) => updateTimelineInstruction(i, ii, e.target.value)}
                                            />
                                            {entry.instructions.length > 1 && (
                                                <Button variant="ghost" size="icon" onClick={() => removeTimelineInstruction(i, ii)}>
                                                    <Trash2 className="size-4 text-muted-foreground" />
                                                </Button>
                                            )}
                                        </div>
                                    ))}
                                </div>

                                <label className="flex items-center gap-2 cursor-pointer text-sm">
                                    <input
                                        type="checkbox"
                                        checked={entry.isHighlight || false}
                                        onChange={(e) => updateTimeline(i, "isHighlight", e.target.checked)}
                                        className="rounded"
                                    />
                                    Highlight this phase
                                </label>
                            </div>
                        ))}

                        <Button variant="outline" onClick={addTimelineEntry}>
                            <Plus className="size-4 mr-2" />Add Phase
                        </Button>
                    </AccordionContent>
                </AccordionItem>

                {/* Do's and Don'ts */}
                <AccordionItem value="dosdonts" className="border rounded-lg px-4">
                    <AccordionTrigger className="text-lg font-semibold">Do's and Don'ts</AccordionTrigger>
                    <AccordionContent className="space-y-4 pt-4">
                        <div className="grid gap-4 md:grid-cols-2">
                            <div className="space-y-2">
                                <div className="flex items-center justify-between"><Label className="text-accent">Do's</Label><Button variant="ghost" size="sm" onClick={() => addItem(dos, setDos)}><Plus className="size-3" /></Button></div>
                                {dos.map((item, i) => (
                                    <div key={i} className="flex gap-2"><Input placeholder="e.g., Keep the area clean" value={item} onChange={(e) => updateItem(dos, setDos, i, e.target.value)} />{dos.length > 1 && <Button variant="ghost" size="icon" onClick={() => removeItem(dos, setDos, i)}><Trash2 className="size-4 text-muted-foreground" /></Button>}</div>
                                ))}
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center justify-between"><Label className="text-destructive">Don'ts</Label><Button variant="ghost" size="sm" onClick={() => addItem(donts, setDonts)}><Plus className="size-3" /></Button></div>
                                {donts.map((item, i) => (
                                    <div key={i} className="flex gap-2"><Input placeholder="e.g., Avoid direct sunlight" value={item} onChange={(e) => updateItem(donts, setDonts, i, e.target.value)} />{donts.length > 1 && <Button variant="ghost" size="icon" onClick={() => removeItem(donts, setDonts, i)}><Trash2 className="size-4 text-muted-foreground" /></Button>}</div>
                                ))}
                            </div>
                        </div>
                    </AccordionContent>
                </AccordionItem>

                {/* Medications */}
                <AccordionItem value="meds" className="border rounded-lg px-4">
                    <AccordionTrigger className="text-lg font-semibold"><Pill className="size-5 mr-2 text-blue-600" />Medications (Optional)</AccordionTrigger>
                    <AccordionContent className="space-y-4 pt-4">
                        {medications.map((med, i) => (
                            <div key={i} className="p-4 rounded-lg border space-y-3">
                                <div className="flex items-center justify-between"><span className="font-medium">Medication {i + 1}</span><Button variant="ghost" size="sm" onClick={() => removeMedication(i)}><Trash2 className="size-4 text-destructive" /></Button></div>
                                <div className="grid gap-3 sm:grid-cols-2">
                                    <Input placeholder="Name" value={med.name} onChange={(e) => updateMedication(i, "name", e.target.value)} />
                                    <Input placeholder="Dosage (e.g., 500mg)" value={med.dosage} onChange={(e) => updateMedication(i, "dosage", e.target.value)} />
                                    <Input placeholder="Frequency (e.g., Twice daily)" value={med.frequency} onChange={(e) => updateMedication(i, "frequency", e.target.value)} />
                                    <Input placeholder="Duration (e.g., 7 days)" value={med.duration} onChange={(e) => updateMedication(i, "duration", e.target.value)} />
                                </div>
                                <Input placeholder="Notes (optional)" value={med.notes || ""} onChange={(e) => updateMedication(i, "notes", e.target.value)} />
                            </div>
                        ))}
                        <Button variant="outline" onClick={addMedication}><Plus className="size-4 mr-2" />Add Medication</Button>
                    </AccordionContent>
                </AccordionItem>

                {/* Warnings */}
                <AccordionItem value="warnings" className="border rounded-lg px-4">
                    <AccordionTrigger className="text-lg font-semibold"><AlertTriangle className="size-5 mr-2 text-orange-500" />Warning Signs (Optional)</AccordionTrigger>
                    <AccordionContent className="space-y-4 pt-4">
                        {warnings.map((w, i) => (
                            <div key={i} className="p-4 rounded-lg border space-y-3">
                                <div className="flex items-center justify-between"><span className="font-medium">Warning {i + 1}</span><Button variant="ghost" size="sm" onClick={() => removeWarning(i)}><Trash2 className="size-4 text-destructive" /></Button></div>
                                <div className="grid gap-3 sm:grid-cols-3">
                                    <Input className="sm:col-span-2" placeholder="Symptom (e.g., Severe swelling)" value={w.symptom} onChange={(e) => updateWarning(i, "symptom", e.target.value)} />
                                    <Select value={w.severity} onValueChange={(v) => updateWarning(i, "severity", v)}>
                                        <SelectTrigger><SelectValue /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="low">Low</SelectItem>
                                            <SelectItem value="medium">Medium</SelectItem>
                                            <SelectItem value="high">High</SelectItem>
                                            <SelectItem value="emergency">Emergency</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <Input placeholder="Action (e.g., Call your clinic immediately)" value={w.action} onChange={(e) => updateWarning(i, "action", e.target.value)} />
                            </div>
                        ))}
                        <Button variant="outline" onClick={addWarning}><Plus className="size-4 mr-2" />Add Warning</Button>
                    </AccordionContent>
                </AccordionItem>

                {/* Nutrition */}
                <AccordionItem value="nutrition" className="border rounded-lg px-4">
                    <AccordionTrigger className="text-lg font-semibold"><Apple className="size-5 mr-2 text-green-600" />Nutrition Advice (Optional)</AccordionTrigger>
                    <AccordionContent className="space-y-4 pt-4">
                        {nutrition.map((n, i) => (
                            <div key={i} className="p-4 rounded-lg border space-y-3">
                                <div className="flex items-center justify-between"><Input placeholder="Category (e.g., First Week)" value={n.category} onChange={(e) => updateNutritionCategory(i, e.target.value)} className="max-w-xs" /><Button variant="ghost" size="sm" onClick={() => removeNutrition(i)}><Trash2 className="size-4 text-destructive" /></Button></div>
                                <div className="grid gap-4 md:grid-cols-2">
                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between"><Label className="text-sm text-green-700">Recommended</Label><Button variant="ghost" size="sm" onClick={() => addNutritionRec(i)}><Plus className="size-3" /></Button></div>
                                        {n.recommendations.map((r, ri) => <Input key={ri} placeholder="Recommendation..." value={r} onChange={(e) => updateNutritionRec(i, ri, e.target.value)} />)}
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between"><Label className="text-sm text-red-700">Avoid</Label><Button variant="ghost" size="sm" onClick={() => addNutritionAvoid(i)}><Plus className="size-3" /></Button></div>
                                        {n.avoid.map((a, ai) => <Input key={ai} placeholder="Avoid..." value={a} onChange={(e) => updateNutritionAvoid(i, ai, e.target.value)} />)}
                                    </div>
                                </div>
                            </div>
                        ))}
                        <Button variant="outline" onClick={addNutrition}><Plus className="size-4 mr-2" />Add Nutrition Category</Button>
                    </AccordionContent>
                </AccordionItem>

                {/* Checkups */}
                <AccordionItem value="checkups" className="border rounded-lg px-4">
                    <AccordionTrigger className="text-lg font-semibold"><CalendarCheck className="size-5 mr-2 text-blue-600" />Checkup Schedule (Optional)</AccordionTrigger>
                    <AccordionContent className="space-y-4 pt-4">
                        {checkups.map((c, i) => (
                            <div key={i} className="p-4 rounded-lg border space-y-3">
                                <div className="flex items-center justify-between"><span className="font-medium">Checkup {i + 1}</span><Button variant="ghost" size="sm" onClick={() => removeCheckup(i)}><Trash2 className="size-4 text-destructive" /></Button></div>
                                <div className="grid gap-3 sm:grid-cols-3">
                                    <Input type="number" min={1} placeholder="Day" value={c.day} onChange={(e) => updateCheckup(i, "day", parseInt(e.target.value) || 1)} />
                                    <Input className="sm:col-span-2" placeholder="Type (e.g., Follow-up Appointment)" value={c.type} onChange={(e) => updateCheckup(i, "type", e.target.value)} />
                                </div>
                                <Input placeholder="Description" value={c.description} onChange={(e) => updateCheckup(i, "description", e.target.value)} />
                                <label className="flex items-center gap-2 cursor-pointer text-sm"><input type="checkbox" checked={c.mandatory} onChange={(e) => updateCheckup(i, "mandatory", e.target.checked)} className="rounded" />Mandatory checkup</label>
                            </div>
                        ))}
                        <Button variant="outline" onClick={addCheckup}><Plus className="size-4 mr-2" />Add Checkup</Button>
                    </AccordionContent>
                </AccordionItem>

                {/* FAQs */}
                <AccordionItem value="faqs" className="border rounded-lg px-4">
                    <AccordionTrigger className="text-lg font-semibold"><HelpCircle className="size-5 mr-2 text-blue-600" />FAQs (Optional)</AccordionTrigger>
                    <AccordionContent className="space-y-4 pt-4">
                        {faqs.map((f, i) => (
                            <div key={i} className="p-4 rounded-lg border space-y-3">
                                <div className="flex items-center justify-between"><span className="font-medium">FAQ {i + 1}</span><Button variant="ghost" size="sm" onClick={() => removeFaq(i)}><Trash2 className="size-4 text-destructive" /></Button></div>
                                <Input placeholder="Question" value={f.question} onChange={(e) => updateFaq(i, "question", e.target.value)} />
                                <Textarea placeholder="Answer" value={f.answer} onChange={(e) => updateFaq(i, "answer", e.target.value)} rows={2} />
                            </div>
                        ))}
                        <Button variant="outline" onClick={addFaq}><Plus className="size-4 mr-2" />Add FAQ</Button>
                    </AccordionContent>
                </AccordionItem>

                {/* Emergency Contact */}
                <AccordionItem value="emergency" className="border rounded-lg px-4">
                    <AccordionTrigger className="text-lg font-semibold"><Phone className="size-5 mr-2 text-red-600" />Emergency Contact</AccordionTrigger>
                    <AccordionContent className="pt-4">
                        <Textarea placeholder="Emergency instructions..." value={emergencyContact} onChange={(e) => setEmergencyContact(e.target.value)} rows={2} />
                    </AccordionContent>
                </AccordionItem>
            </Accordion>

            {/* Submit */}
            <div className="flex justify-end gap-4 pt-4">
                <Button variant="outline" asChild><Link href={`/clinic/templates/${templateId}`}>Cancel</Link></Button>
                <Button onClick={handleSubmit} disabled={isSubmitting}>
                    {isSubmitting ? <><Loader2 className="size-4 mr-2 animate-spin" />Saving...</> : <><Save className="size-4 mr-2" />Save Changes</>}
                </Button>
            </div>
        </div>
    );
}
