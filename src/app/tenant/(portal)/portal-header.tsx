"use client";

import { usePathname } from "next/navigation";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { tenantPages } from "./navigation";

export function PortalHeader() {
  const pathname = usePathname();
  const slug = pathname.split("/").at(-1);
  const page = tenantPages.find((item) => item.slug === slug);

  return (
    <header className="flex h-16 shrink-0 items-center gap-3 border-b border-border px-4 text-sm md:px-6">
      <SidebarTrigger aria-label="Toggle sidebar" />
      <span className="text-muted-foreground">Business</span>
      <span className="text-muted-foreground">/</span>
      <span className="font-medium">{page?.title}</span>
    </header>
  );
}
