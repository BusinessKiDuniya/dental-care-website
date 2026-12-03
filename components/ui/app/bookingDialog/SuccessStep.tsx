"use client";

import { CheckCircle2, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DialogTitle } from "@/components/ui/dialog";
import { treatmentLabel } from "@/lib/schemas/booking";

interface SuccessStepProps {
  firstName: string;
  clinicName: string;
  treatment: string;
  date: string;
  timeSlot: string;
  whatsappUrl: string;
  onClose: () => void;
}

export function SuccessStep({
  firstName,
  clinicName,
  treatment,
  date,
  timeSlot,
  whatsappUrl,
  onClose,
}: SuccessStepProps) {
  return (
    <div className="flex flex-col items-center py-6 text-center">
      <DialogTitle className="sr-only">WhatsApp booking ready</DialogTitle>
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-mint bg-mint/30">
        <CheckCircle2 className="h-8 w-8 text-primary" />
      </div>
      <h2 className="mb-2 font-display text-2xl text-foreground">
        Almost done, {firstName}!
      </h2>
      <p className="mb-6 max-w-xs text-sm leading-relaxed text-muted-foreground">
        Your request for <span className="font-medium text-foreground">{treatmentLabel(treatment)}</span> on{" "}
        <span className="font-medium text-foreground">{date}</span> at{" "}
        <span className="font-medium text-foreground">{timeSlot}</span> is ready to send to{" "}
        <span className="font-medium text-foreground">{clinicName}</span> on WhatsApp.
      </p>
      <div className="flex w-full max-w-xs flex-col gap-2.5">
        <Button asChild className="h-11 w-full rounded-full bg-[#0C6E62] text-white hover:bg-[#09584E]">
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="mr-2 h-4 w-4" />
            Open WhatsApp Chat
          </a>
        </Button>
        <Button variant="outline" onClick={onClose} className="w-full rounded-full">
          Close
        </Button>
      </div>
    </div>
  );
}
