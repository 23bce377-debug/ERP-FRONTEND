"use client";

import { motion } from "framer-motion";
import {
  Globe2,
  DollarSign,
  FileCheck2,
  Ship,
  Download,
  Filter,
  Search,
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
  { title: "Active Exports", value: "14", icon: Ship, color: "#3B82F6", sub: "shipments in transit" },
  { title: "Export Revenue", value: "$820K", icon: DollarSign, color: "#10B981", sub: "YTD value" },
  { title: "Destinations", value: "11", icon: Globe2, color: "#7C6AF7", sub: "countries served" },
  { title: "Pending LC", value: "5", icon: FileCheck2, color: "#F59E0B", sub: "Letters of Credit" },
];

// ===== EXPORT DATA =====
interface ExportShipment {
  id: string;
  customer: string;
  country: string;
  flag: string;
  product: string;
  value: string;
  bl: string;
  etd: string;
  eta: string;
  status: "Customs" | "Sailed" | "Arrived" | "Delivered";
}

const exportsData: ExportShipment[] = [
  { id: "EXP-2401", customer: "Al-Futtaim Industries", country: "Oman", flag: "🇴🇲", product: "HM-320 Concrete Mixer", value: "$22,500", bl: "BL-OM-9021", etd: "15 May", eta: "02 Jun", status: "Customs" },
  { id: "EXP-2402", customer: "Arab Contractors", country: "Egypt", flag: "🇪🇬", product: "AP-200 Asphalt Plant", value: "$55,000", bl: "BL-EG-7710", etd: "10 May", eta: "28 May", status: "Sailed" },
  { id: "EXP-2403", customer: "Coteccons Group", country: "Vietnam", flag: "🇻🇳", product: "WB-150 Wheel Loader", value: "$28,000", bl: "BL-VN-4405", etd: "01 May", eta: "20 May", status: "Sailed" },
  { id: "EXP-2404", customer: "COSIDER Group", country: "Algeria", flag: "🇩🇿", product: "BT-400 Batching Plant", value: "$68,000", bl: "BL-DZ-1198", etd: "25 Apr", eta: "15 May", status: "Arrived" },
  { id: "EXP-2405", customer: "Bashundhara Group", country: "Bangladesh", flag: "🇧🇩", product: "DM-600 Drum Mix Plant", value: "$45,000", bl: "BL-BD-3321", etd: "20 Apr", eta: "05 May", status: "Delivered" },
  { id: "EXP-2406", customer: "SGTM Morocco", country: "Morocco", flag: "🇲🇦", product: "HM-320 Concrete Mixer", value: "$23,500", bl: "BL-MA-5501", etd: "18 May", eta: "10 Jun", status: "Customs" },
];

const statusStyles: Record<string, string> = {
  Customs: "bg-warning-muted text-warning",
  Sailed: "bg-info-muted text-info",
  Arrived: "bg-brand/10 text-brand",
  Delivered: "bg-success-muted text-success",
};

function DashCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div variants={itemVariants} className={cn("rounded-2xl border border-border bg-card p-5 dark:bg-card/80 dark:glass-card", className)}>
      {children}
    </motion.div>
  );
}

export default function ExportPage() {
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

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Map Placeholder */}
        <DashCard className="xl:col-span-1 flex flex-col items-center justify-center min-h-[300px] relative overflow-hidden bg-gradient-to-b from-card to-muted/20">
          <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'100%\' height=\'100%\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M... (SVG Map Path Placeholder) ...\' fill=\'%23ffffff\'/%3E%3C/svg%3E")',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }} />
          <Globe2 className="h-24 w-24 text-brand/20 mb-4 animate-[spin_60s_linear_infinite]" />
          <h3 className="font-semibold text-lg z-10">Global Reach</h3>
          <p className="text-sm text-muted-foreground z-10">11 Countries Active</p>
          <div className="mt-6 flex flex-wrap justify-center gap-2 z-10">
            {["🇴🇲", "🇪🇬", "🇻🇳", "🇩🇿", "🇧🇩", "🇲🇦", "🇦🇪", "🇸🇦", "🇰🇪", "🇹🇿", "🇳🇬"].map((flag, i) => (
              <span key={i} className="text-xl filter drop-shadow-sm">{flag}</span>
            ))}
          </div>
        </DashCard>

        {/* Export Table */}
        <DashCard className="xl:col-span-2 p-0 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-border flex justify-between items-center bg-muted/10">
            <h3 className="font-semibold">International Shipments</h3>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="h-8 gap-1.5"><Filter className="h-3.5 w-3.5" /> Filter</Button>
              <Button variant="outline" size="sm" className="h-8 gap-1.5"><Download className="h-3.5 w-3.5" /> Export</Button>
            </div>
          </div>
          
          <div className="overflow-x-auto flex-1">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Shipment / BL</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Destination</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Value (USD)</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">ETD</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">ETA</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {exportsData.map((exp) => (
                  <tr key={exp.id} className="border-b border-border/50 transition-colors duration-150 last:border-0 hover:bg-muted/20">
                    <td className="px-4 py-3">
                      <span className="text-sm font-medium">{exp.id}</span>
                      <span className="block text-[10px] text-muted-foreground font-mono">{exp.bl}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <span className="text-base">{exp.flag}</span>
                        <div className="flex flex-col">
                          <span className="text-sm font-medium">{exp.country}</span>
                          <span className="text-[10px] text-muted-foreground truncate w-32">{exp.customer}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm font-semibold text-success">{exp.value}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{exp.etd}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{exp.eta}</td>
                    <td className="px-4 py-3">
                      <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium", statusStyles[exp.status])}>
                        {exp.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DashCard>

      </div>
    </motion.div>
  );
}
