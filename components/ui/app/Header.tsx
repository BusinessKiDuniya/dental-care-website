"use client";

import { useEffect, useState } from "react";
import { Menu, Phone, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetHeader,
} from "@/components/ui/sheet";
import { CLINIC, NAV_LINKS } from "@/lib/data";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookingDialog } from "./bookingDialog";
import { useClinicContext } from "./ClinicContext";

const MOCKUP_NAV_LINKS = [
  { to: "#services", label: "Treatments" },
  { to: "#why-us", label: "Why Us" },
  { to: "#doctors", label: "Doctors" },
  { to: "#reviews", label: "Stories" },
  { to: "#faq", label: "FAQs" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const clinic = useClinicContext();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = clinic.isPrivateMockup
    ? MOCKUP_NAV_LINKS
    : NAV_LINKS.slice(0, 7);

  const mobileLinks = clinic.isPrivateMockup ? MOCKUP_NAV_LINKS : NAV_LINKS;
  const homeHref = clinic.isPrivateMockup ? "#top" : "/";
  const brandName = clinic.isPrivateMockup ? clinic.name : CLINIC.shortName;

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled ? "glass shadow-soft" : "bg-background/85 backdrop-blur-sm",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 lg:px-8">
        <Link
          href={homeHref}
          className="flex min-w-0 items-center gap-2 font-display text-lg font-bold tracking-tight sm:text-xl"
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-xl gradient-primary text-primary-foreground shadow-glow">
            <Sparkles className="size-5" />
          </span>
          <span className="truncate text-foreground">{brandName}</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {links.map((link) => (
            <Link
              key={link.to}
              href={link.to}
              className={cn(
                "rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
                !clinic.isPrivateMockup && pathname === link.to
                  ? "bg-primary/10 text-primary"
                  : "text-foreground/80 hover:bg-secondary hover:text-foreground",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={clinic.telHref}
            className="hidden items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:text-primary md:inline-flex"
          >
            <Phone className="size-4 text-primary" />
            {clinic.phoneDisplay}
          </a>

          <BookingDialog>
            <Button className="hidden bg-primary text-primary-foreground shadow-soft hover:bg-primary/90 sm:inline-flex">
              Book Appointment
            </Button>
          </BookingDialog>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="min-h-11 min-w-11 lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>

            <SheetContent side="right" className="w-[88%] overflow-y-auto sm:w-96">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2 font-display">
                  <span className="grid size-8 place-items-center rounded-lg gradient-primary text-primary-foreground">
                    <Sparkles className="size-4" />
                  </span>
                  <span className="truncate">{brandName}</span>
                </SheetTitle>
              </SheetHeader>

              <nav className="mt-6 flex flex-col gap-1" aria-label="Mobile">
                {mobileLinks.map((link) => (
                  <Link
                    key={link.to}
                    href={link.to}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "rounded-xl px-3 py-2.5 text-base font-medium transition-colors",
                      !clinic.isPrivateMockup && pathname === link.to
                        ? "bg-primary/10 text-primary"
                        : "text-foreground/85 hover:bg-secondary",
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              <div className="mt-6 space-y-2.5 border-t border-border px-2 pt-6">
                <BookingDialog>
                  <Button
                    className="h-11 w-full rounded-full"
                    onClick={() => setOpen(false)}
                  >
                    Book Appointment
                  </Button>
                </BookingDialog>

                <a
                  href={clinic.telHref}
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground"
                >
                  <Phone className="size-4 text-primary" />
                  Call {clinic.phoneDisplay}
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
