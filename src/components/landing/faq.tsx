import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "How does the AI content generation work?",
    answer: "Our AI analyzes successful Reddit posts in your target communities and generates content that matches the tone, style, and interests of each specific subreddit."
  },
  {
    question: "Is this compliant with Reddit's terms of service?",
    answer: "Yes, our tools are designed to help you create authentic, valuable content that follows Reddit's guidelines. We encourage genuine engagement and community participation."
  },
  {
    question: "Can I try it before committing to a plan?",
    answer: "Absolutely! We offer a 14-day free trial on all plans so you can experience the full power of our Reddit marketing tools before making a commitment."
  },
  {
    question: "How do you identify potential leads?",
    answer: "Our lead generation tools analyze Reddit conversations to identify users expressing interest in your products or services, then help you engage with them naturally and authentically."
  },
  {
    question: "What kind of analytics do you provide?",
    answer: "We track engagement metrics, lead conversion rates, community growth, content performance, and ROI to help you optimize your Reddit marketing strategy."
  },
  {
    question: "Do you support multiple Reddit accounts?",
    answer: "Yes, you can manage multiple Reddit accounts from a single dashboard, making it easy to coordinate marketing efforts across different profiles."
  }
]

export function FAQ() {
  return (
    <section id="faq" className="py-24 px-4 bg-muted/50">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to know about our Reddit marketing platform.
          </p>
        </div>
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg px-6">
                <AccordionTrigger className="text-left">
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