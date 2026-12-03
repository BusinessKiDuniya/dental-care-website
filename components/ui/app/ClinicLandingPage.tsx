import Link from "next/link";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Counter } from "@/components/ui/app/Counter";
import { BookingDialog } from "@/components/ui/app/bookingDialog";
import { BLOGS } from "@/lib/data";
import type { ClinicPageViewData } from "@/lib/clinic-mockups";

import {
  ArrowRight,
  CalendarCheck,
  Phone,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Activity,
  AlignJustify,
  Smile,
  Sun,
  Wand2,
  Crown,
  Baby,
  Heart,
  Scissors,
  Droplets,
  Siren,
  Cpu,
  GraduationCap,
  Wallet,
  CalendarClock,
  Quote,
  MapPin,
  Clock,
  Star,
} from "lucide-react";

const ICONS = {
  Sparkles,
  Activity,
  AlignJustify,
  Smile,
  Sun,
  Wand2,
  Crown,
  Baby,
  Heart,
  Scissors,
  Droplets,
  Siren,
  Cpu,
  ShieldCheck,
  GraduationCap,
  Wallet,
  CalendarClock,
} as const;

export function ClinicLandingPage({ clinic }: { clinic: ClinicPageViewData }) {
  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <Hero clinic={clinic} />
      <Stats clinic={clinic} />
      <Services clinic={clinic} />
      <WhyUs clinic={clinic} />
      <DoctorsTeaser clinic={clinic} />
      <Testimonials clinic={clinic} />
      <ConsultationCard clinic={clinic} />
      {!clinic.isPrivateMockup && <Blogs />}
      <FAQ clinic={clinic} />
      <CTA clinic={clinic} />
    </div>
  );
}

function Hero({ clinic }: { clinic: ClinicPageViewData }) {
  const waQuickUrl = `${clinic.contact.waHref}?text=${encodeURIComponent(
    `Hello ${clinic.name}, I would like to book a dental appointment.`,
  )}`;

  return (
    <section className="relative overflow-hidden gradient-hero">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -left-20 hidden size-[420px] rounded-full bg-mint/25 blur-3xl md:block"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-20 -right-32 hidden size-[460px] rounded-full bg-sky/20 blur-3xl md:block"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-20">
        <div>
          <p className="text-sm font-semibold tracking-wide text-primary uppercase">
            {clinic.area}, {clinic.city}
          </p>

          <h1 className="mt-3 font-display text-4xl font-bold leading-[1.08] text-foreground md:text-5xl lg:text-6xl">
            {clinic.name}
          </h1>

          <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            {clinic.tagline}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <BookingDialog
              clinicName={clinic.name}
              waDigits={clinic.contact.waDigits}
              note={`Appointment request for ${clinic.name}`}
            >
              <Button
                size="lg"
                className="min-h-12 rounded-full bg-primary px-6 text-primary-foreground shadow-glow hover:bg-primary/90"
              >
                <CalendarCheck className="mr-2 size-4" />
                Book Appointment
              </Button>
            </BookingDialog>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="min-h-12 rounded-full border-primary/35 bg-background/80 px-6 text-foreground hover:bg-primary/5"
            >
              <a href={clinic.contact.telHref}>
                <Phone className="mr-2 size-4 text-primary" />
                {clinic.contact.display}
              </a>
            </Button>

            <Button
              asChild
              size="lg"
              className="min-h-12 rounded-full bg-[#0C6E62] px-6 text-white hover:bg-[#09584E]"
            >
              <a href={waQuickUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 size-4" />
                WhatsApp
              </a>
            </Button>
          </div>

          <div className="mt-7 space-y-2 text-sm text-muted-foreground">
            <div className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
              <span>{clinic.address}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="size-4 shrink-0 text-primary" />
              <span>{clinic.hours}</span>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-glow">
            <Image
              src={clinic.heroImage}
              alt={`${clinic.name} dental care studio`}
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stats({ clinic }: { clinic: ClinicPageViewData }) {
  return (
    <section className="px-4 pb-16 pt-12 lg:px-8 lg:pt-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-4 rounded-3xl bg-linear-to-br from-secondary/70 to-mint/20 p-6 md:p-10 lg:grid-cols-4">
          {clinic.stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-3xl font-bold text-primary md:text-5xl">
                <Counter value={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-2 text-sm font-medium text-muted-foreground md:text-base">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services({ clinic }: { clinic: ClinicPageViewData }) {
  return (
    <section className="px-4 py-16 lg:px-8" id="services">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="rounded-full bg-mint/35 px-3 py-1 text-sm font-semibold text-mint-foreground">
            Treatments
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
            Dental care tailored to your needs
          </h2>
          <p className="mt-3 text-muted-foreground">
            Explore the treatments and dental care available at {clinic.name}.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {clinic.treatments.map((treatment) => {
            const Icon =
              ICONS[treatment.icon as keyof typeof ICONS] ?? Sparkles;

            return (
              <div
                key={treatment.slug}
                className="group rounded-2xl border border-border/60 bg-background/90 p-6 transition-all hover:-translate-y-1 hover:shadow-glow"
              >
                <div className="grid size-12 place-items-center rounded-xl bg-mint/25 text-mint-foreground shadow-soft">
                  <Icon className="size-6" />
                </div>

                <h3 className="mt-4 font-display text-lg font-semibold">
                  {treatment.name}
                </h3>

                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {treatment.blurb}
                </p>

                <BookingDialog
                  clinicName={clinic.name}
                  waDigits={clinic.contact.waDigits}
                  treatment={treatment.name}
                  note={`Interested in ${treatment.name}`}
                >
                  <button
                    type="button"
                    className="mt-4 inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-primary transition-all group-hover:gap-2"
                  >
                    Book on WhatsApp
                    <ArrowRight className="size-4" />
                  </button>
                </BookingDialog>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function WhyUs({ clinic }: { clinic: ClinicPageViewData }) {
  return (
    <section
      id="why-us"
      className="section-pad bg-linear-to-b from-background to-secondary/40"
    >
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl shadow-card max-md:aspect-[4/3] md:w-[85%]">
              <Image
                src={clinic.aboutImage}
                alt={`Patient smiling after visit at ${clinic.name}`}
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
          </div>

          <div>
            <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
              Why choose this clinic
            </span>

            <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
              Dental care with a focus on you
            </h2>

            <p className="mt-3 leading-relaxed text-muted-foreground">
              {clinic.description}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {clinic.features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="flex gap-3 rounded-2xl border border-border/60 bg-card p-4"
                >
                  <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                    {index % 3 === 0 ? (
                      <ShieldCheck className="size-5" />
                    ) : index % 3 === 1 ? (
                      <Heart className="size-5" />
                    ) : (
                      <Sparkles className="size-5" />
                    )}
                  </div>

                  <div>
                    <h3 className="font-semibold text-foreground">
                      {feature.title}
                    </h3>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {feature.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DoctorsTeaser({ clinic }: { clinic: ClinicPageViewData }) {
  return (
    <section id="doctors" className="px-4 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div>
          <span className="rounded-full bg-mint/35 px-3 py-1 text-sm font-semibold text-mint-foreground">
            Our Specialists
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
            Meet the dental team
          </h2>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {clinic.doctors.map((doctor, index) => (
            <article
              key={`${doctor.name}-${index}`}
              className="group overflow-hidden rounded-3xl border border-border/60 bg-background/90 transition-all hover:-translate-y-1 hover:shadow-glow"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-linear-to-br from-primary/10 via-secondary/20 to-mint/20">
                <Image
                  src={doctor.image}
                  alt={doctor.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/75 via-black/35 to-transparent p-5 text-white">
                  <div className="text-xs font-medium uppercase tracking-wider text-white/90">
                    {doctor.specialty}
                  </div>
                  <h3 className="font-display text-xl font-bold">
                    {doctor.name}
                  </h3>
                </div>
              </div>

              <div className="p-5">
                {(doctor.qualification || doctor.experience > 0) && (
                  <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                    {doctor.qualification && <span>{doctor.qualification}</span>}
                    {doctor.qualification && doctor.experience > 0 && (
                      <span aria-hidden>•</span>
                    )}
                    {doctor.experience > 0 && (
                      <span>{doctor.experience}+ yrs experience</span>
                    )}
                  </div>
                )}

                <BookingDialog
                  clinicName={clinic.name}
                  waDigits={clinic.contact.waDigits}
                  note={`Consultation with ${doctor.name}`}
                >
                  <Button className="h-11 w-full rounded-full">
                    Book Appointment
                  </Button>
                </BookingDialog>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials({ clinic }: { clinic: ClinicPageViewData }) {
  return (
    <section
      id="reviews"
      className="bg-linear-to-b from-secondary/40 to-background px-4 py-16 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
            Patient Stories
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
            What patients are saying
          </h2>
          <p className="mt-3 text-muted-foreground">
            Experiences shared by patients who visited {clinic.name}.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {clinic.testimonials.map((testimonial, index) => (
            <div
              key={`${testimonial.name}-${index}`}
              className="rounded-3xl border border-border/60 bg-background/90 p-6"
            >
              <Quote className="size-7 text-primary/35" />

              <div
                className="mt-3 flex gap-0.5 text-amber-500"
                role="img"
                aria-label={`${testimonial.rating} out of 5 stars`}
              >
                {Array.from({ length: testimonial.rating }).map((_, j) => (
                  <Star key={j} className="size-4 fill-current" />
                ))}
              </div>

              <p className="mt-3 text-sm leading-relaxed text-foreground/90">
                “{testimonial.text}”
              </p>

              <div className="mt-5 flex items-center justify-between border-t border-border/60 pt-4">
                <div>
                  <div className="font-semibold text-foreground">
                    {testimonial.name}
                  </div>
                  {testimonial.city && (
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="size-3" />
                      {testimonial.city}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ConsultationCard({ clinic }: { clinic: ClinicPageViewData }) {
  return (
    <section className="px-4 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="rounded-full bg-mint/35 px-3 py-1 text-sm font-semibold text-mint-foreground">
            Book a Visit
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
            Ready to take care of your smile?
          </h2>
          <p className="mt-3 text-muted-foreground">
            Send your preferred slot directly on WhatsApp or call {clinic.name} to
            schedule your consultation.
          </p>
        </div>

        <div className="mx-auto mt-8 max-w-xl rounded-3xl border border-border/60 bg-linear-to-br from-primary/10 via-secondary/20 to-mint/20 p-8 text-center">
          <div className="mx-auto grid size-14 place-items-center rounded-full bg-primary/10 text-primary">
            <CalendarCheck className="size-7" />
          </div>

          <h3 className="mt-4 font-display text-2xl font-bold">
            Book a Dental Consultation
          </h3>

          <p className="mt-2 text-sm text-muted-foreground">
            Instant appointment requests via WhatsApp or direct call.
          </p>

          <BookingDialog
            clinicName={clinic.name}
            waDigits={clinic.contact.waDigits}
            note={`Consultation request for ${clinic.name}`}
          >
            <Button className="mt-6 h-11 w-full rounded-full">
              Book Appointment on WhatsApp
            </Button>
          </BookingDialog>

          <Button
            asChild
            variant="outline"
            className="mt-3 h-11 w-full rounded-full"
          >
            <a href={clinic.contact.telHref}>
              <Phone className="mr-2 size-4 text-primary" />
              Call {clinic.contact.display}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

function Blogs() {
  return (
    <section className="px-4 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
              From the journal
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
              Tips, guides and answers
            </h2>
          </div>
          <Button asChild variant="outline" className="rounded-full">
            <Link href="/blog">
              All articles <ArrowRight className="ml-1 size-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {BLOGS.slice(0, 3).map((b) => (
            <article
              key={b.slug}
              className="group overflow-hidden rounded-3xl border border-border/60 bg-background/90"
            >
              <div className="relative aspect-16/10 bg-linear-to-br from-primary/10 via-secondary/20 to-mint/20">
                <Image
                  src={b.image}
                  alt={b.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs">
                  <span className="rounded-full bg-muted px-2.5 py-1 text-foreground/80">
                    {b.category}
                  </span>
                  <span className="text-muted-foreground">{b.read} read</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold leading-snug">
                  {b.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{b.excerpt}</p>
                <Link
                  href="/blog"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary"
                >
                  Read article <ArrowRight className="size-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ({ clinic }: { clinic: ClinicPageViewData }) {
  return (
    <section
      id="faq"
      className="bg-linear-to-b from-secondary/40 to-background px-4 py-16 lg:px-8"
    >
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <span className="rounded-full bg-mint/35 px-3 py-1 text-sm font-semibold text-mint-foreground">
            FAQs
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
            Questions about {clinic.name}
          </h2>
        </div>

        <Accordion type="single" collapsible className="mt-8">
          {clinic.faq.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`f-${index}`}
              className="mb-3 rounded-2xl border border-border/60 bg-background/90 px-4 last:mb-0"
            >
              <AccordionTrigger className="text-left font-semibold text-foreground">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="leading-relaxed text-muted-foreground">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

function CTA({ clinic }: { clinic: ClinicPageViewData }) {
  const waQuickUrl = `${clinic.contact.waHref}?text=${encodeURIComponent(
    `Hello ${clinic.name}, I would like to book an appointment.`,
  )}`;

  return (
    <section className="px-4 py-16 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-3xl bg-[oklch(0.38_0.11_205)] p-8 text-white shadow-glow md:p-14">
          <div className="relative grid items-center gap-8 md:grid-cols-[1fr_auto]">
            <div>
              <h2 className="font-display text-3xl font-bold md:text-4xl">
                Ready for a healthier smile?
              </h2>
              <p className="mt-3 max-w-xl text-white/90">
                Book an appointment with <strong>{clinic.name}</strong> and
                message us directly on WhatsApp or call {clinic.contact.display}.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <BookingDialog
                clinicName={clinic.name}
                waDigits={clinic.contact.waDigits}
                note={`Appointment request for ${clinic.name}`}
              >
                <Button
                  size="lg"
                  className="min-h-12 rounded-full bg-white text-[oklch(0.30_0.10_205)] hover:bg-white/95"
                >
                  <CalendarCheck className="mr-2 size-4" />
                  Book Appointment
                </Button>
              </BookingDialog>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="min-h-12 rounded-full border-white/60 bg-transparent text-white hover:bg-white/10"
              >
                <a href={waQuickUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 size-4" />
                  WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
