import { Seo } from "@/components/seo/Seo";
import { ContactForm } from "@/components/contact/ContactForm";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";

const FAQS = [
  {
    question: "How do I book a trek?",
    answer:
      "Pick a trek, open its detail page and hit Book Now. You'll fill in your dates, group size and traveler details, and we'll follow up by email to confirm availability — no payment is taken at that stage.",
  },
  {
    question: "What's included in the price?",
    answer:
      "Each trek's page lists exactly what's included and excluded — generally accommodation, meals on the trail, permits and a licensed guide are included; international flights, visas and insurance are not.",
  },
  {
    question: "Do I need travel insurance?",
    answer:
      "Yes. Every trek requires travel insurance that covers high-altitude trekking and emergency evacuation for the altitudes involved — this isn't included in any package.",
  },
  {
    question: "Can I change my dates after booking?",
    answer:
      "Since every booking is a request pending confirmation, just get in touch as early as possible using the form below and we'll do our best to accommodate a change.",
  },
];

export default function ContactPage() {
  const { containerRef, isRevealed } = useRevealOnScroll<HTMLDListElement>();

  return (
    <>
      <Seo
        title="Contact Us"
        description="Get in touch with Trekkers Gateway to ask about a trek, plan a custom itinerary, or follow up on a booking."
        canonicalPath="/contact"
      />

      <div className="mx-auto max-w-5xl px-6 py-16 sm:px-12 sm:py-20">
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
          Get in touch
        </h1>
        <p className="mt-3 max-w-xl text-[var(--foreground)]/70">
          Questions about a route, dates, or something we haven&apos;t
          covered? Send us a message and we&apos;ll get back to you within a
          couple of business days.
        </p>

        <div className="mt-12 grid gap-14 lg:grid-cols-[1fr_360px]">
          <ContactForm />

          <aside>
            <h2 className="text-lg font-semibold text-[var(--foreground)]">
              Frequently asked
            </h2>
            <dl ref={containerRef} className="mt-4 space-y-5">
              {FAQS.map((faq, index) => (
                <div
                  key={faq.question}
                  data-reveal-id={faq.question}
                  className={`reveal ${isRevealed(faq.question) ? "is-visible" : ""}`}
                  style={{ transitionDelay: `${Math.min(index, 6) * 70}ms` }}
                >
                  <dt className="text-sm font-medium text-[var(--foreground)]">{faq.question}</dt>
                  <dd className="mt-1.5 text-sm text-[var(--foreground)]/65">{faq.answer}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </>
  );
}
