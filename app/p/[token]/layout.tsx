import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Header } from "@/components/ui/app/Header";
import { Footer } from "@/components/ui/app/Footer";
import { FloatingActions } from "@/components/ui/app/FloatingActions";
import { ClinicProvider } from "@/components/ui/app/ClinicContext";
import {
  getClinicByToken,
  mapRawClinicToViewData,
  toHeaderInfo,
} from "@/lib/clinic-mockups";

type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{ token: string }>;
};

export const metadata: Metadata = {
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

export default async function PrivateMockupLayout({
  children,
  params,
}: LayoutProps) {
  const { token } = await params;
  const clinic = getClinicByToken(token);

  if (!clinic) {
    notFound();
  }

  const headerInfo = toHeaderInfo(mapRawClinicToViewData(clinic));

  return (
    <ClinicProvider value={headerInfo}>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <FloatingActions />
    </ClinicProvider>
  );
}
