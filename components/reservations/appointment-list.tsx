"use client";

import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { Clock } from "lucide-react";

interface AppointmentListProps {
  date?: Date;
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export const appointments = [
  {
    id: "1",
    time: "09:00 AM",
    duration: "1 hour",
    patient: {
      name: "Emma Wilson",
      problem: "Tooth cleaning and check-up"
    },
    status: "confirmed"
  },
  {
    id: "2",
    time: "10:30 AM",
    duration: "45 min",
    patient: {
      name: "Michael Chen",
      problem: "Root canal treatment"
    },
    status: "scheduled"
  },
  {
    id: "3",
    time: "02:00 PM",
    duration: "30 min",
    patient: {
      name: "Sarah Johnson",
      problem: "Follow-up consultation"
    },
    status: "completed"
  }
];

export function AppointmentList({ date, selectedId, onSelect }: AppointmentListProps) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-semibold text-lg">
          Appointments for {date ? format(date, 'MMMM d, yyyy') : 'Today'}
        </h3>
      </div>

      <div className="space-y-3">
        {appointments.map((appointment) => (
          <Card
            key={appointment.id}
            className={cn(
              "p-4 cursor-pointer transition-colors",
              selectedId === appointment.id
                ? "border-blue-500 bg-blue-50"
                : "hover:border-gray-400"
            )}
            tabIndex={0}
            role="button"
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                onSelect(appointment.id);
              }
            }}
            onClick={() => onSelect(appointment.id)}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-4">
                <Avatar className="h-9 w-9 items-center justify-center bg-blue-50 text-blue-800">{appointment.patient.name.charAt(0)}</Avatar>
                <div>
                  <h4 className="font-medium">{appointment.patient.name}</h4>
                  <p className="text-sm text-muted-foreground">
                    {appointment.patient.problem}
                  </p>
                </div>
              </div>
              <Badge
                variant={
                  appointment.status === "confirmed"
                    ? "default"
                    : appointment.status === "completed"
                    ? "success"
                    : "secondary"
                }
              >
                {appointment.status}
              </Badge>
            </div>
            <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {appointment.time}
              </div>
              <div>Duration: {appointment.duration}</div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}