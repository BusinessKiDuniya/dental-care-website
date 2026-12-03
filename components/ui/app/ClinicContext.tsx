"use client";

import { createContext, useContext } from "react";
import { CLINIC, TREATMENTS } from "@/lib/data";
import { resolveSingleContact } from "@/lib/phone";
import type { ClinicHeaderInfo } from "@/lib/clinic-mockups";

const defaultContact = resolveSingleContact(CLINIC.phone, CLINIC.whatsapp);

export const DEFAULT_CLINIC_CONTEXT: ClinicHeaderInfo = {
  name: CLINIC.fullName,
  description: CLINIC.description,
  address: CLINIC.address,
  hours: CLINIC.hours,
  phoneDisplay: defaultContact.display,
  telHref: defaultContact.telHref,
  waDigits: defaultContact.waDigits,
  waHref: defaultContact.waHref,
  treatments: TREATMENTS.slice(0, 8).map((t) => ({ slug: t.slug, name: t.name })),
  isPrivateMockup: false,
};

const ClinicContext = createContext<ClinicHeaderInfo>(DEFAULT_CLINIC_CONTEXT);

export function ClinicProvider({
  value,
  children,
}: {
  value: ClinicHeaderInfo;
  children: React.ReactNode;
}) {
  return <ClinicContext.Provider value={value}>{children}</ClinicContext.Provider>;
}

export function useClinicContext(): ClinicHeaderInfo {
  return useContext(ClinicContext);
}
