"use client";

import { motion } from "framer-motion";
import {
  FileCheck2,
  AlertCircle,
  ExternalLink,
  Wallet,
  Receipt,
  FileText,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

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
  { title: "Input Tax Credit (ITC)", value: "₹1.4L", icon: Wallet, color: "#10B981", sub: "Available balance" },
  { title: "Output Tax Liability", value: "₹5.2L", icon: Receipt, color: "#F59E0B", sub: "Current month" },
  { title: "Net GST Payable", value: "₹3.8L", icon: AlertCircle, color: "#EF4444", sub: "Due on 20 May 2026", alert: true },
];

function DashCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div variants={itemVariants} className={cn("rounded-2xl border border-border bg-card dark:bg-card/80 dark:glass-card", className)}>
      {children}
    </motion.div>
  );
}

export default function GSTPage() {
  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      
      {/* Top Banner - Company GSTIN */}
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-5 rounded-2xl border border-brand/20 bg-brand/5 dark:bg-brand/10">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">Rosava Heavy Machinery Pvt Ltd</h2>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-sm text-muted-foreground">GSTIN:</span>
            <span className="font-mono font-bold tracking-wider px-2 py-0.5 rounded bg-background border border-border text-foreground">08AABCR1234F1ZP</span>
          </div>
        </div>
        <Button className="mt-4 sm:mt-0 bg-brand hover:bg-brand-dark text-white gap-2">
          <ExternalLink className="h-4 w-4" /> Go to GST Portal
        </Button>
      </motion.div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <DashCard key={kpi.title} className={cn("p-5", kpi.alert && "border-danger/30 bg-danger/5")}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-muted-foreground">{kpi.title}</p>
                  <p className={cn("mt-1 text-3xl font-semibold tracking-tight", kpi.alert && "text-danger")}>{kpi.value}</p>
                  <p className={cn("mt-1 text-[11px]", kpi.alert ? "text-danger/80 font-medium" : "text-muted-foreground")}>{kpi.sub}</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl" style={{ backgroundColor: `${kpi.color}15` }}>
                  <Icon className="h-6 w-6" style={{ color: kpi.color }} />
                </div>
              </div>
            </DashCard>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Tax Calculation Breakdown */}
        <DashCard className="lg:col-span-1 p-0 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-border bg-muted/10">
            <h3 className="font-semibold">Tax Liability Breakdown</h3>
            <p className="text-xs text-muted-foreground">For period: April 2026</p>
          </div>
          <div className="p-5 space-y-4 flex-1">
            <div className="space-y-3 pb-4 border-b border-border">
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">IGST</span>
                <span className="font-medium">₹2,80,000</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">CGST</span>
                <span className="font-medium">₹1,20,000</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">SGST</span>
                <span className="font-medium">₹1,20,000</span>
              </div>
            </div>
            
            <div className="flex justify-between items-center text-sm font-semibold">
              <span>Total Output Tax</span>
              <span>₹5,20,000</span>
            </div>
            
            <div className="flex justify-between items-center text-sm text-success pb-4 border-b border-border">
              <span>Less: Input Tax Credit (ITC)</span>
              <span>- ₹1,40,000</span>
            </div>
            
            <div className="flex justify-between items-center text-base font-bold text-danger pt-2">
              <span>Net Tax Payable</span>
              <span>₹3,80,000</span>
            </div>
          </div>
          <div className="p-4 border-t border-border bg-muted/10">
            <Button className="w-full bg-danger hover:bg-danger/90 text-white">Pay Now via Portal</Button>
          </div>
        </DashCard>

        {/* GSTR Returns Status */}
        <DashCard className="lg:col-span-2 p-0 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-border bg-muted/10">
            <h3 className="font-semibold">GSTR Filing Status</h3>
            <p className="text-xs text-muted-foreground">Recent statutory filings and upcoming deadlines</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Return Type</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Period</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Due Date</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Filed Date</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50 bg-warning/5 hover:bg-warning/10 transition-colors">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-warning" />
                      <span className="text-sm font-semibold">GSTR-3B</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-sm">Apr 2026</td>
                  <td className="px-4 py-4 text-sm font-medium text-danger">20 May 2026</td>
                  <td className="px-4 py-4 text-sm text-muted-foreground">-</td>
                  <td className="px-4 py-4">
                    <span className="inline-flex items-center rounded-full bg-warning-muted px-2 py-0.5 text-[10px] font-medium text-warning">Not Filed</span>
                  </td>
                </tr>
                <tr className="border-b border-border/50 hover:bg-muted/20 transition-colors">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <FileCheck2 className="h-4 w-4 text-success" />
                      <span className="text-sm font-semibold">GSTR-1</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-sm">Apr 2026</td>
                  <td className="px-4 py-4 text-sm">11 May 2026</td>
                  <td className="px-4 py-4 text-sm text-success font-medium">10 May 2026</td>
                  <td className="px-4 py-4">
                    <span className="inline-flex items-center rounded-full bg-success-muted px-2 py-0.5 text-[10px] font-medium text-success">Filed</span>
                  </td>
                </tr>
                <tr className="border-b border-border/50 hover:bg-muted/20 transition-colors">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <FileCheck2 className="h-4 w-4 text-success" />
                      <span className="text-sm font-semibold">GSTR-3B</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-sm">Mar 2026</td>
                  <td className="px-4 py-4 text-sm">20 Apr 2026</td>
                  <td className="px-4 py-4 text-sm text-muted-foreground">18 Apr 2026</td>
                  <td className="px-4 py-4">
                    <span className="inline-flex items-center rounded-full bg-success-muted px-2 py-0.5 text-[10px] font-medium text-success">Filed</span>
                  </td>
                </tr>
                <tr className="hover:bg-muted/20 transition-colors">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <FileCheck2 className="h-4 w-4 text-success" />
                      <span className="text-sm font-semibold">GSTR-1</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-sm">Mar 2026</td>
                  <td className="px-4 py-4 text-sm">11 Apr 2026</td>
                  <td className="px-4 py-4 text-sm text-muted-foreground">10 Apr 2026</td>
                  <td className="px-4 py-4">
                    <span className="inline-flex items-center rounded-full bg-success-muted px-2 py-0.5 text-[10px] font-medium text-success">Filed</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </DashCard>

      </div>
    </motion.div>
  );
}
