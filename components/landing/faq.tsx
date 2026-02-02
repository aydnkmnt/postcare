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
      "Not at all. If you can send a WhatsApp message, you can use Postcare. Our interface is designed to be simple and intuitive. Most users send their first care link within 2 minutes of signing up.",
  },
  {
    question: "Do credits expire?",
    answer:
      "No, your credits never expire. Buy them once and use them whenever you need. There are no monthly fees or subscription commitments.",
  },
  {
    question: "Is my patient data secure?",
    answer:
      "Yes. All patient data is encrypted with 256-bit encryption both at rest and in transit. We take data protection seriously to ensure your patients' information is always secure.",
  },
  {
    question: "How do I create templates?",
    answer:
      "You create your own templates using our simple editor. Write instructions for any procedure - Botox, fillers, rhinoplasty, peels, or anything else. We provide sample templates as inspiration to help you get started quickly.",
  },
  {
    question: "How does view tracking work?",
    answer:
      "When you generate a link, you can see in your dashboard when the patient opens it, how long they spent reading, and which sections they viewed. This helps you follow up with patients who haven't read their instructions.",
  },
  {
    question: "Can I customize the instructions with my clinic branding?",
    answer:
      "Yes, all plans include custom branding. Add your clinic logo, colors, and contact information to every care guide you send.",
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
