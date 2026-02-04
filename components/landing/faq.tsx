import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "Do I need any technical skills to use Postcare?",
    answer:
      "Not at all. If you can send a WhatsApp message, you can use Postcare. Our aftercare platform is designed to be simple and intuitive. Most clinics send their first post-care link within 2 minutes of signing up.",
  },
  {
    question: "Do credits expire?",
    answer:
      "No, your credits never expire. Buy them once and use them whenever you need. There are no monthly fees or subscription commitments.",
  },
  {
    question: "Is my patient data secure?",
    answer:
      "Yes. We don't store patient medical information—just names and contact details needed to personalize links. Data is encrypted and links can be set to expire.",
  },
  {
    question: "How do I create aftercare templates?",
    answer:
      "You create your own post-care templates using our simple editor. Write aftercare instructions for any procedure - Botox, fillers, rhinoplasty, peels, or anything else. We provide sample templates as inspiration to help you get started quickly.",
  },
  {
    question: "How does view tracking work?",
    answer:
      "When you generate a link, you can see in your dashboard when the patient opens it, how long they spent reading, and which sections they viewed. This helps you follow up with patients who haven't read their instructions.",
  },
  {
    question: "Can I customize the aftercare instructions with my clinic branding?",
    answer:
      "Yes, all plans include custom branding. Add your aesthetic clinic logo, colors, and contact information to every post-care guide you send.",
  },
]

export function FAQ() {
  return (
    <section id="faq" className="bg-secondary/50 py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-12">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border-border bg-background px-6 first:rounded-t-xl last:rounded-b-xl"
              >
                <AccordionTrigger className="text-left text-base font-medium hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
