"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Boxes,
  AlertOctagon,
  IndianRupee,
  Truck,
  Search,
  Filter,
  Download,
  Plus,
  MoreHorizontal,
  ArrowUpDown,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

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
  { title: "Total SKUs", value: "428", icon: Boxes, color: "#7C6AF7", sub: "across 4 warehouses" },
  { title: "Low/Out of Stock", value: "12", icon: AlertOctagon, color: "#EF4444", sub: "requires action" },
  { title: "Inventory Value", value: "₹1.8Cr", icon: IndianRupee, color: "#10B981", sub: "as of today" },
  { title: "Pending GRNs", value: "8", icon: Truck, color: "#3B82F6", sub: "awaiting inspection" },
];

const filterTabs = [
  { label: "All", value: "all" },
  { label: "Raw Material", value: "Raw Material" },
  { label: "WIP", value: "WIP" },
  { label: "Finished Goods", value: "Finished Goods" },
  { label: "Spares", value: "Spares" },
];

// ===== ITEM DATA =====
type InventoryStatus = "Adequate" | "Low Stock" | "Out of Stock" | "Reorder" | "In Progress";
type Category = "Raw Material" | "WIP" | "Finished Goods" | "Spares";

interface InventoryItem {
  code: string;
  name: string;
  category: Category;
  qty: number;
  min: number;
  unit: string;
  value: string;
  location: string;
  status: InventoryStatus;
}

const inventory: InventoryItem[] = [
  { code: "RM-STL-001", name: "Mild Steel Plate 12mm", category: "Raw Material", qty: 4500, min: 2000, unit: "Kg", value: "₹3.1L", location: "WH-A (Rack 1)", status: "Adequate" },
  { code: "RM-MTR-045", name: "Geared Motor 7.5kW", category: "Raw Material", qty: 4, min: 5, unit: "Nos", value: "₹2.4L", location: "WH-B (Aisle 3)", status: "Low Stock" },
  { code: "SP-BRG-6312", name: "Bearing 6312 ZZ", category: "Spares", qty: 0, min: 10, unit: "Nos", value: "₹0", location: "WH-B (Bin 12)", status: "Out of Stock" },
  { code: "FG-CM-320", name: "HM-320 Concrete Mixer", category: "Finished Goods", qty: 2, min: 1, unit: "Units", value: "₹37L", location: "Yard 1", status: "Adequate" },
  { code: "WP-PNL-012", name: "Control Panel Assembly", category: "WIP", qty: 6, min: 5, unit: "Sets", value: "₹4.8L", location: "Unit 6", status: "In Progress" },
  { code: "RM-WLD-7018", name: "Welding Electrode E7018", category: "Raw Material", qty: 45, min: 50, unit: "Box", value: "₹13.5K", location: "WH-A (Rack 4)", status: "Reorder" },
  { code: "SP-BLT-B56", name: "V-Belt B-56", category: "Spares", qty: 12, min: 20, unit: "Nos", value: "₹4.2K", location: "WH-B (Bin 45)", status: "Low Stock" },
  { code: "FG-WC-150", name: "Wheel Loader Cabin", category: "Finished Goods", qty: 0, min: 1, unit: "Units", value: "₹0", location: "WH-C", status: "Out of Stock" },
  { code: "WP-CH-500", name: "Crusher Chassis Fabricated", category: "WIP", qty: 1, min: 2, unit: "Nos", value: "₹2.1L", location: "Unit 1", status: "Low Stock" },
  { code: "RM-CBL-16", name: "Copper Cable 4C x 16sqmm", category: "Raw Material", qty: 450, min: 200, unit: "Mtr", value: "₹1.3L", location: "WH-B (Aisle 1)", status: "Adequate" },
];

const statusStyles: Record<InventoryStatus, string> = {
  Adequate: "bg-success-muted text-success",
  "Low Stock": "bg-danger-muted text-danger border border-danger/30",
  "Out of Stock": "bg-danger text-white animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.5)]",
  Reorder: "bg-warning-muted text-warning",
  "In Progress": "bg-info-muted text-info",
};

function DashCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div variants={itemVariants} className={cn("rounded-2xl border border-border bg-card p-5 dark:bg-card/80 dark:glass-card", className)}>
      {children}
    </motion.div>
  );
}

export default function InventoryPage() {
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = inventory.filter((item) => {
    const matchesTab = activeTab === "all" || item.category === activeTab;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.code.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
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
                  <motion.div layoutId="inv-tab" className="absolute inset-0 rounded-lg bg-brand/10" transition={{ type: "spring", stiffness: 400, damping: 30 }} />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search code or name..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="h-9 w-64 pl-9 text-sm" />
            </div>
            <Button variant="outline" size="sm" className="h-9 gap-1.5"><Filter className="h-3.5 w-3.5" /> Filter</Button>
            <Button size="sm" className="h-9 gap-1.5 bg-brand hover:bg-brand-dark text-white"><Plus className="h-3.5 w-3.5" /> New Item</Button>
          </div>
        </div>
      </DashCard>

      {/* Inventory Table */}
      <DashCard className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Item Code</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Item Name</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground hidden md:table-cell">Category</th>
                <th className="px-4 py-3 text-right text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Stock Qty</th>
                <th className="px-4 py-3 text-right text-[11px] font-semibold uppercase tracking-wider text-muted-foreground hidden sm:table-cell">Value</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground hidden lg:table-cell">Location</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => {
                const isCritical = item.status === "Low Stock" || item.status === "Out of Stock";
                return (
                  <tr key={item.code} className={cn(
                    "border-b border-border/50 transition-colors duration-150 last:border-0 hover:bg-muted/20",
                    isCritical && "bg-danger/5 hover:bg-danger/10"
                  )}>
                    <td className="px-4 py-3 text-sm font-medium">{item.code}</td>
                    <td className="px-4 py-3">
                      <div className="text-sm font-medium">{item.name}</div>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <span className="text-xs text-muted-foreground">{item.category}</span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex flex-col items-end">
                        <span className={cn("text-sm font-semibold", isCritical && "text-danger")}>{item.qty} <span className="text-[10px] font-normal text-muted-foreground ml-0.5">{item.unit}</span></span>
                        <span className="text-[10px] text-muted-foreground">Min: {item.min}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right hidden sm:table-cell text-sm font-medium">{item.value}</td>
                    <td className="px-4 py-3 hidden lg:table-cell text-xs text-muted-foreground">{item.location}</td>
                    <td className="px-4 py-3">
                      <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium", statusStyles[item.status])}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted">
                        <MoreHorizontal className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-sm text-muted-foreground">No items found matching criteria.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between border-t border-border px-4 py-3">
          <p className="text-xs text-muted-foreground">Showing {filtered.length} of {inventory.length} items</p>
        </div>
      </DashCard>
    </motion.div>
  );
}
