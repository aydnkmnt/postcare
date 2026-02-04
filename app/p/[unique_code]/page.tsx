import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import PatientCareContent from "./PatientCareContent";

interface PageProps {
    params: Promise<{ unique_code: string }>;
}

export default async function PatientPage({ params }: PageProps) {
    const { unique_code } = await params;
    const supabase = await createClient();

    // Fetch link with template and clinic data
    const { data: link, error } = await supabase
        .from("links")
        .select(
            `
      *,
      templates (*),
      clinics (clinic_name)
    `
        )
        .eq("unique_code", unique_code)
        .eq("is_active", true)
        .single();

    if (error || !link) {
        notFound();
    }

    // Increment view count (non-blocking)
    supabase.rpc("increment_link_view", { link_code: unique_code }).then(() => {
        // Fire and forget
    });

    // Calculate current day (Day 1 = treatment day)
    const procedureDate = new Date(link.procedure_date);
    const today = new Date();
    const diffTime = today.getTime() - procedureDate.getTime();
    const daysSinceProcedure = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;

    const clinicName = (link.clinics as { clinic_name: string } | null)?.clinic_name || "Your Clinic";

    return (
        <PatientCareContent
            link={link}
            template={link.templates}
            daysSinceProcedure={daysSinceProcedure}
            clinicName={clinicName}
        />
    );
}

export async function generateMetadata({ params }: PageProps) {
    const { unique_code } = await params;
    const supabase = await createClient();

    const { data: link } = await supabase
        .from("links")
        .select("patient_name, templates(name)")
        .eq("unique_code", unique_code)
        .eq("is_active", true)
        .single();

    if (!link) {
        return {
            title: "Care Guide Not Found - Postcare",
        };
    }

    const templateName =
        (link.templates as { name: string } | null)?.name || "Aftercare";

    return {
        title: `${link.patient_name}'s ${templateName} Guide - Postcare`,
        description: `Personalized aftercare instructions for ${link.patient_name}`,
        robots: {
            index: false,
            follow: false,
        },
    };
}
