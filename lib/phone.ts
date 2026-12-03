export const DEFAULT_PHONE = "8384067060";
export const DEFAULT_WHATSAPP_DIGITS = "918384067060";

/**
 * Normalize an Indian or international phone string to E.164-like digits for wa.me
 * and a clean display/tel string. Falls back to the studio's single number when empty
 * or a known placeholder.
 */
export function resolveSingleContact(rawPhone?: string | null, rawWhatsapp?: string | null) {
  const candidate = [rawWhatsapp, rawPhone]
    .map((v) => (v ?? "").trim())
    .find((v) => v.length >= 7 && v !== "9876543210");

  if (!candidate || candidate.replace(/\D/g, "").endsWith("8384067060")) {
    return {
      display: DEFAULT_PHONE,
      telHref: `tel:+${DEFAULT_WHATSAPP_DIGITS}`,
      waDigits: DEFAULT_WHATSAPP_DIGITS,
      waHref: `https://wa.me/${DEFAULT_WHATSAPP_DIGITS}`,
      isClinicDirect: false,
    };
  }

  const digitsOnly = candidate.replace(/\D/g, "");
  let normalizedDigits = digitsOnly;

  // 11-digit Indian number starting with 0 (e.g. 07838321002 -> 917838321002)
  if (digitsOnly.length === 11 && digitsOnly.startsWith("0")) {
    normalizedDigits = `91${digitsOnly.slice(1)}`;
  } else if (digitsOnly.length === 10) {
    // 10-digit Indian mobile number
    normalizedDigits = `91${digitsOnly}`;
  }

  const display =
    normalizedDigits.startsWith("91") && normalizedDigits.length === 12
      ? `+91 ${normalizedDigits.slice(2, 7)} ${normalizedDigits.slice(7)}`
      : candidate;

  return {
    display,
    telHref: `tel:+${normalizedDigits}`,
    waDigits: normalizedDigits,
    waHref: `https://wa.me/${normalizedDigits}`,
    isClinicDirect: true,
  };
}

export interface WhatsAppBookingParams {
  clinicName: string;
  waDigits: string;
  name: string;
  phone: string;
  treatment: string;
  date: string;
  timeSlot: string;
  email?: string;
  notes?: string;
}

export function buildWhatsAppBookingUrl(params: WhatsAppBookingParams): string {
  const lines = [
    `Hello ${params.clinicName},`,
    "",
    "I would like to book a dental appointment:",
    `• Name: ${params.name}`,
    `• Phone: ${params.phone}`,
    `• Treatment: ${params.treatment}`,
    `• Preferred Date: ${params.date}`,
    `• Preferred Time: ${params.timeSlot}`,
  ];

  if (params.email) {
    lines.push(`• Email: ${params.email}`);
  }
  if (params.notes) {
    lines.push(`• Notes: ${params.notes}`);
  }

  return `https://wa.me/${params.waDigits}?text=${encodeURIComponent(lines.join("\n"))}`;
}
