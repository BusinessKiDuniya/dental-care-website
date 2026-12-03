"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { TREATMENTS } from "@/lib/data";
import { buildWhatsAppBookingUrl } from "@/lib/phone";
import { useClinicContext } from "@/components/ui/app/ClinicContext";
import { z } from "zod";
import { MessageCircle } from "lucide-react";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  phone: z.string().trim().regex(/^[6-9]\d{9}$|^\+?[0-9\s-]{8,16}$/, "Enter a valid phone number"),
  email: z.string().trim().email("Enter a valid email").max(120).optional().or(z.literal("")),
  treatment: z.string().min(1, "Please pick a treatment"),
  date: z.string().min(1, "Please pick a date"),
  time: z.string().min(1, "Please pick a time"),
  notes: z.string().max(400).optional(),
});

export function AppointmentForm({ compact = false }: { compact?: boolean }) {
  const clinicCtx = useClinicContext();
  const [form, setForm] = useState({
    name: "", phone: "", email: "", treatment: "", date: "", time: "", notes: "",
  });

  const update = (k: string, v: string) => setForm((s) => ({ ...s, [k]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form");
      return;
    }

    const treatmentName =
      TREATMENTS.find((t) => t.slug === parsed.data.treatment)?.name ?? parsed.data.treatment;

    const waUrl = buildWhatsAppBookingUrl({
      clinicName: clinicCtx.name,
      waDigits: clinicCtx.waDigits,
      name: parsed.data.name,
      phone: parsed.data.phone,
      treatment: treatmentName,
      date: parsed.data.date,
      timeSlot: parsed.data.time,
      email: parsed.data.email || undefined,
      notes: parsed.data.notes || undefined,
    });

    window.open(waUrl, "_blank", "noopener,noreferrer");
    toast.success("Opening WhatsApp with your appointment details!");
    setForm({ name: "", phone: "", email: "", treatment: "", date: "", time: "", notes: "" });
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <form onSubmit={submit} className="grid gap-4" aria-label="Book an appointment">
      <div className={compact ? "grid gap-4 sm:grid-cols-2" : "grid gap-4 md:grid-cols-2"}>
        <div className="grid gap-1.5">
          <Label htmlFor="name">Full name</Label>
          <Input id="name" value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="Your name" autoComplete="name" required />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="10-digit mobile" autoComplete="tel" required />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="email">Email (optional)</Label>
          <Input id="email" type="email" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="you@example.com" autoComplete="email" />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="treatment">Treatment</Label>
          <Select value={form.treatment} onValueChange={(v) => update("treatment", v)}>
            <SelectTrigger id="treatment"><SelectValue placeholder="Pick a treatment" /></SelectTrigger>
            <SelectContent>
              {TREATMENTS.map((t) => (<SelectItem key={t.slug} value={t.slug}>{t.name}</SelectItem>))}
            </SelectContent>
          </Select>
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="date">Date</Label>
          <Input id="date" type="date" min={today} value={form.date} onChange={(e) => update("date", e.target.value)} required />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="time">Time</Label>
          <Select value={form.time} onValueChange={(v) => update("time", v)}>
            <SelectTrigger id="time"><SelectValue placeholder="Pick a time" /></SelectTrigger>
            <SelectContent>
              {["09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM", "06:00 PM", "07:00 PM"].map((t) => (
                <SelectItem key={t} value={t}>{t}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {!compact && (
        <div className="grid gap-1.5">
          <Label htmlFor="notes">Anything we should know? (optional)</Label>
          <Textarea id="notes" rows={3} value={form.notes} onChange={(e) => update("notes", e.target.value)} placeholder="Sensitive teeth, prior treatment, etc." />
        </div>
      )}

      <Button type="submit" className="h-11 rounded-full bg-[#0C6E62] text-white shadow-glow hover:bg-[#09584E]">
        <MessageCircle className="mr-2 size-4" />
        Book via WhatsApp
      </Button>
      <p className="text-center text-xs text-muted-foreground">Sends your booking details directly on WhatsApp. No advance payment needed.</p>
    </form>
  );
}

export default AppointmentForm;
