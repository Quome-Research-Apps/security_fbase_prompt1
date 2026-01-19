import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react";
import { recentInvoices } from "@/lib/data";
import type { InvoiceStatus } from "@/lib/types";

const statusVariantMap: Record<InvoiceStatus, React.ComponentProps<typeof Badge>['variant']> = {
    'Paid': 'secondary',
    'Overdue': 'destructive',
    'Sent': 'default',
    'Draft': 'outline',
};

const statusCustomClasses: Record<InvoiceStatus, string> = {
    'Paid': 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/40 dark:text-green-300 dark:border-green-800/60 hover:bg-green-100/80',
    'Overdue': '', // Uses destructive variant
    'Sent': '', // Uses default variant
    'Draft': '', // Uses outline variant
}


export function RecentInvoicesTable() {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Recent Invoices</CardTitle>
                    <CardDescription>A list of your firm's most recent invoices.</CardDescription>
                </div>
                <Button variant="outline" size="sm">View All</Button>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Invoice ID</TableHead>
                            <TableHead className="hidden sm:table-cell">Client</TableHead>
                            <TableHead className="hidden md:table-cell">Case</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                            <TableHead>
                                <span className="sr-only">Actions</span>
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {recentInvoices.map((invoice) => (
                            <TableRow key={invoice.id}>
                                <TableCell className="font-medium">{invoice.id}</TableCell>
                                <TableCell className="hidden sm:table-cell">{invoice.clientName}</TableCell>
                                <TableCell className="hidden md:table-cell">{invoice.caseName}</TableCell>
                                <TableCell>
                                    <Badge variant={statusVariantMap[invoice.status]} className={statusCustomClasses[invoice.status]}>
                                        {invoice.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right font-mono">${invoice.amount.toFixed(2)}</TableCell>
                                <TableCell className="text-right">
                                  <DropdownMenu>
                                      <DropdownMenuTrigger asChild>
                                          <Button variant="ghost" size="icon" className="h-8 w-8">
                                              <MoreHorizontal className="h-4 w-4" />
                                          </Button>
                                      </DropdownMenuTrigger>
                                      <DropdownMenuContent align="end">
                                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                          <DropdownMenuItem>View Invoice</DropdownMenuItem>
                                          <DropdownMenuItem>Mark as Paid</DropdownMenuItem>
                                          <DropdownMenuItem className="text-destructive focus:bg-destructive/10 focus:text-destructive">Delete</DropdownMenuItem>
                                      </DropdownMenuContent>
                                  </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
