import type { Metadata } from "next";
import { GalleryGrid } from "@/components/ui/app/GalleryGrid";
import { PageHero } from "@/components/ui/app/PageHero";

export const metadata: Metadata = {
  title: "Smile Gallery",
  description:
    "Sample smile gallery placeholders at Demo Dental Care — aligners, veneers, whitening, implants, and restorative care.",
};

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <PageHero
        eyebrow="Smile Gallery"
        title="Sample transformation placeholders"
        description="Dummy before-and-after layout cards illustrating orthodontic, cosmetic, and restorative dental workflows."
      />
      <GalleryGrid />
    </div>
  );
}
