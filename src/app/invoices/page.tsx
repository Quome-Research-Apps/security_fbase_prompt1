import { Card, CardContent } from "@/components/ui/card";
import { FileText } from "lucide-react";

export default function InvoicesPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline tracking-tight">Invoices</h1>
          <p className="text-muted-foreground">Manage your firm's invoices.</p>
        </div>
      </div>
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col items-center justify-center text-center py-24 border-2 border-dashed rounded-lg bg-muted/20">
            <FileText className="h-12 w-12 text-muted-foreground" />
            <h2 className="text-xl font-semibold mt-4">Invoices Page</h2>
            <p className="text-muted-foreground mt-2">This page is under construction.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
