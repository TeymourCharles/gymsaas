import { notFound } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { platformPages } from "../navigation";
import { sampleContent } from "../sample-content";
import { Dashboard } from "../dashboard";

export function generateStaticParams() {
  return platformPages.map(({ slug }) => ({ section: slug }));
}

export default async function PlatformPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const page = platformPages.find(({ slug }) => slug === section);

  if (!page) notFound();
  if (section === "dashboard") return <Dashboard />;
  const content = sampleContent[section];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">{page.title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{content.description}</p>
      </div>
      <p className="text-xs text-muted-foreground">Sample data</p>
      <div className="grid gap-4 md:grid-cols-3">
        {content.metrics.map((metric) => (
          <Card key={metric.label}>
            <CardHeader>
              <CardDescription>{metric.label}</CardDescription>
              <CardTitle className="text-2xl">{metric.value}</CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Recent records</CardTitle>
          <CardDescription>Example entries for this module.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                {content.columns.map((column) => (
                  <TableHead key={column}>{column}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {content.rows.map((row) => (
                <TableRow key={row.join("-")}>
                  {row.map((cell, index) => (
                    <TableCell key={`${index}-${cell}`}>{cell}</TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
