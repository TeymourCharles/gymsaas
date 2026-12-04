"use client";

import Link from "next/link";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { Building2, CreditCard, MapPin, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const revenue = [
  { month: "Jul", amount: 4200 },
  { month: "Aug", amount: 9600 },
  { month: "Sep", amount: 13900 },
  { month: "Oct", amount: 20500 },
  { month: "Nov", amount: 24700 },
  { month: "Dec", amount: 28500 },
];

const chartConfig = {
  amount: { label: "Revenue", color: "var(--brand-accent)" },
} satisfies ChartConfig;

const metrics = [
  {
    label: "Monthly recurring revenue",
    value: "₱24,560",
    detail: "+12.5% this month",
    icon: Wallet,
  },
  {
    label: "Active tenants",
    value: "38",
    detail: "+5 this month",
    icon: Building2,
  },
  {
    label: "Total branches",
    value: "52",
    detail: "Across all businesses",
    icon: MapPin,
  },
  {
    label: "Active subscriptions",
    value: "36",
    detail: "94.7% of tenants",
    icon: CreditCard,
  },
];

const tenants = [
  { name: "Iron District", plan: "Starter", status: "Active" },
  { name: "Titan Fitness", plan: "Growth", status: "Active" },
  { name: "Core Strength", plan: "Starter", status: "Expired" },
  { name: "Forge Athletics", plan: "Business", status: "Active" },
];

export function Dashboard() {
  return (
    <div className="mx-auto max-w-6xl space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Overview</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Monitor your platform performance.
          </p>
        </div>
        <Button
          render={<Link href="/platform/tenants" />}
          nativeButton={false}
          className="h-10 px-4"
        >
          View tenants
        </Button>
      </div>

      <p className="text-xs text-muted-foreground">Sample data</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {metrics.map(({ label, value, detail, icon: Icon }) => (
          <Card key={label} className="gap-0 bg-brand-surface py-0">
            <CardContent className="space-y-3 px-4 py-5">
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>{label}</span>
                <Icon className="size-4" />
              </div>
              <div className="text-2xl font-semibold tracking-tight">
                {value}
              </div>
              <p className="text-sm text-muted-foreground">{detail}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="gap-4 bg-brand-surface">
        <CardHeader className="flex flex-row items-start justify-between gap-3">
          <div>
            <CardTitle>Revenue overview</CardTitle>
            <CardDescription>Subscription revenue over time</CardDescription>
          </div>
          <span className="rounded-md border border-border px-2 py-1 text-xs text-muted-foreground">
            6 months
          </span>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={chartConfig}
            className="h-64 w-full aspect-auto md:h-72"
          >
            <AreaChart
              data={revenue}
              margin={{ top: 12, right: 12, left: -16, bottom: 0 }}
            >
              <defs>
                <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="0%"
                    stopColor="var(--brand-primary)"
                    stopOpacity={0.38}
                  />
                  <stop
                    offset="100%"
                    stopColor="var(--brand-primary)"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>
              <CartesianGrid
                vertical={false}
                stroke="var(--brand-border)"
                strokeDasharray="5 6"
              />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickMargin={12}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) =>
                  value === 0 ? "0" : `${value / 1000}k`
                }
                domain={[0, 30000]}
                ticks={[0, 10000, 20000, 30000]}
              />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    formatter={(value) => `₱${Number(value).toLocaleString()}`}
                  />
                }
              />
              <Area
                type="monotone"
                dataKey="amount"
                stroke="var(--brand-accent)"
                strokeWidth={3}
                fill="url(#revenueFill)"
                dot={false}
              />
            </AreaChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card className="gap-0 overflow-hidden bg-brand-surface">
        <CardHeader className="flex flex-row items-center justify-between border-b border-border pb-4">
          <CardTitle>Recent tenants</CardTitle>
          <Link
            href="/platform/tenants"
            className="text-sm text-brand-accent hover:underline"
          >
            View all
          </Link>
        </CardHeader>
        <CardContent className="px-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Business</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tenants.map((tenant) => (
                <TableRow key={tenant.name} className="h-14">
                  <TableCell className="font-medium">{tenant.name}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {tenant.plan}
                  </TableCell>
                  <TableCell>
                    <span
                      className={
                        tenant.status === "Active"
                          ? "rounded-md bg-brand-selected px-2 py-1 text-xs text-brand-accent"
                          : "rounded-md bg-brand-elevated px-2 py-1 text-xs text-brand-muted-foreground"
                      }
                    >
                      {tenant.status}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
