"use client";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { appointments } from "./appointment-list";
import { Separator } from "@/components/ui/separator";
import { FileText, X } from "lucide-react";

interface AppointmentDetailsProps {
  appointmentId: string | null;
  onClose: () => void;
}

export function AppointmentDetails({
  appointmentId,
  onClose,
}: AppointmentDetailsProps) {
  const selected = appointments.find((item) => item.id === appointmentId);
  if (!selected) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <FileText className="h-12 w-12 text-gray-400 mb-4" />
        <h3 className="font-medium text-lg mb-2">No Appointment Selected</h3>
        <p className="text-sm text-muted-foreground">
          Select an appointment to view details
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-semibold text-lg">Appointment Details</h3>
        <Button aria-label="Close appointment" variant="ghost" size="icon" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="space-y-4">
        <div>
          <Label className="text-muted-foreground">Patient</Label>
          <p>{selected.patient.name}</p>
        </div>
        <Separator />
        <div>
          <Label className="text-muted-foreground">Appointment</Label>
          <p>{selected.time} · {selected.duration}</p>
          <p>{selected.patient.problem}</p>
        </div>
      </div>
    </div>
  );
}
