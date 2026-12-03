import type { Metadata } from "next";
import { ClinicsList } from "@/components/ui/app/ClinicsList";
import { PageHero } from "@/components/ui/app/PageHero";

export const metadata: Metadata = {
  title: "Sample Clinic Location",
  description:
    "Placeholder clinic location details for Demo Dental Care with sample hours and WhatsApp booking.",
};

export default function ClinicsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <PageHero
        eyebrow="Sample Location"
        title="Demo Dental Care — Sample City"
        description="Placeholder clinic address, daily hours, and direct WhatsApp appointment booking."
      />
      <ClinicsList />
    </div>
  );
}
