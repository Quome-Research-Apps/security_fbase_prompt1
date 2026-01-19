import type { Kpi, BillableHours, Invoice, ActiveTimer } from './types';

export const kpis: Kpi[] = [
  {
    label: "Total Billed Hours",
    value: "1,234.5",
    change: "+12.5%",
    changeType: "increase",
    description: "from last month",
  },
  {
    label: "Total Revenue",
    value: "$456,789",
    change: "+8.2%",
    changeType: "increase",
    description: "from last month",
  },
  {
    label: "Client Profitability",
    value: "82%",
    change: "-1.5%",
    changeType: "decrease",
    description: "from last month",
  },
    {
    label: "Billable Efficiency",
    value: "91%",
    change: "+2.1%",
    changeType: "increase",
    description: "from last month",
  },
];

export const billableHoursData: BillableHours[] = [
  { date: 'Jan', billable: 186, nonBillable: 80 },
  { date: 'Feb', billable: 305, nonBillable: 200 },
  { date: 'Mar', billable: 237, nonBillable: 120 },
  { date: 'Apr', billable: 73, nonBillable: 190 },
  { date: 'May', billable: 209, nonBillable: 130 },
  { date: 'Jun', billable: 214, nonBillable: 140 },
];


export const recentInvoices: Invoice[] = [
    { id: "INV-001", clientName: "Innovate Corp", caseName: "IC-2023-001", amount: 2500.00, dueDate: "2023-10-25", status: "Paid" },
    { id: "INV-002", clientName: "Solutions Inc.", caseName: "SI-2023-005", amount: 1500.75, dueDate: "2023-10-28", status: "Sent" },
    { id: "INV-003", clientName: "Synergy LLC", caseName: "SY-2023-002", amount: 350.00, dueDate: "2023-11-01", status: "Draft" },
    { id: "INV-004", clientName: "Tech Giants", caseName: "TG-2023-010", amount: 7200.50, dueDate: "2023-09-15", status: "Overdue" },
    { id: "INV-005", clientName: "Innovate Corp", caseName: "IC-2023-002", amount: 1800.00, dueDate: "2023-11-10", status: "Sent" },
];

export const activeTimers: ActiveTimer[] = [
    { id: "TMR-001", caseName: "SI-2023-005 Contract Review", clientName: "Solutions Inc.", elapsedTime: "01:23:45" },
    { id: "TMR-002", caseName: "TG-2023-010 Deposition Prep", clientName: "Tech Giants", elapsedTime: "00:45:12" },
];
