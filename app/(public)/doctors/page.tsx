import type { Metadata } from "next";
import Doctors from "@/components/ui/app/doctorsPage";

export const metadata: Metadata = {
  title: "Our Doctors",
  description:
    "Meet the sample specialist profiles at Demo Dental Care — placeholder dental team cards for template demonstration.",
};

export default function DoctorsPage() {
  return <Doctors />;
}
