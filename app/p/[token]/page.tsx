import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClinicLandingPage } from "@/components/ui/app/ClinicLandingPage";
import {
  getClinicByToken,
  mapRawClinicToViewData,
} from "@/lib/clinic-mockups";

type PageProps = {
  params: Promise<{ token: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { token } = await params;
  const clinic = getClinicByToken(token);

  if (!clinic) {
    return {
      title: "Private Preview",
      robots: {
        index: false,
        follow: false,
        nocache: true,
      },
    };
  }

  return {
    title: `${clinic.name} | Clinic Preview`,
    description: clinic.description,
    robots: {
      index: false,
      follow: false,
      nocache: true,
      googleBot: {
        index: false,
        follow: false,
        noimageindex: true,
      },
    },
  };
}

export default async function PrivateMockupPage({ params }: PageProps) {
  const { token } = await params;
  const clinic = getClinicByToken(token);

  if (!clinic) {
    notFound();
  }

  const viewData = mapRawClinicToViewData(clinic);
  return <ClinicLandingPage clinic={viewData} />;
}
