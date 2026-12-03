import { Card, CardContent } from "@/components/ui/card";
import { PageHero } from "@/components/ui/app/PageHero";
import { TESTIMONIALS } from "@/lib/data";
import { MapPin, Quote, Star } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Patient Stories",
  description:
    "Sample patient review cards for Demo Dental Care — dummy feedback for gentle dental care and WhatsApp booking.",
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Patient Stories"
        title="Sample patient feedback"
        description="Placeholder review cards demonstrating patient testimonials for preventive, restorative, and cosmetic care."
      />
      <section className="section-pad">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <Card key={i} className="rounded-3xl border-border/60">
                <CardContent className="p-6">
                  <Quote className="size-7 text-primary/30" />
                  <p className="mt-3 text-sm leading-relaxed">“{t.text}”</p>
                  <div className="mt-5 flex items-center justify-between border-t border-border/60 pt-4">
                    <div>
                      <div className="font-semibold">{t.name}</div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin className="size-3" />
                        {t.city}
                      </div>
                    </div>
                    <div
                      className="flex gap-0.5 text-amber-500"
                      role="img"
                      aria-label={`${t.rating} out of 5 stars`}
                    >
                      {Array.from({ length: t.rating }).map((_, j) => (
                        <Star key={j} className="size-4 fill-current" />
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
