import { KpiCards } from './_components/kpi-cards';
import { BillableHoursChart } from './_components/billable-hours-chart';
import { RecentInvoicesTable } from './_components/recent-invoices-table';
import { ActiveTimers } from './_components/active-timers';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, Admin. Here's your firm's overview.</p>
        </div>
        <div className="flex items-center gap-2">
            <Button>
                <PlusCircle className="mr-2 h-4 w-4" /> Start New Timer
            </Button>
            <Button variant="outline">Create Invoice</Button>
        </div>
      </div>
      
      <KpiCards />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <BillableHoursChart />
        </div>
        <div className="lg:col-span-2">
          <ActiveTimers />
        </div>
      </div>

      <div>
        <RecentInvoicesTable />
      </div>

    </div>
  );
}
