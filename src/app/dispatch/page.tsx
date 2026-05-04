"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Truck,
  Ship,
  MapPin,
  CheckCircle2,
  Clock,
  AlertCircle,
  PackageCheck,
  PackageSearch,
  Search,
  MoreHorizontal,
  ChevronRight,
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
  { title: "Active Dispatches", value: "18", icon: Truck, color: "#7C6AF7", sub: "in transit" },
  { title: "Delivered MTD", value: "42", icon: CheckCircle2, color: "#10B981", sub: "+12% vs last month" },
  { title: "Pending Collection", value: "5", icon: PackageSearch, color: "#F59E0B", sub: "from yard" },
  { title: "Delayed", value: "2", icon: AlertCircle, color: "#EF4444", sub: "requires follow-up" },
];

// ===== DISPATCH DATA =====
type DispatchStatus = "Packing" | "Dispatched" | "In Transit" | "Port" | "Delivered";
type Mode = "Road Freight" | "Sea Freight";

interface Shipment {
  id: string;
  customer: string;
  product: string;
  mode: Mode;
  transporter: string;
  eta: string;
  status: DispatchStatus;
  progress: number;
}

const shipments: Shipment[] = [
  { id: "CH-24-0891", customer: "L&T Construction", product: "CR-750 Jaw Crusher", mode: "Road Freight", transporter: "VRL Logistics", eta: "06 May 2026", status: "In Transit", progress: 60 },
  { id: "CH-24-0892", customer: "Al-Futtaim Industries", product: "HM-320 Concrete Mixer", mode: "Sea Freight", transporter: "Maersk Line", eta: "15 Jun 2026", status: "Port", progress: 40 },
  { id: "CH-24-0893", customer: "Tata Projects Ltd", product: "AP-200 Asphalt Plant", mode: "Road Freight", transporter: "SafeExpress", eta: "05 May 2026", status: "Delivered", progress: 100 },
  { id: "CH-24-0894", customer: "Coteccons Group", product: "WB-150 Wheel Loader", mode: "Sea Freight", transporter: "MSC", eta: "20 May 2026", status: "Packing", progress: 10 },
  { id: "CH-24-0895", customer: "Bashundhara Group", product: "DM-600 Drum Mix Plant", mode: "Road Freight", transporter: "Delhivery Freight", eta: "10 May 2026", status: "Dispatched", progress: 25 },
];

const statusStyles: Record<DispatchStatus, string> = {
  Packing: "bg-warning-muted text-warning border-warning/30",
  Dispatched: "bg-info-muted text-info border-info/30",
  "In Transit": "bg-brand/10 text-brand border-brand/30",
  Port: "bg-[#EC4899]/10 text-[#EC4899] border-[#EC4899]/30",
  Delivered: "bg-success-muted text-success border-success/30",
};

const modeIcons: Record<Mode, React.ElementType> = {
  "Road Freight": Truck,
  "Sea Freight": Ship,
};

function DashCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div variants={itemVariants} className={cn("rounded-2xl border border-border bg-card dark:bg-card/80 dark:glass-card", className)}>
      {children}
    </motion.div>
  );
}

const timelineSteps = ["Packing", "Dispatched", "In Transit", "Port", "Delivered"];

export default function DispatchPage() {
  const [selectedShipment, setSelectedShipment] = useState<Shipment | null>(shipments[0]);

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      {/* KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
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

      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* Main Table Area */}
        <DashCard className="flex-1 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-border flex justify-between items-center">
            <h3 className="font-semibold">Recent Dispatches</h3>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search challan or customer..." className="h-9 w-64 pl-9 text-sm" />
            </div>
          </div>
          
          <div className="overflow-x-auto flex-1">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Challan No</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Customer / Product</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Mode</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Transporter</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">ETA</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {shipments.map((s) => {
                  const ModeIcon = modeIcons[s.mode];
                  const isSelected = selectedShipment?.id === s.id;
                  
                  return (
                    <tr 
                      key={s.id} 
                      onClick={() => setSelectedShipment(s)}
                      className={cn(
                        "border-b border-border/50 transition-colors duration-150 last:border-0 cursor-pointer",
                        isSelected ? "bg-brand/5 hover:bg-brand/10" : "hover:bg-muted/20"
                      )}
                    >
                      <td className="px-4 py-3 text-sm font-medium">{s.id}</td>
                      <td className="px-4 py-3">
                        <span className="text-sm font-medium">{s.customer}</span>
                        <span className="block text-[10px] text-muted-foreground truncate w-40">{s.product}</span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded border border-border text-[10px] font-medium bg-muted/20">
                          <ModeIcon className="h-3 w-3 text-muted-foreground" />
                          {s.mode}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">{s.transporter}</td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1.5"><Clock className="h-3 w-3" /> {s.eta}</div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 border text-[10px] font-medium", statusStyles[s.status])}>
                          {s.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </DashCard>

        {/* Tracking Sidebar */}
        <DashCard className="w-full lg:w-80 flex flex-col p-0 overflow-hidden shrink-0">
          <div className="p-4 border-b border-border bg-muted/10">
            <h3 className="font-semibold mb-1">Shipment Tracking</h3>
            <p className="text-xs text-muted-foreground">Select a shipment to view details</p>
          </div>
          
          <AnimatePresence mode="wait">
            {selectedShipment ? (
              <motion.div
                key={selectedShipment.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="flex-1 p-5"
              >
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-bold text-brand">{selectedShipment.id}</span>
                    <span className="text-[10px] font-medium text-muted-foreground">{selectedShipment.mode}</span>
                  </div>
                  <h4 className="font-medium text-sm">{selectedShipment.customer}</h4>
                  <p className="text-xs text-muted-foreground mt-0.5">{selectedShipment.product}</p>
                </div>

                <div className="relative pl-6 pb-4">
                  {/* Timeline Line */}
                  <div className="absolute left-[11px] top-2 bottom-0 w-0.5 bg-border rounded-full" />
                  
                  <div className="space-y-6">
                    {timelineSteps.map((step, idx) => {
                      const currentIdx = timelineSteps.indexOf(selectedShipment.status);
                      const isCompleted = idx < currentIdx;
                      const isCurrent = idx === currentIdx;
                      const isPending = idx > currentIdx;
                      
                      return (
                        <div key={step} className="relative">
                          {/* Dot */}
                          <div className={cn(
                            "absolute -left-[30px] top-1 h-3.5 w-3.5 rounded-full border-2 z-10",
                            isCompleted ? "bg-brand border-brand" : 
                            isCurrent ? "bg-card border-brand shadow-[0_0_8px_rgba(124,106,247,0.5)]" : 
                            "bg-card border-border"
                          )} />
                          
                          <div className={cn("transition-opacity", isPending ? "opacity-50" : "opacity-100")}>
                            <h5 className={cn("text-xs font-semibold", isCurrent ? "text-brand" : "text-foreground")}>{step}</h5>
                            {isCompleted && <p className="text-[10px] text-muted-foreground mt-0.5">Completed</p>}
                            {isCurrent && <p className="text-[10px] text-muted-foreground mt-0.5">In Progress - ETA: {selectedShipment.eta}</p>}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
                
                <div className="mt-6 pt-4 border-t border-border">
                  <Button className="w-full bg-brand hover:bg-brand-dark text-white text-xs">View Documents</Button>
                </div>
              </motion.div>
            ) : (
              <div className="flex-1 flex items-center justify-center text-muted-foreground text-sm p-5">
                No shipment selected
              </div>
            )}
          </AnimatePresence>
        </DashCard>

      </div>
    </motion.div>
  );
}
