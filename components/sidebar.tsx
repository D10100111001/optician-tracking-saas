"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const path = usePathname().replace(/\/$/, "") || "/dashboard";
  return (
    <aside className="border-b bg-white p-3 md:w-52 md:border-r md:p-5">
      <div className="mb-3 flex items-center justify-between md:block">
        <strong className="text-xl tracking-tight">Zendenta</strong>
        <p className="text-sm text-muted-foreground">Read-only records</p>
      </div>
      <nav className="flex justify-between gap-1 md:flex-col" aria-label="Clinic">
        {["Dashboard", "Reservations", "Patients"].map((name) => {
          const href = "/" + name.toLowerCase();
          const active = path === href || path.startsWith(href + "/");
          return <Link key={href} href={href} aria-current={active ? "page" : undefined}
            className={cn("rounded-lg px-2 py-3 text-sm font-medium hover:bg-gray-100",
              active && "bg-blue-50 text-blue-800")}>{name}</Link>;
        })}
      </nav>
    </aside>
  );
}
