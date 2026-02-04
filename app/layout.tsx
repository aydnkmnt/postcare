import React from "react"
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { GoogleAnalytics } from '@/components/google-analytics'
import { CookieConsent } from '@/components/cookie-consent'
import './globals.css'

const inter = Inter({ subsets: ["latin"] });

const APP_URL = 'https://postcare.link'

export const metadata: Metadata = {
  metadataBase: new URL(APP_URL),
  title: 'Postcare - Post-Care Instructions Platform for Clinics',
  description: 'Send professional post-care instructions to patients. End WhatsApp chaos. Create a link in 30 seconds, send it, track views.',
  keywords: ['aesthetic clinic', 'patient instructions', 'post-care', 'botox aftercare', 'filler aftercare', 'rhinoplasty aftercare', 'post-treatment instructions', 'clinic patient communication', 'aftercare platform'],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: APP_URL,
    siteName: 'Postcare',
    title: 'Postcare - Post-Care Instructions Platform for Clinics',
    description: 'Send professional post-care instructions to patients. End WhatsApp chaos. Create a link in 30 seconds, send it, track views.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Postcare - Professional Post-Care Instructions Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Postcare - Post-Care Instructions Platform for Clinics',
    description: 'Send professional post-care instructions to patients. End WhatsApp chaos. Create a link in 30 seconds, send it, track views.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        {/* Viewport */}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#2563EB" />
      </head>
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
        <GoogleAnalytics />
        <CookieConsent />
      </body>
    </html>
  )
}
