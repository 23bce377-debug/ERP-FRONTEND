"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Factory,
  CheckCircle2,
  AlertTriangle,
  Activity,
  Users,
  Settings,
  MoreHorizontal,
} from "lucide-react";
import { cn } from "@/lib/utils";

// ===== ANIMATION =====
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] } },
};

// ===== DATA =====
const kpis = [
  { title: "Active WOs", value: "14", icon: Factory, color: "#7C6AF7", sub: "across 7 units" },
  { title: "On Schedule", value: "11", icon: CheckCircle2, color: "#10B981", sub: "78.5% efficiency" },
  { title: "Delayed", value: "3", icon: AlertTriangle, color: "#EF4444", sub: "requires attention" },
  { title: "Units Operational", value: "6/7", icon: Activity, color: "#3B82F6", sub: "Unit 4 under maintenance" },
];

const units = [
  { id: 1, name: "Fabrication Unit 1", activity: "Cutting & Welding", workers: 42, util: 92, color: "#7C6AF7", status: "Active" },
  { id: 2, name: "Machining Center", activity: "CNC Operations", workers: 18, util: 85, color: "#3B82F6", status: "Active" },
  { id: 3, name: "Assembly Line A", activity: "Batching Plant Assembly", workers: 55, util: 96, color: "#10B981", status: "Active" },
  { id: 4, name: "Paint Shop", activity: "Scheduled Maintenance", workers: 0, util: 0, color: "#6B7280", status: "Maintenance" },
  { id: 5, name: "Heavy Assembly", activity: "Stone Crusher Build", workers: 64, util: 88, color: "#F59E0B", status: "Active" },
  { id: 6, name: "Electrical & Testing", activity: "Panel Wiring", workers: 22, util: 75, color: "#8B5CF6", status: "Active" },
  { id: 7, name: "Packaging & Dispatch", activity: "Export Crate Building", workers: 30, util: 82, color: "#EC4899", status: "Active" },
];

const workOrders = [
  { id: "WO-8821", product: "HM-320 Concrete Mixer", ref: "ORD-2401", unit: 3, start: "28 Apr", due: "10 May", progress: 65, status: "On Track" },
  { id: "WO-8822", product: "CR-500 Stone Crusher", ref: "ORD-2405", unit: 5, start: "25 Apr", due: "15 May", progress: 40, status: "At Risk" },
  { id: "WO-8823", product: "AP-200 Asphalt Plant", ref: "ORD-2403", unit: 1, start: "02 May", due: "20 May", progress: 15, status: "On Track" },
  { id: "WO-8824", product: "WB-150 Wheel Loader", ref: "ORD-2404", unit: 6, start: "15 Apr", due: "05 May", progress: 95, status: "Delayed" },
  { id: "WO-8825", product: "BT-400 Batching Plant", ref: "ORD-2410", unit: 3, start: "01 May", due: "25 May", progress: 20, status: "On Track" },
];

function DashCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div variants={itemVariants} className={cn("rounded-2xl border border-border bg-card p-5 dark:bg-card/80 dark:glass-card", className)}>
      {children}
    </motion.div>
  );
}

export default function ManufacturingPage() {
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

      {/* Units Grid */}
      <div>
        <h3 className="text-sm font-semibold mb-3">Production Units Status</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
          {units.map((unit) => (
            <DashCard key={unit.id} className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg" style={{ backgroundColor: `${unit.color}20`, color: unit.color }}>
                  <span className="text-xs font-bold">U{unit.id}</span>
                </div>
                <span className={cn("h-2 w-2 rounded-full", unit.status === "Active" ? "bg-success animate-pulse" : "bg-muted-foreground")} />
              </div>
              <h4 className="text-xs font-semibold truncate mb-1">{unit.name}</h4>
              <p className="text-[10px] text-muted-foreground truncate h-4">{unit.activity}</p>
              
              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="flex items-center gap-1 text-muted-foreground"><Users className="h-3 w-3" /> {unit.workers}</span>
                  <span className="font-medium">{unit.util}% Util</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-500" style={{ width: `${unit.util}%`, backgroundColor: unit.status === "Active" ? unit.color : "#6B7280" }} />
                </div>
              </div>
            </DashCard>
          ))}
        </div>
      </div>

      {/* Work Orders Table */}
      <DashCard className="p-0 overflow-hidden">
        <div className="p-4 border-b border-border flex justify-between items-center bg-muted/10">
          <h3 className="text-sm font-semibold">Active Work Orders</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">WO No</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Product</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Order Ref</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Unit</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Timeline</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Progress</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {workOrders.map((wo) => {
                const unit = units.find(u => u.id === wo.unit)!;
                const pColor = wo.status === "On Track" ? "bg-success" : wo.status === "At Risk" ? "bg-warning" : "bg-danger";
                const sColor = wo.status === "On Track" ? "text-success bg-success/10" : wo.status === "At Risk" ? "text-warning bg-warning/10" : "text-danger bg-danger/10";
                
                return (
                  <tr key={wo.id} className="border-b border-border/50 hover:bg-muted/20">
                    <td className="px-4 py-3 text-sm font-medium">{wo.id}</td>
                    <td className="px-4 py-3 text-sm">{wo.product}</td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">{wo.ref}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center rounded-md px-2 py-1 text-[10px] font-medium" style={{ backgroundColor: `${unit.color}15`, color: unit.color }}>
                        U{unit.id} - {unit.name.split(' ')[0]}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">
                      {wo.start} <span className="mx-1">→</span> {wo.due}
                    </td>
                    <td className="px-4 py-3 w-48">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 flex-1 rounded-full bg-muted overflow-hidden">
                          <div className={cn("h-full rounded-full", pColor)} style={{ width: `${wo.progress}%` }} />
                        </div>
                        <span className="text-[10px] font-medium w-6">{wo.progress}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={cn("inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium", sColor)}>
                        {wo.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </DashCard>

      {/* Gantt Chart (Simplified) */}
      <DashCard>
        <h3 className="text-sm font-semibold mb-4">Production Schedule</h3>
        <div className="space-y-4">
          <div className="flex text-[10px] text-muted-foreground border-b border-border pb-2">
            <div className="w-32">WO No</div>
            <div className="flex-1 grid grid-cols-4 text-center">
              <div>Week 1</div><div>Week 2</div><div>Week 3</div><div>Week 4</div>
            </div>
          </div>
          {workOrders.map((wo) => {
            // Dummy Gantt math
            const startOffset = wo.id === "WO-8821" ? 10 : wo.id === "WO-8822" ? 5 : wo.id === "WO-8823" ? 25 : 0;
            const width = wo.id === "WO-8821" ? 30 : wo.id === "WO-8822" ? 40 : wo.id === "WO-8823" ? 35 : 50;
            const unit = units.find(u => u.id === wo.unit)!;
            
            return (
              <div key={wo.id} className="flex items-center text-sm">
                <div className="w-32 font-medium text-xs">{wo.id}</div>
                <div className="flex-1 relative h-6 bg-muted/20 rounded-md">
                  <div 
                    className="absolute h-full rounded-md flex items-center px-2 text-[10px] text-white font-medium overflow-hidden"
                    style={{ left: `${startOffset}%`, width: `${width}%`, backgroundColor: unit.color }}
                  >
                    <span className="truncate">{wo.product}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </DashCard>
    </motion.div>
  );
}
