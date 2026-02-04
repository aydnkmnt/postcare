export function StructuredData() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Postcare",
    url: "https://postcare.link",
    logo: "https://postcare.link/og-image.png",
    description:
      "Post-care instructions platform for aesthetic clinics. Professional patient communication made simple.",
    contactPoint: {
      "@type": "ContactPoint",
      email: "contact@postcare.link",
      contactType: "customer support",
    },
  }

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Postcare",
    url: "https://postcare.link",
    applicationCategory: "HealthApplication",
    operatingSystem: "Web",
    offers: [
      {
        "@type": "Offer",
        name: "Starter",
        price: "29.00",
        priceCurrency: "USD",
        description: "50 patient care links",
      },
      {
        "@type": "Offer",
        name: "Professional",
        price: "59.00",
        priceCurrency: "USD",
        description: "150 patient care links",
      },
      {
        "@type": "Offer",
        name: "Clinic",
        price: "99.00",
        priceCurrency: "USD",
        description: "400 patient care links",
      },
    ],
    description:
      "Send professional post-care instructions to patients. Create a link in 30 seconds, send it, track views.",
    featureList: [
      "Custom template creation",
      "View tracking and analytics",
      "WhatsApp/SMS/Email sharing",
      "Custom clinic branding",
      "Mobile-first patient pages",
    ],
  }

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Do I need any technical skills to use Postcare?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Not at all. If you can send a WhatsApp message, you can use Postcare. Our aftercare platform is designed to be simple and intuitive. Most clinics send their first post-care link within 2 minutes of signing up.",
        },
      },
      {
        "@type": "Question",
        name: "Do credits expire?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No, your credits never expire. Buy them once and use them whenever you need. There are no monthly fees or subscription commitments.",
        },
      },
      {
        "@type": "Question",
        name: "Is my patient data secure?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. We don't store patient medical information—just names and contact details needed to personalize links. Data is encrypted and links can be set to expire.",
        },
      },
      {
        "@type": "Question",
        name: "How do I create aftercare templates?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You create your own post-care templates using our simple editor. Write aftercare instructions for any procedure - Botox, fillers, rhinoplasty, peels, or anything else. We provide sample templates as inspiration to help you get started quickly.",
        },
      },
      {
        "@type": "Question",
        name: "How does view tracking work?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "When you generate a link, you can see in your dashboard when the patient opens it, how long they spent reading, and which sections they viewed. This helps you follow up with patients who haven't read their instructions.",
        },
      },
      {
        "@type": "Question",
        name: "Can I customize the aftercare instructions with my clinic branding?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, all plans include custom branding. Add your aesthetic clinic logo, colors, and contact information to every post-care guide you send.",
        },
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
    </>
  )
}
