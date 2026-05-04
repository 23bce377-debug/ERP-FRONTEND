"use client";

import { motion } from "framer-motion";
import {
  Building2,
  AlertTriangle,
  Star,
  CheckCircle2,
  Search,
  Filter,
  Plus,
  MoreHorizontal,
  Mail,
  Phone,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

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
  { title: "Total Vendors", value: "48", icon: Building2, color: "#3B82F6", sub: "registered suppliers" },
  { title: "Approved", value: "42", icon: CheckCircle2, color: "#10B981", sub: "active status" },
  { title: "Under Review", value: "4", icon: AlertTriangle, color: "#F59E0B", sub: "pending KYC" },
  { title: "Avg Rating", value: "4.2", icon: Star, color: "#7C6AF7", sub: "out of 5.0" },
];

// ===== VENDOR DATA =====
type VendorStatus = "Approved" | "Under Review" | "Blacklisted";

interface Vendor {
  id: string;
  name: string;
  category: string;
  gstin: string;
  rating: number;
  outstanding: string;
  status: VendorStatus;
  initials: string;
  color: string;
}

const vendors: Vendor[] = [
  { id: "VEN-001", name: "Jindal Steel & Power", category: "Raw Material", gstin: "08AABCR1234F1Z1", rating: 4.8, outstanding: "₹12.4L", status: "Approved", initials: "JS", color: "#3B82F6" },
  { id: "VEN-002", name: "SKF Bearings India", category: "Components", gstin: "27AABCR1234F1Z2", rating: 4.5, outstanding: "₹4.8L", status: "Approved", initials: "SK", color: "#10B981" },
  { id: "VEN-003", name: "Balaji Traders", category: "Hardware", gstin: "08AABCR1234F1Z3", rating: 3.2, outstanding: "₹0", status: "Under Review", initials: "BT", color: "#F59E0B" },
  { id: "VEN-004", name: "XYZ Industrial Supply", category: "Consumables", gstin: "24AABCR1234F1Z4", rating: 1.5, outstanding: "₹0", status: "Blacklisted", initials: "XY", color: "#EF4444" },
  { id: "VEN-005", name: "Siemens Ltd", category: "Electrical", gstin: "27AABCR1234F1Z5", rating: 4.9, outstanding: "₹8.5L", status: "Approved", initials: "SL", color: "#7C6AF7" },
  { id: "VEN-006", name: "L&T Switchgear", category: "Electrical", gstin: "27AABCR1234F1Z6", rating: 4.6, outstanding: "₹1.8L", status: "Approved", initials: "LT", color: "#EC4899" },
];

const statusStyles: Record<VendorStatus, string> = {
  Approved: "bg-success-muted text-success border border-success/30",
  "Under Review": "bg-warning-muted text-warning border border-warning/30",
  Blacklisted: "bg-danger text-white border border-danger shadow-[0_0_8px_rgba(239,68,68,0.5)]",
};

function DashCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div variants={itemVariants} className={cn("rounded-2xl border border-border bg-card p-5 dark:bg-card/80 dark:glass-card", className)}>
      {children}
    </motion.div>
  );
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      <Star className={cn("h-3 w-3", rating >= 1 ? "fill-brand text-brand" : "text-muted")} />
      <Star className={cn("h-3 w-3", rating >= 2 ? "fill-brand text-brand" : "text-muted")} />
      <Star className={cn("h-3 w-3", rating >= 3 ? "fill-brand text-brand" : "text-muted")} />
      <Star className={cn("h-3 w-3", rating >= 4 ? "fill-brand text-brand" : "text-muted")} />
      <Star className={cn("h-3 w-3", rating >= 5 ? "fill-brand text-brand" : "text-muted")} />
      <span className="text-[10px] font-medium ml-1 text-muted-foreground">{rating.toFixed(1)}</span>
    </div>
  );
}

export default function VendorsPage() {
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

      <DashCard className="p-0 overflow-hidden flex flex-col">
        <div className="p-4 border-b border-border flex justify-between items-center bg-muted/10">
          <h3 className="font-semibold">Vendor Directory</h3>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search vendor name or GSTIN..." className="h-9 w-64 pl-9 text-sm" />
            </div>
            <Button variant="outline" size="sm" className="h-9 gap-1.5"><Filter className="h-3.5 w-3.5" /> Filter</Button>
            <Button size="sm" className="h-9 gap-1.5 bg-brand hover:bg-brand-dark text-white">
              <Plus className="h-3.5 w-3.5" /> Add Vendor
            </Button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Vendor Name</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Category</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">GSTIN</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Rating</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Outstanding (AP)</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
                <th className="px-4 py-3 text-right"></th>
              </tr>
            </thead>
            <tbody>
              {vendors.map((vendor) => (
                <tr key={vendor.id} className={cn("border-b border-border/50 hover:bg-muted/20 transition-colors", vendor.status === "Blacklisted" && "bg-danger/10 border-l-2 border-l-danger")}>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="text-xs font-semibold" style={{ backgroundColor: vendor.status === "Blacklisted" ? "#EF444420" : `${vendor.color}20`, color: vendor.status === "Blacklisted" ? "#EF4444" : vendor.color }}>
                          {vendor.initials}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className={cn("text-sm font-medium", vendor.status === "Blacklisted" && "text-danger")}>{vendor.name}</p>
                          {vendor.status === "Blacklisted" && <AlertTriangle className="h-3.5 w-3.5 text-danger" />}
                        </div>
                        <p className="text-[10px] text-muted-foreground">{vendor.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-sm text-muted-foreground">{vendor.category}</td>
                  <td className="px-4 py-4 text-sm font-mono text-muted-foreground">{vendor.gstin}</td>
                  <td className="px-4 py-4"><StarRating rating={vendor.rating} /></td>
                  <td className="px-4 py-4 text-sm font-medium">{vendor.outstanding}</td>
                  <td className="px-4 py-4">
                    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-medium", statusStyles[vendor.status])}>
                      {vendor.status}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <div className="flex justify-end gap-1">
                      <button className="h-7 w-7 inline-flex items-center justify-center rounded hover:bg-muted text-muted-foreground"><Mail className="h-3.5 w-3.5" /></button>
                      <button className="h-7 w-7 inline-flex items-center justify-center rounded hover:bg-muted text-muted-foreground"><Phone className="h-3.5 w-3.5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DashCard>
    </motion.div>
  );
}
