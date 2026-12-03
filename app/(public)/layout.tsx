import { Header } from "@/components/ui/app/Header";
import { Footer } from "@/components/ui/app/Footer";
import { FloatingActions } from "@/components/ui/app/FloatingActions";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <FloatingActions />
    </>
  );
}
