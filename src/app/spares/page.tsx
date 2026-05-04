"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Settings,
  AlertOctagon,
  IndianRupee,
  ShoppingCart,
  Search,
  Filter,
  Download,
  Plus,
  MoreHorizontal,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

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
  { title: "Total Parts", value: "1,248", icon: Settings, color: "#7C6AF7", sub: "unique SKUs" },
  { title: "Critical Low", value: "28", icon: AlertOctagon, color: "#EF4444", sub: "urgent reorder needed" },
  { title: "Spares Revenue", value: "₹4.8L", icon: IndianRupee, color: "#10B981", sub: "sales this month" },
  { title: "Pending Orders", value: "6", icon: ShoppingCart, color: "#F59E0B", sub: "awaiting dispatch" },
];

const filterTabs = [
  { label: "All Spares", value: "all" },
  { label: "Crane Parts", value: "Crane" },
  { label: "Mixer Parts", value: "Mixer" },
  { label: "Mining Parts", value: "Mining" },
  { label: "Electrical", value: "Electrical" },
];

// ===== SPARES DATA =====
interface Spare {
  no: string;
  name: string;
  machine: string;
  category: string;
  stock: number;
  min: number;
  price: string;
  status: "In Stock" | "Low Stock" | "Out of Stock";
}

const spares: Spare[] = [
  { no: "SP-CR-110", name: "Hoist Motor Brake Pad", machine: "EOT Cranes", category: "Crane", stock: 45, min: 20, price: "₹2,500", status: "In Stock" },
  { no: "SP-MX-402", name: "Mixing Drum Ring Gear", machine: "Concrete Mixers", category: "Mixer", stock: 2, min: 5, price: "₹45,000", status: "Low Stock" },
  { no: "SP-MN-881", name: "Jaw Crusher Toggle Plate", machine: "Stone Crushers", category: "Mining", stock: 0, min: 3, price: "₹18,500", status: "Out of Stock" },
  { no: "SP-EL-044", name: "VFD Drive Control Card", machine: "All Panels", category: "Electrical", stock: 12, min: 10, price: "₹12,000", status: "In Stock" },
  { no: "SP-MN-220", name: "Conveyor Roller Assembly", machine: "Batching Plants", category: "Mining", stock: 8, min: 15, price: "₹3,200", status: "Low Stock" },
  { no: "SP-MX-115", name: "Water Pump Seal Kit", machine: "Concrete Mixers", category: "Mixer", stock: 0, min: 10, price: "₹850", status: "Out of Stock" },
];

const statusStyles: Record<string, string> = {
  "In Stock": "text-success",
  "Low Stock": "text-warning",
  "Out of Stock": "text-danger animate-pulse",
};

function DashCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div variants={itemVariants} className={cn("rounded-2xl border border-border bg-card p-5 dark:bg-card/80 dark:glass-card", className)}>
      {children}
    </motion.div>
  );
}

export default function SparesPage() {
  const [activeTab, setActiveTab] = useState("all");
  
  const filtered = spares.filter(s => activeTab === "all" || s.category === activeTab);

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
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex gap-1 overflow-x-auto pb-2 xl:pb-0 scrollbar-none">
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
                  <motion.div layoutId="spares-tab" className="absolute inset-0 rounded-lg bg-brand/10" transition={{ type: "spring", stiffness: 400, damping: 30 }} />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search part no or name..." className="h-9 w-64 pl-9 text-sm" />
            </div>
            <Button variant="outline" size="sm" className="h-9 gap-1.5"><Filter className="h-3.5 w-3.5" /> Filter</Button>
            <Button size="sm" className="h-9 gap-1.5 bg-brand hover:bg-brand-dark text-white"><Plus className="h-3.5 w-3.5" /> New Part</Button>
          </div>
        </div>
      </DashCard>

      {/* Spares Table */}
      <DashCard className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Part Details</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Compatible Machine</th>
                <th className="px-4 py-3 text-right text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Stock Lvl</th>
                <th className="px-4 py-3 text-right text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Unit Price</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.no} className={cn("border-b border-border/50 transition-colors duration-150 last:border-0 hover:bg-muted/20", item.status === "Out of Stock" && "bg-danger/5")}>
                  <td className="px-4 py-3">
                    <span className="text-sm font-medium">{item.name}</span>
                    <span className="block text-[10px] text-muted-foreground font-mono">{item.no}</span>
                  </td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{item.machine}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex flex-col items-end">
                      <span className={cn("text-sm font-semibold", item.status === "Out of Stock" ? "text-danger" : item.status === "Low Stock" ? "text-warning" : "text-foreground")}>
                        {item.stock}
                      </span>
                      <span className="text-[10px] text-muted-foreground">Min: {item.min}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right text-sm font-medium">{item.price}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className={cn("h-2 w-2 rounded-full", statusStyles[item.status].split(' ')[0].replace('text-', 'bg-'))} />
                      <span className="text-xs font-medium">{item.status}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted">
                      <MoreHorizontal className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-sm text-muted-foreground">No parts found in this category.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </DashCard>
    </motion.div>
  );
}
