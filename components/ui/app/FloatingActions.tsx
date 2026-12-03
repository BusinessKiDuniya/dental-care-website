"use client";

import { MessageCircle, Phone } from "lucide-react";
import { useClinicContext } from "@/components/ui/app/ClinicContext";

export function FloatingActions() {
  const clinic = useClinicContext();

  const waUrl = `${clinic.waHref}?text=${encodeURIComponent(
    `Hello ${clinic.name}, I would like to book a dental appointment.`,
  )}`;

  return (
    <>
      {/* Mobile sticky bottom action bar */}
      <div
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-3 py-2.5 backdrop-blur-md md:hidden"
        role="region"
        aria-label="Quick contact actions"
      >
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <a
            href={clinic.telHref}
            aria-label={`Call Now — ${clinic.name}`}
            className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-soft transition-opacity active:opacity-90"
          >
            <Phone className="size-4 shrink-0" />
            <span>Call Now</span>
          </a>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`WhatsApp — ${clinic.name}`}
            className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#0C6E62] px-4 py-2.5 text-sm font-semibold text-white shadow-soft transition-opacity active:opacity-90"
          >
            <MessageCircle className="size-4 shrink-0" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Desktop sticky floating buttons */}
      <div
        className="fixed bottom-6 right-6 z-40 hidden flex-col gap-3 md:flex"
        role="region"
        aria-label="Quick contact actions"
      >
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`WhatsApp — ${clinic.name}`}
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#0C6E62] px-5 py-3 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-105"
        >
          <MessageCircle className="size-5 shrink-0" />
          <span>WhatsApp</span>
        </a>
        <a
          href={clinic.telHref}
          aria-label={`Call Now — ${clinic.name}`}
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-105"
        >
          <Phone className="size-5 shrink-0" />
          <span>Call Now</span>
        </a>
      </div>
    </>
  );
}
