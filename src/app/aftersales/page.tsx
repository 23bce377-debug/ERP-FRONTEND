"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Wrench,
  AlertTriangle,
  CheckCircle2,
  FileBadge,
  Search,
  Filter,
  MoreHorizontal,
  X,
  Phone,
  Mail,
  Calendar,
  Clock,
  User,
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
const slideInVariants = {
  hidden: { x: "100%" },
  visible: { x: 0, transition: { type: "spring", damping: 25, stiffness: 200 } },
  exit: { x: "100%", transition: { ease: "easeInOut", duration: 0.2 } },
};

// ===== KPI DATA =====
const kpis = [
  { title: "Open Tickets", value: "6", icon: Wrench, color: "#3B82F6", sub: "active cases" },
  { title: "Overdue SLA", value: "3", icon: AlertTriangle, color: "#EF4444", sub: "requires escalation", pulse: true },
  { title: "Resolved MTD", value: "22", icon: CheckCircle2, color: "#10B981", sub: "85% first-time fix" },
  { title: "AMC Contracts", value: "18", icon: FileBadge, color: "#7C6AF7", sub: "2 expiring soon" },
];

// ===== TICKET DATA =====
type Priority = "High" | "Medium" | "Low";
type Status = "Open" | "In Progress" | "Waiting on Parts" | "Resolved";

interface Ticket {
  id: string;
  customer: string;
  machine: string;
  serial: string;
  issue: string;
  priority: Priority;
  status: Status;
  sla: string;
  overdue: boolean;
  engineer: string;
  initials: string;
  color: string;
}

const tickets: Ticket[] = [
  { id: "TKT-901", customer: "Tata Projects Ltd", machine: "CR-500 Stone Crusher", serial: "SN-24-CR-5002", issue: "Conveyor belt alignment issue causing excessive vibration", priority: "High", status: "In Progress", sla: "03 May", overdue: true, engineer: "Rahul S.", initials: "RS", color: "#3B82F6" },
  { id: "TKT-902", customer: "L&T Construction", machine: "HM-320 Concrete Mixer", serial: "SN-23-HM-3298", issue: "Hydraulic pump pressure drop during operation", priority: "High", status: "Open", sla: "04 May", overdue: true, engineer: "Chandra P.", initials: "CS", color: "#7C6AF7" },
  { id: "TKT-903", customer: "Al-Futtaim Industries", machine: "AP-200 Asphalt Plant", serial: "SN-22-AP-2011", issue: "Burner ignition failure intermittenly", priority: "Medium", status: "Waiting on Parts", sla: "06 May", overdue: false, engineer: "Amit D.", initials: "AD", color: "#10B981" },
  { id: "TKT-904", customer: "Coteccons Group", machine: "WB-150 Wheel Loader", serial: "SN-24-WB-1544", issue: "Bucket tilt cylinder seal leak", priority: "Low", status: "Open", sla: "10 May", overdue: false, engineer: "Sanjay V.", initials: "SV", color: "#F59E0B" },
  { id: "TKT-905", customer: "Bashundhara Group", machine: "DM-600 Drum Mix", serial: "SN-23-DM-6088", issue: "Control panel PLC communication error", priority: "High", status: "In Progress", sla: "02 May", overdue: true, engineer: "Rahul S.", initials: "RS", color: "#3B82F6" },
  { id: "TKT-906", customer: "COSIDER Group", machine: "BT-400 Batching Plant", serial: "SN-24-BT-4015", issue: "Scheduled AMC Inspection and Calibration", priority: "Low", status: "Open", sla: "15 May", overdue: false, engineer: "Amit D.", initials: "AD", color: "#10B981" },
];

const priorityStyles: Record<Priority, string> = {
  High: "bg-danger-muted text-danger border border-danger/30",
  Medium: "bg-warning-muted text-warning border border-warning/30",
  Low: "bg-success-muted text-success border border-success/30",
};

const statusStyles: Record<Status, string> = {
  Open: "bg-muted text-foreground",
  "In Progress": "bg-info-muted text-info",
  "Waiting on Parts": "bg-warning-muted text-warning",
  Resolved: "bg-success-muted text-success",
};

function DashCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div variants={itemVariants} className={cn("rounded-2xl border border-border bg-card dark:bg-card/80 dark:glass-card", className)}>
      {children}
    </motion.div>
  );
}

export default function AfterSalesPage() {
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);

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
                  <p className="mt-1 text-2xl font-semibold tracking-tight">
                    {kpi.value}
                    {kpi.pulse && <span className="ml-2 inline-flex h-2.5 w-2.5 rounded-full bg-danger animate-pulse" />}
                  </p>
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

      {/* Main Content Area */}
      <div className="flex-1 min-h-0 flex gap-6 overflow-hidden">
        
        {/* Ticket Table */}
        <DashCard className="flex-1 flex flex-col overflow-hidden">
          <div className="p-4 border-b border-border flex justify-between items-center bg-muted/10 shrink-0">
            <h3 className="font-semibold">Service Tickets</h3>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Search ticket or machine..." className="h-9 w-64 pl-9 text-sm" />
              </div>
              <Button variant="outline" size="sm" className="h-9 gap-1.5"><Filter className="h-3.5 w-3.5" /> Filter</Button>
            </div>
          </div>
          
          <div className="overflow-x-auto flex-1 scrollbar-thin">
            <table className="w-full">
              <thead className="sticky top-0 bg-card z-10 shadow-sm">
                <tr className="border-b border-border bg-muted/30">
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Ticket No</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Customer / Machine</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Issue Description</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground hidden lg:table-cell">Priority</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground hidden md:table-cell">Engineer</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">SLA Date</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {tickets.map((ticket) => (
                  <tr 
                    key={ticket.id} 
                    onClick={() => setSelectedTicket(ticket)}
                    className={cn(
                      "border-b border-border/50 transition-colors duration-150 last:border-0 cursor-pointer",
                      selectedTicket?.id === ticket.id ? "bg-brand/5 hover:bg-brand/10" : "hover:bg-muted/20"
                    )}
                  >
                    <td className="px-4 py-3 text-sm font-medium whitespace-nowrap">{ticket.id}</td>
                    <td className="px-4 py-3">
                      <span className="text-sm font-medium">{ticket.customer}</span>
                      <div className="text-[10px] text-muted-foreground flex items-center gap-1">
                        <Wrench className="h-3 w-3" /> {ticket.machine}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm truncate w-48 xl:w-64">{ticket.issue}</p>
                    </td>
                    <td className="px-4 py-3 hidden lg:table-cell">
                      <span className={cn("inline-flex rounded-md px-2 py-0.5 text-[10px] font-medium", priorityStyles[ticket.priority])}>
                        {ticket.priority}
                      </span>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <div className="flex items-center gap-2">
                        <Avatar className="h-6 w-6">
                          <AvatarFallback className="text-[9px] font-bold" style={{ backgroundColor: `${ticket.color}20`, color: ticket.color }}>
                            {ticket.initials}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-xs font-medium text-muted-foreground">{ticket.engineer}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className={cn("text-sm font-medium", ticket.overdue ? "text-danger" : "text-muted-foreground")}>
                        {ticket.sla}
                      </span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-medium", statusStyles[ticket.status])}>
                        {ticket.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DashCard>

        {/* Slide-over Ticket Drawer */}
        <AnimatePresence>
          {selectedTicket && (
            <>
              {/* Backdrop for mobile (optional) */}
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }} 
                className="fixed inset-0 bg-background/50 backdrop-blur-sm z-40 lg:hidden"
                onClick={() => setSelectedTicket(null)}
              />
              
              <motion.div
                variants={slideInVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="fixed inset-y-0 right-0 w-full max-w-sm lg:relative lg:w-96 bg-card border-l border-border z-50 flex flex-col shadow-2xl lg:shadow-none lg:rounded-2xl lg:border"
              >
                {/* Header */}
                <div className="p-4 border-b border-border flex justify-between items-center bg-muted/10">
                  <div>
                    <h3 className="font-semibold text-lg">{selectedTicket.id}</h3>
                    <span className={cn("inline-flex rounded-md px-2 py-0.5 text-[10px] font-medium mt-1", priorityStyles[selectedTicket.priority])}>
                      {selectedTicket.priority} Priority
                    </span>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => setSelectedTicket(null)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>

                {/* Body */}
                <div className="flex-1 overflow-y-auto p-5 space-y-6">
                  {/* Customer Info */}
                  <div>
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Customer Details</h4>
                    <div className="bg-muted/20 rounded-lg p-3 space-y-2">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">{selectedTicket.customer}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">+91 98765 43210</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">plant.manager@example.com</span>
                      </div>
                    </div>
                  </div>

                  {/* Machine Info */}
                  <div>
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Machine Details</h4>
                    <div className="bg-muted/20 rounded-lg p-3">
                      <p className="text-sm font-medium">{selectedTicket.machine}</p>
                      <p className="text-xs text-muted-foreground mt-1 font-mono">{selectedTicket.serial}</p>
                    </div>
                  </div>

                  {/* Issue */}
                  <div>
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Issue Description</h4>
                    <p className="text-sm leading-relaxed">{selectedTicket.issue}</p>
                  </div>

                  {/* Timeline Placeholder */}
                  <div>
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">Activity History</h4>
                    <div className="relative pl-4 space-y-4">
                      <div className="absolute left-[7px] top-1 bottom-1 w-px bg-border" />
                      
                      <div className="relative">
                        <div className="absolute -left-[13px] top-1.5 h-2 w-2 rounded-full bg-muted border border-border" />
                        <p className="text-xs font-medium">Ticket Created</p>
                        <p className="text-[10px] text-muted-foreground">01 May, 09:30 AM</p>
                      </div>
                      
                      <div className="relative">
                        <div className="absolute -left-[13px] top-1.5 h-2 w-2 rounded-full bg-muted border border-border" />
                        <p className="text-xs font-medium">Assigned to {selectedTicket.engineer}</p>
                        <p className="text-[10px] text-muted-foreground">01 May, 10:15 AM</p>
                      </div>
                      
                      {selectedTicket.status !== "Open" && (
                        <div className="relative">
                          <div className="absolute -left-[13px] top-1.5 h-2 w-2 rounded-full bg-brand" />
                          <p className="text-xs font-medium">Status changed to {selectedTicket.status}</p>
                          <p className="text-[10px] text-muted-foreground">02 May, 02:45 PM</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="p-4 border-t border-border bg-muted/10 gap-2 flex">
                  <Button variant="outline" className="flex-1 text-xs">Update Status</Button>
                  <Button className="flex-1 bg-brand hover:bg-brand-dark text-white text-xs">Add Note</Button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

      </div>
    </motion.div>
  );
}
