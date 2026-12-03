import type { Metadata } from "next";
import { ContactForm } from "@/components/ui/app/ContactForm";
import { PageHero } from "@/components/ui/app/PageHero";
import { CLINIC } from "@/lib/data";
import { resolveSingleContact } from "@/lib/phone";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Call, WhatsApp, or email Demo Dental Care. Sample contact page with dummy address and placeholder details.",
};

export default function ContactPage() {
  const contact = resolveSingleContact(CLINIC.phone, CLINIC.whatsapp);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <PageHero
        eyebrow="Contact"
        title="We'd love to hear from you"
        description="Call us, message us on WhatsApp, or send your question — we respond promptly every day."
      />

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-4">
            <ContactCard
              icon={Phone}
              label="Call us"
              value={contact.display}
              href={contact.telHref}
            />
            <ContactCard
              icon={MessageCircle}
              label="WhatsApp"
              value={contact.display}
              href={contact.waHref}
            />
            <ContactCard
              icon={Mail}
              label="Email"
              value={CLINIC.email}
              href={`mailto:${CLINIC.email}`}
            />
            <ContactCard icon={MapPin} label="Location" value={CLINIC.address} />
            <ContactCard icon={Clock} label="Hours" value={CLINIC.hours} />
          </div>

          <div className="rounded-3xl border border-border/60 bg-background/80 p-6 md:p-8">
            <h2 className="mb-4 font-display text-2xl font-bold">
              Message us on WhatsApp
            </h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}

function ContactCard({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Phone;
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <div className="rounded-2xl border border-border/60 bg-background/80 p-5 transition-all hover:-translate-y-0.5 hover:shadow-sm">
      <div className="flex items-center gap-4">
        <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-mint/25 text-mint-foreground">
          <Icon className="size-5" />
        </div>
        <div className="min-w-0">
          <div className="text-xs uppercase tracking-wider text-muted-foreground">
            {label}
          </div>
          <div className="font-semibold text-foreground">{value}</div>
        </div>
      </div>
    </div>
  );

  return href ? (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="block"
    >
      {inner}
    </a>
  ) : (
    inner
  );
}
