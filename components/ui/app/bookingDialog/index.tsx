"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";

import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import {
  bookingSchema,
  BookingFormValues,
  treatmentLabel,
} from "@/lib/schemas/booking";
import { buildWhatsAppBookingUrl } from "@/lib/phone";
import { useClinicContext } from "@/components/ui/app/ClinicContext";
import { BookingFormStep } from "./BookingFormStep";
import { SuccessStep } from "./SuccessStep";

type Step = "form" | "success";

interface BookingDialogProps {
  note?: string;
  treatment?: string;
  clinicName?: string;
  waDigits?: string;
  children: React.ReactNode;
}

export function BookingDialog({
  note,
  treatment,
  clinicName,
  waDigits,
  children,
}: BookingDialogProps) {
  const clinicCtx = useClinicContext();
  const targetClinicName = clinicName ?? clinicCtx.name;
  const targetWaDigits = waDigits ?? clinicCtx.waDigits;

  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("form");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      treatment: treatment || "",
      timeSlot: "",
      notes: note || "",
    },
  });

  function reset() {
    setStep("form");
    setWhatsappUrl("");
    form.reset({
      name: "",
      email: "",
      phone: "",
      treatment: treatment || "",
      timeSlot: "",
      notes: note || "",
    });
  }

  function handleOpenChange(next: boolean) {
    setOpen(next);
    if (!next) setTimeout(reset, 200);
  }

  function handleFormSubmit(values: BookingFormValues) {
    const formattedDate = format(values.date, "EEE, d MMM yyyy");
    const url = buildWhatsAppBookingUrl({
      clinicName: targetClinicName,
      waDigits: targetWaDigits,
      name: values.name,
      phone: values.phone,
      treatment: treatmentLabel(values.treatment),
      date: formattedDate,
      timeSlot: values.timeSlot,
      email: values.email || undefined,
      notes: values.notes || undefined,
    });

    setWhatsappUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
    setStep("success");
  }

  const values = form.getValues();

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-h-[90vh] max-w-[96%] lg:w-130 overflow-y-auto rounded-3xl border border-border p-6 md:p-8">
        {step === "form" && (
          <BookingFormStep
            form={form}
            clinicName={targetClinicName}
            treatmentOptions={clinicCtx.treatments}
            onSubmit={handleFormSubmit}
          />
        )}

        {step === "success" && (
          <SuccessStep
            firstName={values.name.split(" ")[0]}
            clinicName={targetClinicName}
            treatment={values.treatment}
            date={values.date ? format(values.date, "EEE, d MMM yyyy") : ""}
            timeSlot={values.timeSlot}
            whatsappUrl={whatsappUrl}
            onClose={() => handleOpenChange(false)}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
