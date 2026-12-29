"use client";

import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface DentistScheduleProps {
  className?: string;
}

const dentists = [
  {
    name: "Dr. Sarah Smith",

    status: "available",
    appointments: 5
  },
  {
    name: "Dr. Michael Johnson",

    status: "busy",
    appointments: 8
  },
  {
    name: "Dr. Emily Williams",

    status: "available",
    appointments: 3
  }
];

export function DentistSchedule({ className }: DentistScheduleProps) {
  return (
    <div className={cn("space-y-4", className)}>
      <h3 className="font-semibold">Dentists Available</h3>
      <div className="space-y-3">
        {dentists.map((dentist) => (
          <div
            key={dentist.name}
            className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50"
          >
            <div className="flex items-center gap-3">
              <Avatar className="h-9 w-9 items-center justify-center bg-blue-50 text-blue-800">{dentist.name.charAt(0)}</Avatar>
              <div>
                <p className="text-sm font-medium">{dentist.name}</p>
                <p className="text-xs text-muted-foreground">
                  {dentist.appointments} appointments today
                </p>
              </div>
            </div>
            <Badge
              variant={dentist.status === "available" ? "success" : "secondary"}
            >
              {dentist.status}
            </Badge>
          </div>
        ))}
      </div>
    </div>
  );
}