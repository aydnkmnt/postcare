import React from "react"
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Postcare - Post-Care Instructions Platform for Clinics',
  description: 'Send professional post-care instructions to patients. End WhatsApp chaos. Create a link in 30 seconds, send it, track views.',
  keywords: ['aesthetic clinic', 'patient instructions', 'post-care', 'botox', 'filler', 'rhinoplasty', 'aftercare'],
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: '#2563EB',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
