"use client";

import { motion } from "framer-motion";
import {
  Wallet,
  IndianRupee,
  TrendingUp,
  Receipt,
  MoreHorizontal,
  ArrowUpRight,
  ArrowDownRight,
  Download,
  Filter,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

// ===== ANIMATION =====
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] } },
};

// ===== KPI DATA =====
const kpis = [
  { title: "Accounts Receivable", value: "₹68.4L", icon: Wallet, color: "#3B82F6", sub: "₹12L overdue", subColor: "text-danger" },
  { title: "Accounts Payable", value: "₹31.2L", icon: IndianRupee, color: "#F59E0B", sub: "due next 30 days" },
  { title: "Monthly Revenue", value: "₹42.6L", icon: TrendingUp, color: "#10B981", sub: "+14% vs last month", subColor: "text-success" },
  { title: "GST Liability", value: "₹3.8L", icon: Receipt, color: "#7C6AF7", sub: "due May 20" },
];

// ===== CHART DATA =====
const chartData = [
  { name: "Jan", revenue: 3200000, expense: 2100000 },
  { name: "Feb", revenue: 3800000, expense: 2400000 },
  { name: "Mar", revenue: 4500000, expense: 2900000 },
  { name: "Apr", revenue: 4260000, expense: 2750000 },
  { name: "May", revenue: 1500000, expense: 950000 }, // Partial month
];

// ===== TABLE DATA =====
interface Invoice {
  id: string;
  entity: string;
  amount: string;
  date: string;
  status: "Paid" | "Pending" | "Overdue";
}

const receivables: Invoice[] = [
  { id: "INV-2401", entity: "Al-Futtaim Industries", amount: "₹18.5L", date: "15 May", status: "Pending" },
  { id: "INV-2402", entity: "Tata Projects Ltd", amount: "₹32.0L", date: "02 May", status: "Overdue" },
  { id: "INV-2403", entity: "Arab Contractors", amount: "₹8.2L", date: "28 Apr", status: "Paid" },
  { id: "INV-2404", entity: "Coteccons Group", amount: "₹9.7L", date: "20 May", status: "Pending" },
];

const payables: Invoice[] = [
  { id: "BILL-882", entity: "Jindal Steel & Power", amount: "₹12.4L", date: "10 May", status: "Pending" },
  { id: "BILL-883", entity: "SKF Bearings India", amount: "₹4.8L", date: "05 May", status: "Overdue" },
  { id: "BILL-884", entity: "Siemens Ltd", amount: "₹8.5L", date: "18 May", status: "Pending" },
  { id: "BILL-885", entity: "UltraTech Cement", amount: "₹5.5L", date: "01 May", status: "Paid" },
];

const statusStyles: Record<string, string> = {
  Paid: "bg-success-muted text-success",
  Pending: "bg-warning-muted text-warning",
  Overdue: "bg-danger-muted text-danger",
};

function DashCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div variants={itemVariants} className={cn("rounded-2xl border border-border bg-card p-5 dark:bg-card/80 dark:glass-card", className)}>
      {children}
    </motion.div>
  );
}

// Format currency for chart Y-axis
const formatYAxis = (tickItem: number) => {
  return `₹${(tickItem / 100000).toFixed(0)}L`;
};

// Custom Tooltip for Chart
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border border-border bg-card p-3 shadow-xl dark:bg-[#111118]/90 dark:backdrop-blur-md">
        <p className="mb-2 text-sm font-medium">{label}</p>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-success" />
            <p className="text-xs text-muted-foreground">Revenue: <span className="font-semibold text-foreground">₹{(payload[0].value / 100000).toFixed(2)}L</span></p>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-danger" />
            <p className="text-xs text-muted-foreground">Expense: <span className="font-semibold text-foreground">₹{(payload[1].value / 100000).toFixed(2)}L</span></p>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

export default function AccountsPage() {
  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      {/* KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <DashCard key={kpi.title}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-muted-foreground">{kpi.title}</p>
                  <p className="mt-1 text-2xl font-semibold tracking-tight">{kpi.value}</p>
                  <p className={cn("mt-0.5 text-[11px]", kpi.subColor || "text-muted-foreground")}>{kpi.sub}</p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ backgroundColor: `${kpi.color}15` }}>
                  <Icon className="h-5 w-5" style={{ color: kpi.color }} />
                </div>
              </div>
            </DashCard>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Accounts Receivable */}
        <DashCard className="p-0 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-border flex justify-between items-center bg-muted/10">
            <div className="flex items-center gap-2">
              <ArrowDownRight className="h-4 w-4 text-success" />
              <h3 className="font-semibold">Accounts Receivable (AR)</h3>
            </div>
            <Button variant="outline" size="sm" className="h-8 text-xs">View All</Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Invoice No</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Customer</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Amount</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Due Date</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {receivables.map((inv) => (
                  <tr key={inv.id} className={cn("border-b border-border/50 hover:bg-muted/20 transition-colors", inv.status === "Overdue" && "border-l-2 border-l-danger bg-danger/5")}>
                    <td className="px-4 py-3 text-sm font-medium">{inv.id}</td>
                    <td className="px-4 py-3 text-sm">{inv.entity}</td>
                    <td className="px-4 py-3 text-sm font-semibold">{inv.amount}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{inv.date}</td>
                    <td className="px-4 py-3">
                      <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium", statusStyles[inv.status])}>{inv.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DashCard>

        {/* Accounts Payable */}
        <DashCard className="p-0 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-border flex justify-between items-center bg-muted/10">
            <div className="flex items-center gap-2">
              <ArrowUpRight className="h-4 w-4 text-danger" />
              <h3 className="font-semibold">Accounts Payable (AP)</h3>
            </div>
            <Button variant="outline" size="sm" className="h-8 text-xs">View All</Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Bill No</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Vendor</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Amount</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Due Date</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {payables.map((bill) => (
                  <tr key={bill.id} className={cn("border-b border-border/50 hover:bg-muted/20 transition-colors", bill.status === "Overdue" && "border-l-2 border-l-danger bg-danger/5")}>
                    <td className="px-4 py-3 text-sm font-medium">{bill.id}</td>
                    <td className="px-4 py-3 text-sm">{bill.entity}</td>
                    <td className="px-4 py-3 text-sm font-semibold">{bill.amount}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{bill.date}</td>
                    <td className="px-4 py-3">
                      <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium", statusStyles[bill.status])}>{bill.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DashCard>
      </div>

      {/* Revenue vs Expense Chart */}
      <DashCard>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="font-semibold">Cash Flow: Revenue vs Expense</h3>
            <p className="text-xs text-muted-foreground mt-1">Monthly cash flow trends for the current fiscal year</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="h-8 gap-1.5"><Filter className="h-3 w-3" /> YTD</Button>
            <Button variant="outline" size="sm" className="h-8 gap-1.5"><Download className="h-3 w-3" /> Export</Button>
          </div>
        </div>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333333" opacity={0.2} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#888888" }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#888888" }} tickFormatter={formatYAxis} width={60} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" stroke="#10B981" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
              <Area type="monotone" dataKey="expense" stroke="#EF4444" strokeWidth={3} fillOpacity={1} fill="url(#colorExpense)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </DashCard>
    </motion.div>
  );
}
