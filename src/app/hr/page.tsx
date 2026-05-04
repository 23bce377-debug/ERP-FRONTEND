"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  UserCheck,
  UserMinus,
  IndianRupee,
  Search,
  Filter,
  MoreHorizontal,
  Mail,
  Phone,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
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
  { title: "Total Employees", value: "50", icon: Users, color: "#3B82F6", sub: "Active headcount" },
  { title: "Present Today", value: "44", icon: UserCheck, color: "#10B981", sub: "88% attendance" },
  { title: "On Leave", value: "4", icon: UserMinus, color: "#F59E0B", sub: "2 unapproved" },
  { title: "Monthly Payroll", value: "₹18.4L", icon: IndianRupee, color: "#7C6AF7", sub: "Estimated for May" },
];

// ===== CHART DATA =====
const deptData = [
  { name: "Manufacturing", value: 40, color: "#3B82F6" },
  { name: "Sales", value: 15, color: "#10B981" },
  { name: "Quality", value: 12, color: "#7C6AF7" },
  { name: "Accounts", value: 10, color: "#F59E0B" },
  { name: "Others", value: 23, color: "#6B7280" },
];

// ===== EMPLOYEE DATA =====
interface Employee {
  id: string;
  name: string;
  initials: string;
  color: string;
  dept: string;
  role: string;
  ctc: string;
  status: "Active" | "On Leave" | "Notice Period";
}

const employees: Employee[] = [
  { id: "EMP-001", name: "Chandra Prakash Sharma", initials: "CS", color: "#3B82F6", dept: "Management", role: "Plant Head", ctc: "₹24.0L", status: "Active" },
  { id: "EMP-012", name: "Sanjay Verma", initials: "SV", color: "#10B981", dept: "Manufacturing", role: "Production Manager", ctc: "₹18.5L", status: "Active" },
  { id: "EMP-018", name: "Amit Desai", initials: "AD", color: "#7C6AF7", dept: "Quality", role: "QC Lead", ctc: "₹14.2L", status: "Active" },
  { id: "EMP-024", name: "Priya Nair", initials: "PN", color: "#EC4899", dept: "Sales", role: "Sales Exec", ctc: "₹8.5L", status: "On Leave" },
  { id: "EMP-029", name: "Rahul Singh", initials: "RS", color: "#F59E0B", dept: "Manufacturing", role: "Welder", ctc: "₹4.8L", status: "Active" },
  { id: "EMP-033", name: "Deepak Sharma", initials: "DS", color: "#6B7280", dept: "Accounts", role: "Accountant", ctc: "₹6.2L", status: "Notice Period" },
];

const statusStyles: Record<string, string> = {
  Active: "bg-success-muted text-success",
  "On Leave": "bg-warning-muted text-warning",
  "Notice Period": "bg-danger-muted text-danger",
};

function DashCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div variants={itemVariants} className={cn("rounded-2xl border border-border bg-card p-5 dark:bg-card/80 dark:glass-card", className)}>
      {children}
    </motion.div>
  );
}

// Custom Tooltip for Donut
const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border border-border bg-card p-2 shadow-xl text-xs">
        <span className="font-medium">{payload[0].name}:</span> {payload[0].value}%
      </div>
    );
  }
  return null;
};

export default function HRPage() {
  const [showPayrollModal, setShowPayrollModal] = useState(false);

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

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Main Employee Table */}
        <DashCard className="lg:col-span-3 p-0 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-muted/10">
            <h3 className="font-semibold">Employee Directory</h3>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Search employee..." className="h-9 w-64 pl-9 text-sm" />
              </div>
              <Button variant="outline" size="sm" className="h-9 gap-1.5"><Filter className="h-3.5 w-3.5" /> Filter</Button>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Employee</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Department</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Role / Designation</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">CTC</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {employees.map((emp) => (
                  <tr key={emp.id} className="border-b border-border/50 hover:bg-muted/20 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="text-xs font-semibold" style={{ backgroundColor: `${emp.color}20`, color: emp.color }}>
                            {emp.initials}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium">{emp.name}</p>
                          <p className="text-[10px] text-muted-foreground">{emp.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm">{emp.dept}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{emp.role}</td>
                    <td className="px-4 py-3 text-sm font-medium">{emp.ctc}</td>
                    <td className="px-4 py-3">
                      <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium", statusStyles[emp.status])}>
                        {emp.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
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

        {/* Sidebar Panel */}
        <div className="space-y-6">
          <DashCard className="flex flex-col items-center text-center">
            <h3 className="font-semibold text-sm self-start mb-6 w-full border-b border-border pb-2">Payroll Actions</h3>
            <div className="bg-success/10 h-16 w-16 rounded-full flex items-center justify-center mb-4">
              <IndianRupee className="h-8 w-8 text-success" />
            </div>
            <h4 className="font-semibold text-lg mb-1">May 2026 Payroll</h4>
            <p className="text-xs text-muted-foreground mb-6">44 employees eligible for payout</p>
            <Button 
              className="w-full bg-success hover:bg-success/90 text-white font-medium"
              onClick={() => setShowPayrollModal(true)}
            >
              Run Payroll
            </Button>
          </DashCard>

          <DashCard>
            <h3 className="font-semibold text-sm border-b border-border pb-2 mb-4">Department Breakdown</h3>
            <div className="h-48 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={deptData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={2}
                    dataKey="value"
                    stroke="none"
                  >
                    {deptData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              {/* Center Text */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-xl font-bold">50</span>
                <span className="text-[10px] text-muted-foreground uppercase">Staff</span>
              </div>
            </div>
            
            <div className="mt-4 space-y-2">
              {deptData.map(dept => (
                <div key={dept.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full" style={{ backgroundColor: dept.color }} />
                    <span className="text-muted-foreground">{dept.name}</span>
                  </div>
                  <span className="font-medium">{dept.value}%</span>
                </div>
              ))}
            </div>
          </DashCard>
        </div>
      </div>

      {/* Payroll Confirmation Modal */}
      <AnimatePresence>
        {showPayrollModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-0">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
              onClick={() => setShowPayrollModal(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl z-10"
            >
              <h3 className="text-lg font-semibold mb-2">Confirm Payroll Run</h3>
              <p className="text-sm text-muted-foreground mb-6">You are about to initiate the payroll process for May 2026. This will process payments for 44 eligible employees totaling ₹18.4L.</p>
              
              <div className="bg-muted/30 rounded-lg p-4 mb-6 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Basic Pay:</span>
                  <span className="font-medium">₹12,40,000</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Allowances:</span>
                  <span className="font-medium">₹4,20,000</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Deductions (PF/TDS):</span>
                  <span className="font-medium text-danger">- ₹1,20,000</span>
                </div>
                <div className="pt-2 border-t border-border flex justify-between text-sm font-bold">
                  <span>Net Payable:</span>
                  <span className="text-success">₹15,40,000</span>
                </div>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" className="flex-1" onClick={() => setShowPayrollModal(false)}>Cancel</Button>
                <Button className="flex-1 bg-success hover:bg-success/90 text-white" onClick={() => setShowPayrollModal(false)}>Confirm & Run</Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
