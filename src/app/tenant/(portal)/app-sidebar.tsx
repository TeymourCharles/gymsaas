"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3, Building2, CalendarCheck, CreditCard, Dumbbell, FileClock,
  LayoutDashboard, MapPin, ScanLine, ShieldCheck, Users, Wallet,
  ClipboardList, Layers3, ReceiptText,
} from "lucide-react";
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent,
  SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton,
  SidebarMenuItem, SidebarSeparator,
} from "@/components/ui/sidebar";

const groups = [
  {
    label: "Overview",
    items: [{ slug: "dashboard", label: "Dashboard", icon: LayoutDashboard }],
  },
  {
    label: "Members",
    items: [
      { slug: "customers", label: "Customers", icon: Users },
      { slug: "membership-plans", label: "Membership Plans", icon: Layers3 },
      { slug: "memberships", label: "Memberships", icon: ClipboardList },
      { slug: "check-in", label: "Check-in / Check-out", icon: ScanLine },
      { slug: "attendance", label: "Attendance", icon: CalendarCheck },
    ],
  },
  {
    label: "Finance",
    items: [
      { slug: "payments", label: "Payments", icon: ReceiptText },
      { slug: "outstanding-balances", label: "Outstanding Balances", icon: Wallet },
      { slug: "payment-methods", label: "Payment Methods", icon: CreditCard },
      { slug: "subscription", label: "Subscription", icon: Layers3 },
    ],
  },
  {
    label: "Business",
    items: [
      { slug: "reports", label: "Reports", icon: BarChart3 },
      { slug: "branches", label: "Branches", icon: MapPin },
      { slug: "users", label: "Users", icon: Users },
      { slug: "roles", label: "Roles", icon: ShieldCheck },
      { slug: "audit-logs", label: "Audit Logs", icon: FileClock },
    ],
  },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarHeader className="gap-4 px-3 py-3 group-data-[collapsible=icon]:gap-0 group-data-[collapsible=icon]:p-2">
        <Link href="/tenant/dashboard" aria-label="GymSaaS business dashboard" className="flex items-center gap-3 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring group-data-[collapsible=icon]:justify-center">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-primary text-brand-foreground group-data-[collapsible=icon]:size-8">
            <Dumbbell className="size-5" />
          </span>
          <span className="truncate text-lg font-bold tracking-tight group-data-[collapsible=icon]:hidden">GymSaaS<span className="text-brand-accent">.</span></span>
        </Link>
        <div className="flex h-11 items-center gap-2 rounded-lg border border-sidebar-border bg-brand-elevated px-3 text-sm group-data-[collapsible=icon]:hidden">
          <Building2 className="size-4 shrink-0 text-brand-accent" />
          <span>Business</span>
        </div>
      </SidebarHeader>
      <SidebarContent className="portal-scroll px-2 group-data-[collapsible=icon]:overflow-y-auto group-data-[collapsible=icon]:px-0">
        {groups.map((group) => (
          <SidebarGroup key={group.label} className="group-data-[collapsible=icon]:py-1">
            <SidebarGroupLabel className="mb-2 uppercase tracking-wider text-muted-foreground group-data-[collapsible=icon]:hidden">
              {group.label}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="gap-1">
                {group.items.map(({ slug, label, icon: Icon }) => {
                  const href = `/tenant/${slug}`;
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
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-selected text-xs">BO</span>
          <span className="min-w-0 group-data-[collapsible=icon]:hidden">
            <span className="block truncate text-sm font-medium">Business Owner</span>
            <span className="block truncate text-xs text-muted-foreground">Gym account</span>
          </span>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
