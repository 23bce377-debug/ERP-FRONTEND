"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Receipt,
  ShoppingCart,
  Truck,
  AlertCircle,
  Search,
  Filter,
  Plus,
  MoreHorizontal,
  X,
  Calendar,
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
const slideInVariants = {
  hidden: { x: "100%" },
  visible: { x: 0, transition: { type: "spring", damping: 25, stiffness: 200 } },
  exit: { x: "100%", transition: { ease: "easeInOut", duration: 0.2 } },
};

// ===== KPI DATA =====
const kpis = [
  { title: "Total POs", value: "128", icon: Receipt, color: "#3B82F6", sub: "this quarter" },
  { title: "Ordered", value: "14", icon: ShoppingCart, color: "#10B981", sub: "awaiting dispatch" },
  { title: "In Transit", value: "8", icon: Truck, color: "#7C6AF7", sub: "arriving soon" },
  { title: "Overdue", value: "3", icon: AlertCircle, color: "#EF4444", sub: "requires follow-up" },
];

// ===== PO DATA =====
type POStatus = "Ordered" | "In Transit" | "Received" | "Overdue";

interface PurchaseOrder {
  id: string;
  vendor: string;
  item: string;
  amount: string;
  date: string;
  eta: string;
  status: POStatus;
}

const purchaseOrders: PurchaseOrder[] = [
  { id: "PO-8812", vendor: "SKF Bearings India", item: "Bearing 6312 ZZ (100 Nos)", amount: "₹3.2L", date: "01 May", eta: "10 May", status: "In Transit" },
  { id: "PO-8813", vendor: "Jindal Steel", item: "MS Plate 12mm (5 Tons)", amount: "₹4.5L", date: "28 Apr", eta: "05 May", status: "Received" },
  { id: "PO-8814", vendor: "Siemens Ltd", item: "Geared Motor 7.5kW (4 Nos)", amount: "₹2.4L", date: "02 May", eta: "15 May", status: "Ordered" },
  { id: "PO-8815", vendor: "L&T Switchgear", item: "Control Panel Components", amount: "₹1.8L", date: "20 Apr", eta: "28 Apr", status: "Overdue" },
  { id: "PO-8816", vendor: "Adani Wilmar", item: "Hydraulic Oil ISO 68 (10 Bbl)", amount: "₹85K", date: "04 May", eta: "08 May", status: "In Transit" },
];

const statusStyles: Record<POStatus, string> = {
  Ordered: "bg-muted text-foreground border border-border",
  "In Transit": "bg-info-muted text-info border border-info/30",
  Received: "bg-success-muted text-success border border-success/30",
  Overdue: "bg-danger-muted text-danger border border-danger/30",
};

function DashCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div variants={itemVariants} className={cn("rounded-2xl border border-border bg-card dark:bg-card/80 dark:glass-card", className)}>
      {children}
    </motion.div>
  );
}

export default function PurchasePage() {
  const [showNewPODrawer, setShowNewPODrawer] = useState(false);

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="relative space-y-6 h-[calc(100vh-8rem)] flex flex-col">
      {/* KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 shrink-0">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <DashCard key={kpi.title} className="p-5">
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

      <DashCard className="flex-1 flex flex-col overflow-hidden p-0 min-h-0">
        <div className="p-4 border-b border-border flex justify-between items-center bg-muted/10">
          <h3 className="font-semibold">Purchase Orders</h3>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search PO or Vendor..." className="h-9 w-64 pl-9 text-sm" />
            </div>
            <Button variant="outline" size="sm" className="h-9 gap-1.5"><Filter className="h-3.5 w-3.5" /> Filter</Button>
            <Button size="sm" className="h-9 gap-1.5 bg-brand hover:bg-brand-dark text-white" onClick={() => setShowNewPODrawer(true)}>
              <Plus className="h-3.5 w-3.5" /> New PO
            </Button>
          </div>
        </div>
        
        <div className="overflow-x-auto flex-1">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">PO Number</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Vendor / Supplier</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Items</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Amount</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">PO Date</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">ETA</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
                <th className="px-4 py-3 text-right"></th>
              </tr>
            </thead>
            <tbody>
              {purchaseOrders.map((po) => (
                <tr key={po.id} className="border-b border-border/50 hover:bg-muted/20 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium">{po.id}</td>
                  <td className="px-4 py-3 text-sm">{po.vendor}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground truncate max-w-[200px]">{po.item}</td>
                  <td className="px-4 py-3 text-sm font-semibold">{po.amount}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{po.date}</td>
                  <td className="px-4 py-3">
                    <span className={cn("text-sm", po.status === "Overdue" ? "text-danger font-medium" : "text-muted-foreground")}>{po.eta}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-medium", statusStyles[po.status])}>
                      {po.status}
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

      {/* New PO Drawer */}
      <AnimatePresence>
        {showNewPODrawer && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} 
              className="fixed inset-0 bg-background/50 backdrop-blur-sm z-40"
              onClick={() => setShowNewPODrawer(false)}
            />
            <motion.div
              variants={slideInVariants} initial="hidden" animate="visible" exit="exit"
              className="fixed inset-y-0 right-0 w-full max-w-md bg-card border-l border-border z-50 flex flex-col shadow-2xl"
            >
              <div className="p-4 border-b border-border flex justify-between items-center bg-muted/10">
                <h3 className="font-semibold text-lg">Create New PO</h3>
                <Button variant="ghost" size="icon" onClick={() => setShowNewPODrawer(false)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <div className="flex-1 overflow-y-auto p-5 space-y-5">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground">Select Vendor</label>
                  <select className="w-full h-10 px-3 rounded-md border border-border bg-background text-sm focus:outline-none focus:ring-1 focus:ring-brand">
                    <option>Select Vendor...</option>
                    <option>SKF Bearings India</option>
                    <option>Jindal Steel</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground">Item Description</label>
                  <Input placeholder="Enter item details..." />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-muted-foreground">Quantity</label>
                    <Input type="number" placeholder="0" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-muted-foreground">Unit Price (₹)</label>
                    <Input type="number" placeholder="0.00" />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground">Expected Delivery</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input type="date" className="pl-9" />
                  </div>
                </div>
              </div>

              <div className="p-4 border-t border-border bg-muted/10 flex gap-3">
                <Button variant="outline" className="flex-1" onClick={() => setShowNewPODrawer(false)}>Cancel</Button>
                <Button className="flex-1 bg-brand hover:bg-brand-dark text-white">Generate PO</Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
