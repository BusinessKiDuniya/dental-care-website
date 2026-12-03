"use client";

import { MapPin, MessageCircle, Phone, Sparkles } from "lucide-react";
import { CLINIC, NAV_LINKS } from "@/lib/data";
import Link from "next/link";
import { useClinicContext } from "./ClinicContext";

export function Footer() {
  const clinic = useClinicContext();
  const homeHref = clinic.isPrivateMockup ? "#top" : "/";
  const treatmentHref = clinic.isPrivateMockup ? "#services" : "/treatments";
  const brandName = clinic.isPrivateMockup ? clinic.name : CLINIC.shortName;

  const exploreLinks = clinic.isPrivateMockup
    ? [
        { to: "#services", label: "Treatments" },
        { to: "#why-us", label: "Why Us" },
        { to: "#doctors", label: "Doctors" },
        { to: "#reviews", label: "Patient Stories" },
        { to: "#faq", label: "FAQs" },
      ]
    : NAV_LINKS;

  return (
    <footer className="mt-20 border-t border-border bg-linear-to-b from-secondary/40 to-background pb-24 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              href={homeHref}
              className="flex items-center gap-2 font-display text-xl font-bold text-foreground"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-xl gradient-primary text-primary-foreground">
                <Sparkles className="size-5" />
              </span>
              <span>{brandName}</span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {clinic.description}
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {exploreLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    href={link.to}
                    className="inline-block py-0.5 text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">
              Treatments
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {clinic.treatments.slice(0, 6).map((treatment) => (
                <li key={treatment.slug}>
                  <Link
                    href={treatmentHref}
                    className="inline-block py-0.5 text-muted-foreground transition-colors hover:text-primary"
                  >
                    {treatment.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">
              Get in touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>{clinic.address}</span>
              </li>

              <li className="flex items-center gap-2">
                <Phone className="size-4 shrink-0 text-primary" />
                <a
                  href={clinic.telHref}
                  className="font-medium text-foreground transition-colors hover:text-primary"
                >
                  {clinic.phoneDisplay}
                </a>
              </li>

              <li className="flex items-center gap-2">
                <MessageCircle className="size-4 shrink-0 text-[#128C7E]" />
                <a
                  href={clinic.waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-foreground transition-colors hover:text-primary"
                >
                  Book via WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row">
          <p>
            © {new Date().getFullYear()} {brandName}. All rights reserved.
          </p>

          {!clinic.isPrivateMockup && (
            <p className="flex gap-5">
              <Link href="/treatments" className="hover:text-primary">
                Treatments
              </Link>
              <Link href="/offer" className="hover:text-primary">
                Offers
              </Link>
              <Link href="/contact" className="hover:text-primary">
                Contact
              </Link>
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
