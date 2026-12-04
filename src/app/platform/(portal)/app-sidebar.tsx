"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Building2,
  CreditCard,
  Dumbbell,
  FileClock,
  LayoutDashboard,
  Layers3,
  MapPin,
  ReceiptText,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar";

const groups = [
  {
    label: "Workspace",
    items: [
      { slug: "dashboard", label: "Overview", icon: LayoutDashboard },
      { slug: "tenants", label: "Tenants", icon: Building2 },
      { slug: "branches", label: "Branches", icon: MapPin },
      { slug: "tenant-users", label: "Tenant Users", icon: Users },
      { slug: "tenant-roles", label: "Tenant Roles", icon: ShieldCheck },
    ],
  },
  {
    label: "Billing",
    items: [
      { slug: "saas-plans", label: "SaaS Plans", icon: Layers3 },
      { slug: "subscriptions", label: "Subscriptions", icon: CreditCard },
      { slug: "subscription-payments", label: "Payments", icon: ReceiptText },
    ],
  },
  {
    label: "Administration",
    items: [
      { slug: "platform-users", label: "Platform Users", icon: Users },
      { slug: "platform-roles", label: "Platform Roles", icon: ShieldCheck },
      { slug: "audit-logs", label: "Audit Logs", icon: FileClock },
    ],
  },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarHeader className="gap-4 px-3 py-3 group-data-[collapsible=icon]:gap-0 group-data-[collapsible=icon]:p-2">
        <Link
          href="/platform/dashboard"
          aria-label="GymSaaS platform dashboard"
          className="flex items-center gap-3 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring group-data-[collapsible=icon]:justify-center"
        >
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-primary text-brand-foreground group-data-[collapsible=icon]:size-8">
            <Dumbbell className="size-5" />
          </span>
          <span className="truncate text-lg font-bold tracking-tight group-data-[collapsible=icon]:hidden">
            GymSaaS<span className="text-brand-accent">.</span>
          </span>
        </Link>
        <div className="flex h-11 items-center gap-2 rounded-lg border border-sidebar-border bg-brand-elevated px-3 text-sm group-data-[collapsible=icon]:hidden">
          <ShieldCheck className="size-4 shrink-0 text-brand-accent" />
          <span className="group-data-[collapsible=icon]:hidden">Platform</span>
        </div>
      </SidebarHeader>
      <SidebarContent className="portal-scroll px-2 group-data-[collapsible=icon]:overflow-y-auto group-data-[collapsible=icon]:px-0">
        {groups.map((group) => (
          <SidebarGroup
            key={group.label}
            className="group-data-[collapsible=icon]:py-1"
          >
            <SidebarGroupLabel className="mb-2 uppercase tracking-wider text-muted-foreground group-data-[collapsible=icon]:hidden">
              {group.label}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="gap-1">
                {group.items.map(({ slug, label, icon: Icon }) => {
                  const href = `/platform/${slug}`;
                  return (
                    <SidebarMenuItem key={slug}>
                      <SidebarMenuButton
                        render={<Link href={href} />}
                        isActive={pathname === href}
                        tooltip={label}
                        className="h-10 text-muted-foreground data-active:bg-brand-selected data-active:text-brand-foreground hover:text-foreground"
                      >
                        <Icon className="size-4" />
                        <span>{label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter className="px-3 pb-3 group-data-[collapsible=icon]:p-2">
        <SidebarSeparator className="mx-0 mb-2 group-data-[collapsible=icon]:mb-1" />
        <div className="flex items-center gap-3 py-2 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:py-1">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-selected text-xs">
            SO
          </span>
          <span className="min-w-0 group-data-[collapsible=icon]:hidden">
            <span className="block truncate text-sm font-medium">
              SaaS Owner
            </span>
            <span className="block truncate text-xs text-muted-foreground">
              Administrator
            </span>
          </span>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
