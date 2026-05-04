"use client";

import { motion } from "framer-motion";
import {
  Cpu,
  ActivitySquare,
  Wrench,
  CalendarClock,
  AlertTriangle,
  Search,
  Filter,
  ArrowRight,
  MoreHorizontal,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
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
  { title: "Total Assets", value: "86", icon: Cpu, color: "#3B82F6", sub: "registered machines" },
  { title: "Operational", value: "79", icon: ActivitySquare, color: "#10B981", sub: "currently active" },
  { title: "Under Maintenance", value: "5", icon: Wrench, color: "#F59E0B", sub: "planned / breakdown" },
  { title: "Avg OEE", value: "82%", icon: CalendarClock, color: "#7C6AF7", sub: "Overall Equipment Efficiency" },
];

// ===== CHART DATA =====
const downtimeData = [
  { name: "CNC-01", hours: 12 },
  { name: "WLD-04", hours: 24 },
  { name: "PR-02", hours: 8 },
  { name: "CR-05", hours: 45 },
  { name: "FR-01", hours: 18 },
  { name: "PL-03", hours: 5 },
  { name: "GEN-02", hours: 32 },
];

// ===== ASSET DATA =====
const assets = [
  { id: "MAC-CNC-01", name: "Haas VF-4 CNC Mill", unit: "Machining", lastPM: "15 Apr", nextPM: "15 May", status: "Operational", overdue: false },
  { id: "MAC-WLD-04", name: "Lincoln Robotic Welder", unit: "Fabrication", lastPM: "02 Mar", nextPM: "02 May", status: "Operational", overdue: true },
  { id: "MAC-CR-05", name: "EOT Crane 10T", unit: "Assembly", lastPM: "10 Apr", nextPM: "10 Jul", status: "Maintenance", overdue: false },
  { id: "MAC-PR-02", name: "Hydraulic Press 500T", unit: "Fabrication", lastPM: "20 Jan", nextPM: "20 Apr", status: "Breakdown", overdue: true },
  { id: "MAC-GEN-02", name: "Cummins 500kVA DG", unit: "Utilities", lastPM: "05 May", nextPM: "05 Aug", status: "Operational", overdue: false },
];

const pmSchedule = [
  { asset: "MAC-WLD-04", type: "Quarterly Service", due: "02 May", status: "Overdue" },
  { asset: "MAC-CNC-01", type: "Monthly Inspection", due: "15 May", status: "Scheduled" },
  { asset: "MAC-FR-01", type: "Filter Replacement", due: "18 May", status: "Scheduled" },
  { asset: "MAC-PL-03", type: "Plasma Consumables", due: "20 May", status: "Scheduled" },
];

const statusStyles: Record<string, string> = {
  Operational: "bg-success-muted text-success",
  Maintenance: "bg-warning-muted text-warning",
  Breakdown: "bg-danger-muted text-danger animate-pulse",
  Overdue: "bg-danger-muted text-danger",
  Scheduled: "bg-info-muted text-info",
};

function DashCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div variants={itemVariants} className={cn("rounded-2xl border border-border bg-card p-5 dark:bg-card/80 dark:glass-card", className)}>
      {children}
    </motion.div>
  );
}

// Custom Tooltip for Bar Chart
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border border-border bg-card p-2 shadow-xl text-xs">
        <span className="font-medium text-muted-foreground">{label}</span>
        <div className="mt-1 font-semibold text-danger">{payload[0].value} Hours Downtime</div>
      </div>
    );
  }
  return null;
};

export default function AssetsPage() {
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Asset Register (Left Column) */}
        <DashCard className="lg:col-span-2 p-0 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-border flex justify-between items-center bg-muted/10">
            <h3 className="font-semibold">Plant Asset Register</h3>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Search Asset ID..." className="h-9 w-48 pl-9 text-sm" />
              </div>
              <Button variant="outline" size="sm" className="h-9 gap-1.5"><Filter className="h-3.5 w-3.5" /> Filter</Button>
            </div>
          </div>
          
          <div className="overflow-x-auto flex-1">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Asset ID / Name</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Location Unit</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Last PM</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Next PM Due</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {assets.map((asset) => (
                  <tr key={asset.id} className={cn("border-b border-border/50 hover:bg-muted/20 transition-colors", asset.overdue && "bg-danger/5")}>
                    <td className="px-4 py-3">
                      <span className="text-sm font-medium">{asset.name}</span>
                      <span className="block text-[10px] text-muted-foreground">{asset.id}</span>
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{asset.unit}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{asset.lastPM}</td>
                    <td className="px-4 py-3 text-sm">
                      <span className={cn("font-medium", asset.overdue && "text-danger")}>{asset.nextPM}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium", statusStyles[asset.status])}>
                        {asset.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted">
                        <MoreHorizontal className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DashCard>

        {/* Right Column: Maintenance & Charts */}
        <div className="space-y-6">
          
          {/* PM Schedule */}
          <DashCard className="p-0 overflow-hidden">
            <div className="p-4 border-b border-border bg-muted/10 flex justify-between items-center">
              <h3 className="font-semibold text-sm">PM Schedule (7 Days)</h3>
              <Button variant="ghost" size="sm" className="h-7 text-xs text-brand hover:text-brand-dark p-0 px-2 gap-1">View All <ArrowRight className="h-3 w-3" /></Button>
            </div>
            <div className="p-2 space-y-1">
              {pmSchedule.map((pm, i) => (
                <div key={i} className="flex justify-between items-center p-3 rounded-lg hover:bg-muted/30 transition-colors border-b border-border/30 last:border-0">
                  <div>
                    <span className="text-xs font-semibold text-brand">{pm.asset}</span>
                    <p className="text-sm">{pm.type}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <CalendarClock className="h-3 w-3 text-muted-foreground" />
                      <span className={cn("text-[10px] font-medium", pm.status === "Overdue" ? "text-danger" : "text-muted-foreground")}>{pm.due}</span>
                    </div>
                  </div>
                  <span className={cn("inline-flex rounded text-[9px] font-bold px-1.5 py-0.5 uppercase tracking-wider", statusStyles[pm.status])}>
                    {pm.status}
                  </span>
                </div>
              ))}
            </div>
          </DashCard>

          {/* Downtime Chart */}
          <DashCard>
            <h3 className="font-semibold text-sm mb-4">Top Downtime (MTD)</h3>
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={downtimeData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333333" opacity={0.2} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#888888" }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#888888" }} />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(239, 68, 68, 0.1)' }} />
                  <Bar dataKey="hours" fill="#EF4444" radius={[4, 4, 0, 0]} maxBarSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </DashCard>

        </div>

      </div>
    </motion.div>
  );
}
