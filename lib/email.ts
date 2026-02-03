// Email utility using Resend API directly
// No Supabase Edge Function needed!

import { escapeHtml, sanitizeUrl } from '@/lib/sanitize'

interface SendEmailParams {
    to: string;
    subject: string;
    html: string;
}

export async function sendEmail({ to, subject, html }: SendEmailParams): Promise<boolean> {
    const RESEND_API_KEY = process.env.RESEND_API_KEY;

    if (!RESEND_API_KEY) {
        console.error('RESEND_API_KEY is not set in environment variables');
        return false;
    }

    try {
        const response = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${RESEND_API_KEY}`,
            },
            body: JSON.stringify({
                from: 'Postcare <noreply@postcare.link>',
                to: [to],
                subject,
                html,
            }),
        });

        if (!response.ok) {
            const error = await response.json();
            console.error('Failed to send email:', error);
            return false;
        }

        const data = await response.json();
        console.log('Email sent successfully:', data.id);
        return true;
    } catch (error) {
        console.error('Email sending error:', error);
        return false;
    }
}

// Pre-built email templates
export const emailTemplates = {
    newApplication: (data: {
        clinicName: string;
        contactName: string;
        email: string;
        phone: string;
        website: string;
        selectedPackage: string;
        patientsPerMonth: string;
    }) => ({
        subject: `New Clinic Application: ${escapeHtml(data.clinicName)}`,
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <div style="background: #2563EB; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
                    <h2 style="margin: 0;">New Clinic Application</h2>
                </div>
                <div style="padding: 20px; background: #f9fafb; border-radius: 0 0 8px 8px;">
                    <p>A new clinic has applied for Postcare:</p>
                    <table style="width: 100%; border-collapse: collapse;">
                        <tr><td style="padding: 10px; border-bottom: 1px solid #e5e7eb;"><strong>Clinic Name:</strong></td><td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${escapeHtml(data.clinicName)}</td></tr>
                        <tr><td style="padding: 10px; border-bottom: 1px solid #e5e7eb;"><strong>Contact:</strong></td><td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${escapeHtml(data.contactName)}</td></tr>
                        <tr><td style="padding: 10px; border-bottom: 1px solid #e5e7eb;"><strong>Email:</strong></td><td style="padding: 10px; border-bottom: 1px solid #e5e7eb;"><a href="mailto:${escapeHtml(data.email)}">${escapeHtml(data.email)}</a></td></tr>
                        <tr><td style="padding: 10px; border-bottom: 1px solid #e5e7eb;"><strong>Phone:</strong></td><td style="padding: 10px; border-bottom: 1px solid #e5e7eb;"><a href="tel:${escapeHtml(data.phone)}">${escapeHtml(data.phone)}</a></td></tr>
                        <tr><td style="padding: 10px; border-bottom: 1px solid #e5e7eb;"><strong>Website:</strong></td><td style="padding: 10px; border-bottom: 1px solid #e5e7eb;"><a href="${sanitizeUrl(data.website)}">${escapeHtml(data.website)}</a></td></tr>
                        <tr><td style="padding: 10px; border-bottom: 1px solid #e5e7eb;"><strong>Package:</strong></td><td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${escapeHtml(data.selectedPackage)}</td></tr>
                        <tr><td style="padding: 10px;"><strong>Patients/Month:</strong></td><td style="padding: 10px;">${escapeHtml(data.patientsPerMonth)}</td></tr>
                    </table>
                    <p style="margin-top: 20px; text-align: center;">
                        <a href="https://postcare.link/admin/applications" style="display: inline-block; background: #2563EB; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold;">Review Application</a>
                    </p>
                </div>
            </div>
        `,
    }),

    welcomeClinic: (data: {
        clinicName: string;
        email: string;
        password: string;
    }) => ({
        subject: `🎉 Welcome to Postcare - Your Account is Ready!`,
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <div style="background: #2563EB; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
                    <h1 style="margin: 0;">Welcome to Postcare!</h1>
                </div>
                <div style="padding: 30px; background: #f9fafb; border-radius: 0 0 8px 8px;">
                    <p>Hello,</p>
                    <p>Great news! Your clinic <strong>${escapeHtml(data.clinicName)}</strong> has been approved and your account is now ready.</p>

                    <div style="background: white; border: 1px solid #e5e7eb; border-radius: 8px; padding: 20px; margin: 20px 0;">
                        <h3 style="margin-top: 0; color: #374151;">Your Login Credentials</h3>
                        <p style="margin: 5px 0;"><strong>Email:</strong> <a href="mailto:${escapeHtml(data.email)}">${escapeHtml(data.email)}</a></p>
                        <p style="margin: 5px 0;"><strong>Password:</strong> <code style="background: #f3f4f6; padding: 2px 8px; border-radius: 4px; font-size: 14px;">${escapeHtml(data.password)}</code></p>
                        <p style="margin: 10px 0 0; color: #d97706; font-size: 14px;">⚠️ Please change your password after first login.</p>
                    </div>

                    <p style="text-align: center; margin-top: 30px;">
                        <a href="https://postcare.link/login" style="display: inline-block; background: #2563EB; color: white; padding: 14px 32px; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 16px;">Login to Your Dashboard</a>
                    </p>

                    <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 30px 0;" />

                    <p style="color: #6b7280; font-size: 14px; text-align: center;">
                        Questions? Contact us at <a href="mailto:contact@postcare.link" style="color: #2563EB;">contact@postcare.link</a>
                    </p>
                </div>
            </div>
        `,
    }),
};
