import crypto from "crypto";
import { dentist } from "@/data";
import { CLINIC, DOCTORS, FAQS, TESTIMONIALS, TREATMENTS, WHY_US } from "@/lib/data";
import { resolveSingleContact } from "@/lib/phone";

export type RawClinic = (typeof dentist)[number];

export interface ClinicHeaderInfo {
  name: string;
  description: string;
  address: string;
  hours: string;
  phoneDisplay: string;
  telHref: string;
  waDigits: string;
  waHref: string;
  treatments: Array<{ slug: string; name: string }>;
  isPrivateMockup: boolean;
}

export interface ClinicPageViewData {
  name: string;
  city: string;
  area: string;
  tagline: string;
  description: string;
  address: string;
  hours: string;
  contact: ReturnType<typeof resolveSingleContact>;
  heroImage: string;
  aboutImage: string;
  stats: Array<{ value: number; suffix: string; label: string }>;
  treatments: Array<{ slug: string; name: string; blurb: string; icon: string }>;
  features: Array<{ title: string; text: string; icon?: string }>;
  doctors: Array<{
    name: string;
    specialty: string;
    qualification: string;
    experience: number;
    image: string;
  }>;
  testimonials: Array<{ name: string; city: string; rating: number; text: string }>;
  faq: Array<{ q: string; a: string }>;
  isPrivateMockup: boolean;
}

const TOKEN_SALT = "smile-studio-private-mockup-2026-v1";

export function getClinicToken(clinic: RawClinic): string {
  const digest = crypto
    .createHash("sha256")
    .update(`${TOKEN_SALT}:${clinic.id}:${clinic.slug}`)
    .digest("hex");
  return digest.slice(0, 14);
}

const TOKEN_MAP = new Map<string, RawClinic>(
  dentist.map((clinic) => [getClinicToken(clinic), clinic]),
);

export function getClinicByToken(token: string): RawClinic | undefined {
  return TOKEN_MAP.get(token);
}

export function getAllClinicTokens(): Array<{
  id: number;
  name: string;
  city: string;
  token: string;
  path: string;
}> {
  return dentist.map((clinic) => {
    const token = getClinicToken(clinic);
    return {
      id: clinic.id,
      name: clinic.name,
      city: clinic.city || "Sample City",
      token,
      path: `/p/${token}`,
    };
  });
}

export function getGenericClinicViewData(): ClinicPageViewData {
  const contact = resolveSingleContact(CLINIC.phone, CLINIC.whatsapp);
  return {
    name: CLINIC.fullName,
    city: CLINIC.city,
    area: CLINIC.area,
    tagline: CLINIC.tagline,
    description: CLINIC.description,
    address: CLINIC.address,
    hours: CLINIC.hours,
    contact,
    heroImage: "/placeholders/hero-clinic.svg",
    aboutImage: "/placeholders/care-studio.svg",
    stats: [
      { value: 1000, suffix: "+", label: "Sample Patients" },
      { value: 10, suffix: "+", label: "Demo Years" },
      { value: 12, suffix: "+", label: "Sample Treatments" },
      { value: 100, suffix: "%", label: "Hygiene Focus" },
    ],
    treatments: TREATMENTS.slice(0, 6).map((t) => ({
      slug: t.slug,
      name: t.name,
      blurb: t.blurb,
      icon: t.icon,
    })),
    features: WHY_US.slice(0, 4).map((item) => ({
      title: item.title,
      text: item.text,
      icon: item.icon,
    })),
    doctors: DOCTORS.slice(0, 3).map((doc) => ({
      name: doc.name,
      specialty: doc.specialty,
      qualification: doc.qualification,
      experience: doc.experience,
      image: doc.image,
    })),
    testimonials: TESTIMONIALS.slice(0, 3),
    faq: FAQS,
    isPrivateMockup: false,
  };
}

export function mapRawClinicToViewData(clinic: RawClinic): ClinicPageViewData {
  const contact = resolveSingleContact(clinic.phone, clinic.whatsapp);
  const cleanFeatures = (clinic.features ?? [])
    .filter((f) => !/lgbtq|women-owned|star patient|highly rated/i.test(f))
    .slice(0, 4)
    .map((f) => ({
      title: f,
      text: "Patient-first clinical care and clear treatment guidance.",
    }));

  const doctors = (clinic.doctors ?? []).map((doc) => ({
    name:
      !doc.name || /doctor name|dr\.?\s*name/i.test(doc.name)
        ? "Lead Dental Specialist"
        : doc.name,
    specialty: doc.specialty || "Dental Surgeon",
    qualification: doc.qualification || "",
    experience: doc.experience || 0,
    image: doc.image || "/placeholders/doctor-avatar.svg",
  }));

  const address = clinic.address?.trim()
    ? clinic.address
    : clinic.city
      ? `${clinic.city} — Book online or message on WhatsApp for clinic directions`
      : "Book online or message on WhatsApp for clinic directions";

  const hours = clinic.openingHours?.monday
    ? `Mon–Sun · ${clinic.openingHours.monday}`
    : "Mon–Sun · By Appointment";

  const cleanFaq =
    clinic.faq && clinic.faq.length > 0
      ? clinic.faq
      : [
          {
            q: `How can I book an appointment at ${clinic.name}?`,
            a: `Use the Book Appointment button to send your preferred date and treatment directly via WhatsApp, or call ${contact.display}.`,
          },
          {
            q: `What treatments are offered at ${clinic.name}?`,
            a: `${clinic.name} offers consultations and dental care across ${clinic.treatments.map((t) => t.name).join(", ")}.`,
          },
          {
            q: "Are treatments comfortable and hygienic?",
            a: "Yes. Every consultation focuses on gentle, patient-friendly care with strict clinic sterilisation.",
          },
        ];

  return {
    name: clinic.name,
    city: clinic.city || "Sample City",
    area: clinic.area || clinic.city || "Demo Sector",
    tagline: clinic.tagline,
    description: clinic.description,
    address,
    hours,
    contact,
    heroImage: clinic.images?.[0] || "/placeholders/hero-clinic.svg",
    aboutImage: clinic.images?.[1] || "/placeholders/care-studio.svg",
    stats: [
      {
        value: clinic.treatments.length,
        suffix: "+",
        label: "Treatments Available",
      },
      {
        value: doctors.length || 1,
        suffix: "",
        label: doctors.length === 1 ? "Dental Specialist" : "Dental Specialists",
      },
      {
        value: cleanFaq.length,
        suffix: "",
        label: "Patient FAQs Answered",
      },
      {
        value: 100,
        suffix: "%",
        label: "Sterile Care",
      },
    ],
    treatments: clinic.treatments.map((t) => ({
      slug: t.slug,
      name: t.name,
      blurb: t.blurb,
      icon: t.icon,
    })),
    features:
      cleanFeatures.length > 0
        ? cleanFeatures
        : WHY_US.slice(0, 4).map((item) => ({
            title: item.title,
            text: item.text,
            icon: item.icon,
          })),
    doctors,
    testimonials: clinic.testimonials ?? TESTIMONIALS.slice(0, 3),
    faq: cleanFaq,
    isPrivateMockup: true,
  };
}

export function toHeaderInfo(view: ClinicPageViewData): ClinicHeaderInfo {
  return {
    name: view.name,
    description: view.description,
    address: view.address,
    hours: view.hours,
    phoneDisplay: view.contact.display,
    telHref: view.contact.telHref,
    waDigits: view.contact.waDigits,
    waHref: view.contact.waHref,
    treatments: view.treatments.map((t) => ({ slug: t.slug, name: t.name })),
    isPrivateMockup: view.isPrivateMockup,
  };
}
