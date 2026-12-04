"use client";

import Link from "next/link";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { CalendarCheck, CreditCard, Users, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const monthlyRevenue = [
  { month: "Jul", amount: 42000 },
  { month: "Aug", amount: 49000 },
  { month: "Sep", amount: 58000 },
  { month: "Oct", amount: 55000 },
  { month: "Nov", amount: 72000 },
  { month: "Dec", amount: 84500 },
];

const chartConfig = {
  amount: { label: "Collections", color: "var(--brand-accent)" },
} satisfies ChartConfig;

const metrics = [
  { label: "Monthly collections", value: "₱84,500", detail: "+17.4% this month", icon: Wallet },
  { label: "Active members", value: "183", detail: "+18 this month", icon: Users },
  { label: "Visits today", value: "64", detail: "Across all branches", icon: CalendarCheck },
  { label: "Outstanding balances", value: "₱12,750", detail: "9 customers", icon: CreditCard },
];

const recentActivity = [
  { customer: "Alex Rivera", activity: "Membership renewed", detail: "Today, 9:20 AM" },
  { customer: "Jamie Cruz", activity: "Checked in", detail: "Today, 9:15 AM" },
  { customer: "Sam Lee", activity: "Payment received", detail: "Today, 8:55 AM" },
];

export function TenantDashboard() {
  return (
    <div className="mx-auto max-w-6xl space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
          <p className="mt-1 text-sm text-muted-foreground">Monitor your gym performance.</p>
        </div>
        <Button render={<Link href="/tenant/customers" />} nativeButton={false} className="h-10 px-4">
          View customers
        </Button>
      </div>
      <p className="text-xs text-muted-foreground">Sample data</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {metrics.map(({ label, value, detail, icon: Icon }) => (
          <Card key={label} className="gap-0 bg-brand-surface py-0 ring-brand-border">
            <CardContent className="space-y-3 px-4 py-5">
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>{label}</span><Icon className="size-4" />
              </div>
              <div className="text-2xl font-semibold tracking-tight">{value}</div>
              <p className="text-sm text-muted-foreground">{detail}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card className="gap-4 bg-brand-surface ring-brand-border">
        <CardHeader className="flex flex-row items-start justify-between gap-3">
          <div>
            <CardTitle>Collections overview</CardTitle>
            <CardDescription>Membership payments over time</CardDescription>
          </div>
          <span className="rounded-md border border-border px-2 py-1 text-xs text-muted-foreground">6 months</span>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-64 w-full aspect-auto md:h-72">
            <AreaChart data={monthlyRevenue} margin={{ top: 12, right: 12, left: -16, bottom: 0 }}>
              <defs>
                <linearGradient id="tenantRevenueFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--brand-primary)" stopOpacity={0.38} />
                  <stop offset="100%" stopColor="var(--brand-primary)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke="var(--brand-border)" strokeDasharray="5 6" />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={12} />
              <YAxis tickLine={false} axisLine={false} tickFormatter={(value) => value === 0 ? "0" : `${value / 1000}k`} domain={[0, 100000]} ticks={[0, 25000, 50000, 75000, 100000]} />
              <ChartTooltip content={<ChartTooltipContent formatter={(value) => `₱${Number(value).toLocaleString()}`} />} />
              <Area type="monotone" dataKey="amount" stroke="var(--brand-accent)" strokeWidth={3} fill="url(#tenantRevenueFill)" dot={false} />
            </AreaChart>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card className="gap-0 overflow-hidden bg-brand-surface ring-brand-border">
        <CardHeader className="flex flex-row items-center justify-between border-b border-border pb-4">
          <CardTitle>Recent activity</CardTitle>
          <Link href="/tenant/attendance" className="text-sm text-brand-accent hover:underline">View all</Link>
        </CardHeader>
        <CardContent className="px-0">
          <Table>
            <TableHeader><TableRow><TableHead>Customer</TableHead><TableHead>Activity</TableHead><TableHead>When</TableHead></TableRow></TableHeader>
            <TableBody>
              {recentActivity.map((item) => (
                <TableRow key={item.customer} className="h-14">
                  <TableCell className="font-medium">{item.customer}</TableCell>
                  <TableCell>{item.activity}</TableCell>
                  <TableCell className="text-muted-foreground">{item.detail}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
