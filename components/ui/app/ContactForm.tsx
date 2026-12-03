"use client";

import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { MessageCircle } from "lucide-react";
import { useClinicContext } from "@/components/ui/app/ClinicContext";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.string().trim().email("Enter a valid email").max(120).optional().or(z.literal("")),
  phone: z.string().trim().min(8, "Enter a valid phone").max(16),
  message: z.string().trim().min(5, "Tell us a little more").max(1000),
});

export function ContactForm() {
  const clinicCtx = useClinicContext();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form");
      return;
    }

    const lines = [
      `Hello ${clinicCtx.name},`,
      "",
      `Name: ${parsed.data.name}`,
      `Phone: ${parsed.data.phone}`,
      parsed.data.email ? `Email: ${parsed.data.email}` : "",
      `Message: ${parsed.data.message}`,
    ].filter(Boolean);

    const waUrl = `https://wa.me/${clinicCtx.waDigits}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
    toast.success("Opening WhatsApp with your message!");
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <form onSubmit={submit} className="grid gap-4" aria-label="Contact form">
      <div className="grid gap-1.5">
        <label htmlFor="cname" className="text-sm font-medium">
          Name
        </label>
        <input
          id="cname"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
          className="rounded-md border border-border/60 bg-background px-3 py-2 outline-none"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-1.5">
          <label htmlFor="cphone" className="text-sm font-medium">
            Phone / WhatsApp
          </label>
          <input
            id="cphone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            required
            className="rounded-md border border-border/60 bg-background px-3 py-2 outline-none"
          />
        </div>
        <div className="grid gap-1.5">
          <label htmlFor="cemail" className="text-sm font-medium">
            Email (optional)
          </label>
          <input
            id="cemail"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="rounded-md border border-border/60 bg-background px-3 py-2 outline-none"
          />
        </div>
      </div>

      <div className="grid gap-1.5">
        <label htmlFor="cmsg" className="text-sm font-medium">
          Message
        </label>
        <textarea
          id="cmsg"
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          required
          className="rounded-md border border-border/60 bg-background px-3 py-2 outline-none"
        />
      </div>

      <button
        type="submit"
        className="inline-flex h-11 items-center justify-center rounded-full bg-[#0C6E62] px-5 py-2.5 font-medium text-white transition-colors hover:bg-[#09584E]"
      >
        <MessageCircle className="mr-2 size-4" /> Send on WhatsApp
      </button>
    </form>
  );
}
