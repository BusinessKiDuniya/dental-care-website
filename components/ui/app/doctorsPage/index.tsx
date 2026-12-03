"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { PageHero } from "@/components/ui/app/PageHero";
import { BookingDialog } from "@/components/ui/app/bookingDialog";
import { Button } from "@/components/ui/button";
import { DOCTORS } from "@/lib/data";
import { Globe, MapPin, Search, Award } from "lucide-react";

export default function Doctors() {
  const [q, setQ] = useState("");
  const [spec, setSpec] = useState("all");

  const specs = useMemo(
    () => ["all", ...Array.from(new Set(DOCTORS.map((d) => d.specialty)))],
    [],
  );

  const filtered = DOCTORS.filter(
    (d) =>
      (q ? d.name.toLowerCase().includes(q.toLowerCase()) : true) &&
      (spec === "all" || d.specialty === spec),
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <PageHero
        eyebrow="Our Specialists"
        title="Experienced specialists, gentle care"
        description="Placeholder specialist profiles for Demo Dental Care covering root canals, implants, orthodontics, and oral surgery."
      />

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-3xl border border-border/60 bg-background/80 p-5">
            <div className="grid gap-3 md:grid-cols-[1fr_280px]">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search doctor by name…"
                  aria-label="Search doctor by name"
                  className="w-full rounded-full border border-border/60 bg-background py-2.5 pl-9 pr-4 outline-none"
                />
              </div>

              <select
                value={spec}
                onChange={(e) => setSpec(e.target.value)}
                aria-label="Filter by specialty"
                className="rounded-full border border-border/60 bg-background px-4 py-2.5 outline-none"
              >
                {specs.map((s) => (
                  <option key={s} value={s}>
                    {s === "all" ? "All specialties" : s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((d) => (
              <article
                key={d.slug}
                className="group overflow-hidden rounded-3xl border border-border/60 bg-background/80 transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={d.image}
                    alt={d.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute left-3 top-3 rounded-full bg-card/95 px-2.5 py-1 text-xs font-semibold backdrop-blur">
                    <Award className="mr-1 inline size-3 text-primary" />
                    {d.experience}+ yrs
                  </div>
                </div>

                <div className="p-5">
                  <h2 className="font-display text-lg font-bold">{d.name}</h2>
                  <p className="text-sm font-medium text-primary">{d.specialty}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {d.qualification}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="size-3" />
                      {d.city}
                    </span>
                    <span className="flex items-center gap-1">
                      <Globe className="size-3" />
                      {d.languages.join(", ")}
                    </span>
                  </div>
                  <BookingDialog note={`Consultation with ${d.name}`}>
                    <Button className="mt-4 h-11 w-full rounded-full">
                      Book on WhatsApp
                    </Button>
                  </BookingDialog>
                </div>
              </article>
            ))}

            {filtered.length === 0 && (
              <p className="col-span-full py-12 text-center text-muted-foreground">
                No doctors match your filters.
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
