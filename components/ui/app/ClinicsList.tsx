"use client";

import { CLINICS } from "@/lib/data";
import { resolveSingleContact } from "@/lib/phone";
import { BookingDialog } from "@/components/ui/app/bookingDialog";
import { Button } from "@/components/ui/button";
import { Car, Clock, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";

export function ClinicsList() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="grid gap-6">
          {CLINICS.map((c) => {
            const contact = resolveSingleContact(c.phone, c.phone);
            return (
              <article
                key={c.slug}
                className="overflow-hidden rounded-3xl border border-border/60 bg-background/80 p-6 shadow-sm md:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-2xl font-bold">
                    Demo Dental Care — {c.city}
                  </h2>
                  <span className="rounded-full bg-mint/30 px-3 py-1 text-xs font-semibold text-mint-foreground">
                    {c.area}
                  </span>
                </div>
                <p className="mt-3 flex items-start gap-2 text-sm text-muted-foreground">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>{c.address}</span>
                </p>

                <div className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
                  <p className="flex items-center gap-2">
                    <Phone className="size-4 text-primary" />
                    <a href={contact.telHref} className="font-medium hover:text-primary">
                      {contact.display}
                    </a>
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="size-4 text-primary" /> {c.hours}
                  </p>
                  <p className="flex items-center gap-2 text-xs text-muted-foreground sm:col-span-2">
                    <Car className="size-3.5" /> Convenient parking <span>•</span>
                    <ShieldCheck className="size-3.5" /> Ground-floor access &amp; Class-B sterilisation
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <BookingDialog note={`Appointment at Demo Dental Care, ${c.city}`}>
                    <Button className="h-11 rounded-full px-6">
                      Book on WhatsApp
                    </Button>
                  </BookingDialog>
                  <Button asChild variant="outline" className="h-11 rounded-full px-6">
                    <a href={contact.waHref} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="mr-2 size-4 text-[#128C7E]" />
                      Message Clinic
                    </a>
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
