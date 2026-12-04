import { notFound } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { TenantDashboard } from "../dashboard";
import { tenantPages } from "../navigation";
import { sampleContent } from "../sample-content";

export function generateStaticParams() {
  return tenantPages.map(({ slug }) => ({ section: slug }));
}

export default async function TenantPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const page = tenantPages.find(({ slug }) => slug === section);

  if (!page) notFound();
  if (section === "dashboard") return <TenantDashboard />;

  const content = sampleContent[section];

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{page.title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{content.description}</p>
      </div>
      <p className="text-xs text-muted-foreground">Sample data</p>
      <div className="grid gap-4 md:grid-cols-3">
        {content.metrics.map((metric) => (
          <Card key={metric.label} className="bg-brand-surface ring-brand-border">
            <CardHeader>
              <CardDescription>{metric.label}</CardDescription>
              <CardTitle className="text-2xl">{metric.value}</CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>
      <Card className="bg-brand-surface ring-brand-border">
        <CardHeader>
          <CardTitle>Recent records</CardTitle>
          <CardDescription>Example entries for this module.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                {content.columns.map((column) => <TableHead key={column}>{column}</TableHead>)}
              </TableRow>
            </TableHeader>
            <TableBody>
              {content.rows.map((row) => (
                <TableRow key={row.join("-")}>
                  {row.map((cell, index) => <TableCell key={`${index}-${cell}`}>{cell}</TableCell>)}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
