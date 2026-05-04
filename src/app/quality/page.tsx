"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  ShieldAlert,
  ClipboardList,
  ActivitySquare,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  Clock,
  MoreHorizontal,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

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
  { title: "Passed Inspections", value: "29", icon: ShieldCheck, color: "#10B981", sub: "this week" },
  { title: "Failed / NCR", value: "4", icon: ShieldAlert, color: "#EF4444", sub: "requires rework" },
  { title: "Pending Inspection", value: "7", icon: ClipboardList, color: "#F59E0B", sub: "in queue" },
  { title: "Quality Rate", value: "87.9%", icon: ActivitySquare, color: "#7C6AF7", sub: "+2.1% improvement" },
];

const filterTabs = [
  { label: "All", value: "all" },
  { label: "Incoming (IMI)", value: "Incoming" },
  { label: "In-Process", value: "In-Process" },
  { label: "Final", value: "Final" },
  { label: "NCRs", value: "NCR" },
];

// ===== QC DATA =====
type QCType = "Incoming" | "In-Process" | "Final";
type QCResult = "Passed" | "Failed" | "Pending" | "Conditional";

interface QCRecord {
  id: string;
  date: string;
  type: QCType;
  item: string;
  ref: string;
  inspector: string;
  initials: string;
  color: string;
  result: QCResult;
  isNCR: boolean;
}

const qcRecords: QCRecord[] = [
  { id: "QC-IN-1042", date: "04 May", type: "Incoming", item: "Geared Motor 7.5kW", ref: "PO-8812", inspector: "Ramesh K.", initials: "RK", color: "#3B82F6", result: "Passed", isNCR: false },
  { id: "QC-IP-2201", date: "03 May", type: "In-Process", item: "Chassis Welding - Unit 1", ref: "WO-8823", inspector: "Sanjay V.", initials: "SV", color: "#F59E0B", result: "Failed", isNCR: true },
  { id: "QC-FN-0550", date: "03 May", type: "Final", item: "HM-320 Concrete Mixer", ref: "WO-8821", inspector: "Chandra P.", initials: "CS", color: "#7C6AF7", result: "Pending", isNCR: false },
  { id: "QC-IN-1041", date: "02 May", type: "Incoming", item: "MS Plate 12mm", ref: "PO-8809", inspector: "Ramesh K.", initials: "RK", color: "#3B82F6", result: "Passed", isNCR: false },
  { id: "QC-IP-2200", date: "02 May", type: "In-Process", item: "Panel Wiring Test", ref: "WO-8824", inspector: "Amit D.", initials: "AD", color: "#10B981", result: "Conditional", isNCR: false },
  { id: "QC-FN-0549", date: "01 May", type: "Final", item: "CR-500 Stone Crusher", ref: "WO-8799", inspector: "Chandra P.", initials: "CS", color: "#7C6AF7", result: "Passed", isNCR: false },
  { id: "QC-IN-1040", date: "01 May", type: "Incoming", item: "Bearing 6312 ZZ", ref: "PO-8805", inspector: "Ramesh K.", initials: "RK", color: "#3B82F6", result: "Failed", isNCR: true },
];

const resultStyles: Record<QCResult, { bg: string; icon: React.ElementType }> = {
  Passed: { bg: "bg-success-muted text-success", icon: CheckCircle2 },
  Failed: { bg: "bg-danger-muted text-danger", icon: XCircle },
  Pending: { bg: "bg-muted text-muted-foreground", icon: Clock },
  Conditional: { bg: "bg-warning-muted text-warning", icon: AlertTriangle },
};

function DashCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div variants={itemVariants} className={cn("rounded-2xl border border-border bg-card p-5 dark:bg-card/80 dark:glass-card", className)}>
      {children}
    </motion.div>
  );
}

// Re-export AlertTriangle for local use
import { AlertTriangle } from "lucide-react";

export default function QualityPage() {
  const [activeTab, setActiveTab] = useState("all");

  const filtered = qcRecords.filter((rec) => {
    if (activeTab === "all") return true;
    if (activeTab === "NCR") return rec.isNCR;
    return rec.type === activeTab;
  });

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

      {/* Toolbar */}
      <DashCard>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-1 overflow-x-auto">
            {filterTabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => setActiveTab(tab.value)}
                className={cn(
                  "relative whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium transition-all duration-200",
                  activeTab === tab.value
                    ? "bg-brand/10 text-brand"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {activeTab === tab.value && (
                  <motion.div layoutId="qc-tab" className="absolute inset-0 rounded-lg bg-brand/10" transition={{ type: "spring", stiffness: 400, damping: 30 }} />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search QC reports..." className="h-9 w-64 pl-9 text-sm" />
            </div>
          </div>
        </div>
      </DashCard>

      {/* QC Table */}
      <DashCard className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">QC No</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Date</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground hidden sm:table-cell">Type</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Item / Process</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground hidden lg:table-cell">Inspector</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Result</th>
                <th className="px-4 py-3 text-right"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((rec) => {
                const ResIcon = resultStyles[rec.result].icon;
                return (
                  <tr key={rec.id} className="border-b border-border/50 transition-colors duration-150 last:border-0 hover:bg-muted/20">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">{rec.id}</span>
                        {rec.isNCR && <span className="rounded bg-danger/10 px-1.5 py-0.5 text-[9px] font-bold text-danger">NCR</span>}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{rec.date}</td>
                    <td className="px-4 py-3 hidden sm:table-cell">
                      <span className={cn("rounded-md px-2 py-0.5 text-[10px] font-medium", 
                        rec.type === "Incoming" ? "bg-info/10 text-info" : 
                        rec.type === "In-Process" ? "bg-warning/10 text-warning" : "bg-brand/10 text-brand"
                      )}>
                        {rec.type}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm font-medium">{rec.item}</span>
                      <span className="block text-[10px] text-muted-foreground">Ref: {rec.ref}</span>
                    </td>
                    <td className="px-4 py-3 hidden lg:table-cell">
                      <div className="flex items-center gap-2">
                        <Avatar className="h-6 w-6">
                          <AvatarFallback className="text-[9px] font-bold" style={{ backgroundColor: `${rec.color}20`, color: rec.color }}>
                            {rec.initials}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-xs font-medium text-muted-foreground">{rec.inspector}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium", resultStyles[rec.result].bg)}>
                        <ResIcon className="h-3.5 w-3.5" />
                        {rec.result}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted">
                        <MoreHorizontal className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </DashCard>
    </motion.div>
  );
}
