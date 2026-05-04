"use client";

import { motion } from "framer-motion";
import {
  TrendingUp,
  Percent,
  Factory,
  Globe,
  BarChart4,
  Briefcase,
  Wrench,
  Users,
  LineChart,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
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
  { title: "Revenue (YTD)", value: "₹42.6L", icon: TrendingUp, color: "#10B981", sub: "+30.4% vs last year" },
  { title: "Gross Margin", value: "34.2%", icon: Percent, color: "#7C6AF7", sub: "target: 35.0%" },
  { title: "Production Efficiency", value: "86.4%", icon: Factory, color: "#3B82F6", sub: "OEE metric" },
  { title: "Export Share", value: "62%", icon: Globe, color: "#F59E0B", sub: "of total revenue" },
];

// ===== CHART DATA =====
const revenueData = [
  { month: "Jan", revenue: 45 },
  { month: "Feb", revenue: 52 },
  { month: "Mar", revenue: 48 },
  { month: "Apr", revenue: 61 },
  { month: "May", revenue: 59 },
  { month: "Jun", revenue: 68 },
];

const categoryData = [
  { name: "Cranes", value: 45, color: "#3B82F6" },
  { name: "Mixers", value: 25, color: "#10B981" },
  { name: "Mining", value: 20, color: "#7C6AF7" },
  { name: "Spares", value: 10, color: "#F59E0B" },
];

// ===== REPORT CARDS =====
const reports = [
  { title: "Sales Analytics", desc: "Detailed breakdown of orders, regions, and customer segments.", icon: LineChart, color: "#10B981" },
  { title: "Production Yield", desc: "Manufacturing metrics, unit utilization, and scrap rates.", icon: Factory, color: "#3B82F6" },
  { title: "P&L Statement", desc: "Profit and loss, expense tracking, and cash flow analysis.", icon: Briefcase, color: "#7C6AF7" },
  { title: "Export & Logistics", desc: "International shipping metrics, freight costs, and delays.", icon: Globe, color: "#EC4899" },
  { title: "HR & Payroll", desc: "Headcount, salary disbursements, and attendance trends.", icon: Users, color: "#F59E0B" },
  { title: "Asset Maintenance", desc: "Downtime logs, PM compliance, and repair expenditures.", icon: Wrench, color: "#6B7280" },
];

function DashCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div variants={itemVariants} className={cn("rounded-2xl border border-border bg-card p-5 dark:bg-card/80 dark:glass-card", className)}>
      {children}
    </motion.div>
  );
}

export default function ReportsPage() {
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
                  <p className="mt-0.5 text-[11px] text-muted-foreground">{kpi.sub}</p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ backgroundColor: `${kpi.color}15` }}>
                  <Icon className="h-5 w-5" style={{ color: kpi.color }} />
                </div>
              </div>
            </DashCard>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <DashCard className="lg:col-span-2">
          <h3 className="font-semibold text-sm mb-4">Revenue Trend (6 Months)</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7C6AF7" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#7C6AF7" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333333" opacity={0.2} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#888888" }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#888888" }} tickFormatter={(val) => `₹${val}L`} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'rgba(10, 10, 15, 0.9)', borderColor: '#1E1E2E', borderRadius: '8px', fontSize: '12px' }}
                  itemStyle={{ color: '#F2F2FF' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#7C6AF7" strokeWidth={3} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </DashCard>

        <DashCard>
          <h3 className="font-semibold text-sm mb-4">Revenue by Category</h3>
          <div className="h-48 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={2} dataKey="value" stroke="none">
                  {categoryData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                </Pie>
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'rgba(10, 10, 15, 0.9)', borderColor: '#1E1E2E', borderRadius: '8px', fontSize: '12px' }}
                  itemStyle={{ color: '#F2F2FF' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="text-xl font-bold">₹42.6L</span>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {categoryData.map(c => (
              <div key={c.name} className="flex items-center gap-2 text-xs">
                <div className="h-2 w-2 rounded-full" style={{ backgroundColor: c.color }} />
                <span className="text-muted-foreground">{c.name}</span>
                <span className="font-medium ml-auto">{c.value}%</span>
              </div>
            ))}
          </div>
        </DashCard>
      </div>

      {/* Reports Grid */}
      <div>
        <h3 className="font-semibold mb-4 flex items-center gap-2"><BarChart4 className="h-4 w-4 text-brand" /> MIS Report Directory</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {reports.map((report) => {
            const Icon = report.icon;
            return (
              <motion.div 
                key={report.title}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-5 dark:bg-card/80 dark:glass-card hover:border-brand/50 transition-all duration-300"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="absolute -inset-px rounded-2xl glow-brand-sm" />
                </div>
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl" style={{ backgroundColor: `${report.color}15` }}>
                      <Icon className="h-6 w-6" style={{ color: report.color }} />
                    </div>
                  </div>
                  <h4 className="text-base font-semibold mb-1">{report.title}</h4>
                  <p className="text-xs text-muted-foreground mb-6 flex-1">{report.desc}</p>
                  
                  <Button variant="outline" className="w-full justify-between border-border/50 group-hover:border-brand/30 group-hover:text-brand transition-colors">
                    Open Report <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
