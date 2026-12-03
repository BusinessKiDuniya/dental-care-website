import type { Metadata } from "next";
import { Heart, Eye, Target, Award, Sparkles, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/ui/app/PageHero";
import { TIMELINE } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Sample about page for Demo Dental Care — placeholder philosophy, hygiene standards, and dummy team information.",
};

const VALUES = [
  {
    icon: Heart,
    title: "Patient-first, always",
    text: "Every decision starts with what's right and comfortable for the person in the chair.",
  },
  {
    icon: Target,
    title: "Clinical excellence",
    text: "Modern dental diagnostics, experienced specialists, and evidence-based care.",
  },
  {
    icon: Eye,
    title: "Clear, honest pricing",
    text: "Itemised treatment estimates upfront with no hidden charges or pressure.",
  },
  {
    icon: Sparkles,
    title: "Calm, welcoming care",
    text: "A clean, reassuring studio designed to put anxious patients and kids at ease.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <PageHero
        eyebrow="Our Story"
        title="Sample modern dental care template"
        description="Built with placeholder copy and dummy data to demonstrate a clean, patient-friendly dental clinic website."
      />

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
          <div className="space-y-5 text-muted-foreground">
            <h2 className="font-display text-3xl font-bold text-foreground">
              Our care philosophy
            </h2>
            <p>
              We built Demo Dental Care as a clean sample template showing how
              a modern clinic communicates treatments, hygiene, and transparent
              care without clutter.
            </p>
            <p>
              Every section on this site uses dummy data, placeholder visuals,
              and sample descriptions designed for easy customization.
            </p>
            <p className="font-display text-lg font-semibold italic text-foreground">
              — Demo Dental Care Team, Sample City
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <StatCard icon={ShieldCheck} num="100%" label="Class-B Sterilisation" />
            <StatCard icon={Sparkles} num="12+" label="Specialized Treatments" />
            <StatCard icon={Heart} num="10K+" label="Happy Patients" />
            <StatCard icon={Award} num="15+" label="Years of Care" />
          </div>
        </div>
      </section>

      <section className="border-t border-border/60 bg-linear-to-b from-secondary/30 to-background px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
              Mission &amp; Vision
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
              What we stand for
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-border/60 bg-background/80 p-8 shadow-sm">
              <Target className="size-8 text-primary" />
              <h3 className="mt-4 font-display text-xl font-bold">Our Mission</h3>
              <p className="mt-2 text-muted-foreground">
                Make modern, hygienic, and pain-free dental care accessible and
                transparent for patients in this sample clinic template.
              </p>
            </div>
            <div className="rounded-3xl border border-border/60 bg-background/80 p-8 shadow-sm">
              <Eye className="size-8 text-primary" />
              <h3 className="mt-4 font-display text-xl font-bold">Our Vision</h3>
              <p className="mt-2 text-muted-foreground">
                To be the neighborhood clinic families trust for honest
                opinions, gentle care, and long-lasting smiles.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((value) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="rounded-2xl border border-border/60 bg-background/80 p-6 shadow-sm"
                >
                  <div className="grid size-10 place-items-center rounded-xl bg-mint/25 text-mint-foreground">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="mt-4 font-semibold">{value.title}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    {value.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <span className="rounded-full bg-mint/35 px-3 py-1 text-sm font-semibold text-mint-foreground">
              Our Journey
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
              Sample milestones
            </h2>
          </div>

          <div className="relative mt-12 space-y-8 before:absolute before:left-4 before:top-2 before:h-full before:w-px before:bg-border md:before:left-1/2">
            {TIMELINE.map((item, index) => (
              <div
                key={item.year}
                className={`relative grid gap-4 md:grid-cols-2 md:gap-8 ${index % 2 ? "md:[direction:rtl]" : ""}`}
              >
                <div
                  className={`pl-12 md:pl-0 ${index % 2 ? "md:text-left md:[direction:ltr]" : "md:text-right"}`}
                >
                  <div className="font-display text-3xl font-bold text-primary">
                    {item.year}
                  </div>
                  <h3 className="mt-1 font-display text-lg font-semibold">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.text}
                  </p>
                </div>
                <div className="absolute left-1.5 top-1.5 size-5 rounded-full bg-primary ring-4 ring-background md:left-1/2 md:-translate-x-1/2" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function StatCard({
  icon: Icon,
  num,
  label,
}: {
  icon: typeof Heart;
  num: string;
  label: string;
}) {
  return (
    <div className="rounded-2xl border border-border/60 bg-linear-to-br from-secondary/50 to-mint/10 p-6 text-center shadow-sm">
      <Icon className="mx-auto size-7 text-primary" />
      <div className="mt-3 font-display text-3xl font-bold text-primary">
        {num}
      </div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </div>
  );
}
