export type Kpi = {
  label: string;
  value: string;
  change: string;
  changeType: 'increase' | 'decrease';
  description: string;
};

export type BillableHours = {
  date: string;
  billable: number;
  nonBillable: number;
};

export type InvoiceStatus = 'Draft' | 'Sent' | 'Paid' | 'Overdue';

export type Invoice = {
  id: string;
  clientName: string;
  caseName: string;
  amount: number;
  dueDate: string;
  status: InvoiceStatus;
};

export type ActiveTimer = {
  id: string;
  caseName: string;
  clientName: string;
  elapsedTime: string;
};
