import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/ui/app/PageHero";
import { BookingDialog } from "@/components/ui/app/bookingDialog";
import { OFFERS } from "@/lib/data";
import { Gift, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Offers & Care Plans",
  description:
    "Sample dental care plans and placeholder offers at Demo Dental Care.",
};

export default function OffersPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <PageHero
        eyebrow="Offers & Plans"
        title="Transparent care, thoughtful value"
        description="Sample seasonal offers, family preventive plans, and senior care cards using placeholder pricing."
      />

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {OFFERS.map((offer, index) => (
              <div
                key={`${offer.title}-${index}`}
                className="relative overflow-hidden rounded-3xl border border-border/60 bg-linear-to-br from-primary/10 via-secondary/20 to-mint/20 p-7 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-primary px-3 py-1 text-sm font-medium text-primary-foreground">
                    {offer.tag}
                  </span>
                  <Gift className="size-5 text-primary" />
                </div>
                <h2 className="mt-5 font-display text-xl font-bold">
                  {offer.title}
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  {offer.desc}
                </p>
                <div className="mt-6 flex items-end gap-2">
                  <span className="font-display text-3xl font-bold text-primary">
                    {offer.price}
                  </span>
                  <span className="text-sm text-muted-foreground line-through">
                    {offer.original}
                  </span>
                </div>
                <BookingDialog note={`Interested in offer: ${offer.title}`}>
                  <Button className="mt-6 h-11 w-full rounded-full bg-primary text-primary-foreground">
                    Claim via WhatsApp
                  </Button>
                </BookingDialog>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-3xl bg-[oklch(0.38_0.11_205)] p-10 text-white md:p-14">
            <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
              <div>
                <Sparkles className="size-7" />
                <h2 className="mt-3 font-display text-2xl font-bold md:text-3xl">
                  Family &amp; referral dental care
                </h2>
                <p className="mt-2 max-w-xl text-white/90">
                  Looking for a preventive plan in this demo template? Message
                  Demo Dental Care on WhatsApp for sample details.
                </p>
              </div>
              <Button
                asChild
                size="lg"
                className="rounded-full bg-white text-[oklch(0.30_0.10_205)] hover:bg-white/95"
              >
                <Link href="/contact">Enquire now</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
