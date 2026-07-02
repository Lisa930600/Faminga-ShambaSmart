import Link from "next/link";
import { Download } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { farms, reports } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div>
        <Badge variant="accent">Reporting and analytics</Badge>
        <h1 className="mt-3 text-3xl font-semibold tracking-normal">Reports</h1>
        <p className="mt-2 text-muted-foreground">Export farm, NDVI, sensor, and recommendation reports.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Report library</CardTitle>
          <CardDescription>Generated reports can be exported through `/api/reports/export`.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Farm</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Generated</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reports.map((report) => {
                const farm = farms.find((candidate) => candidate.id === report.farmId);
                return (
                  <TableRow key={report.id}>
                    <TableCell>{report.title}</TableCell>
                    <TableCell>{farm?.name}</TableCell>
                    <TableCell>{report.type.replaceAll("_", " ")}</TableCell>
                    <TableCell>{formatDate(report.generatedAt)}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm" asChild>
                        <Link
                          href={`/api/reports/export?farmId=${report.farmId}&type=${report.type}&format=csv`}
                          className="inline-flex items-center gap-2 no-underline"
                        >
                          <Download className="h-4 w-4" />
                          CSV
                        </Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
