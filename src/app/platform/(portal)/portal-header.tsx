"use client";

import { usePathname } from "next/navigation";
import { Bell, Search } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { platformPages } from "./navigation";

export function PortalHeader() {
  const pathname = usePathname();
  const slug = pathname.split("/").at(-1);
  const page = platformPages.find((item) => item.slug === slug);

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-border px-4 md:px-6">
      <div className="flex items-center gap-3 text-sm">
        <SidebarTrigger aria-label="Toggle sidebar" />
        <span className="text-muted-foreground">Platform</span>
        <span className="text-muted-foreground">/</span>
        <span className="font-medium">{slug === "dashboard" ? "Overview" : page?.title}</span>
      </div>
      <div className="flex items-center gap-3 text-muted-foreground" aria-hidden="true">
        <Search className="size-4" />
        <Bell className="size-4" />
      </div>
    </header>
  );
}
