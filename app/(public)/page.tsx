import type { Metadata } from "next";
import { ClinicLandingPage } from "@/components/ui/app/ClinicLandingPage";
import { getGenericClinicViewData } from "@/lib/clinic-mockups";

export const metadata: Metadata = {
  title: "Demo Dental Care | Sample Dental Clinic Template",
  description:
    "Placeholder dental clinic website template featuring sample treatments, dummy clinic details, and direct WhatsApp booking.",
};

export default function HomePage() {
  const clinic = getGenericClinicViewData();
  return <ClinicLandingPage clinic={clinic} />;
}
