import type { Metadata } from "next";
import { BlogList } from "@/components/ui/app/BlogList";
import { PageHero } from "@/components/ui/app/PageHero";

export const metadata: Metadata = {
  title: "Dental Blog",
  description:
    "Sample oral health articles on root canals, clear aligners, implants, and kids dentistry at Demo Dental Care.",
};

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <PageHero
        eyebrow="Journal"
        title="Smart, simple dental knowledge"
        description="Sample educational summaries from Demo Dental Care covering everyday dental topics."
      />
      <BlogList />
    </div>
  );
}
