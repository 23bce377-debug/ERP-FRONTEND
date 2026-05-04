"use client";

import { motion } from "framer-motion";
import {
  CalendarDays,
  Clock,
  CheckCircle2,
  XCircle,
  CalendarClock,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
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

// ===== DATA =====
const todayAttendance = [
  { name: "Sanjay Verma", role: "Production Mgr", in: "08:15 AM", out: "-", hours: "4h 15m", status: "Present", color: "#10B981", initial: "SV" },
  { name: "Amit Desai", role: "QC Lead", in: "08:45 AM", out: "-", hours: "3h 45m", status: "Present", color: "#7C6AF7", initial: "AD" },
  { name: "Priya Nair", role: "Sales Exec", in: "-", out: "-", hours: "-", status: "On Leave", color: "#EC4899", initial: "PN" },
  { name: "Rahul Singh", role: "Welder", in: "09:10 AM", out: "-", hours: "3h 20m", status: "Late", color: "#F59E0B", initial: "RS" },
  { name: "Deepak Sharma", role: "Accountant", in: "-", out: "-", hours: "-", status: "Absent", color: "#6B7280", initial: "DS" },
];

const statusStyles: Record<string, string> = {
  Present: "bg-success-muted text-success",
  "On Leave": "bg-brand/10 text-brand",
  Late: "bg-warning-muted text-warning",
  Absent: "bg-danger-muted text-danger",
};

const leaveRequests = [
  { id: 1, name: "Sanjay Verma", type: "Sick Leave", dates: "12 May - 13 May", days: 2, status: "Pending", initial: "SV", color: "#10B981" },
  { id: 2, name: "Priya Nair", type: "Casual Leave", dates: "20 May - 24 May", days: 5, status: "Pending", initial: "PN", color: "#EC4899" },
];

// Generate dummy calendar heatmap data
const generateHeatmap = () => {
  const days = [];
  for (let i = 1; i <= 31; i++) {
    // Weekends
    if (i % 7 === 6 || i % 7 === 0) {
      days.push({ day: i, status: "holiday" });
    } else if (i === 12 || i === 13) {
      days.push({ day: i, status: "leave" });
    } else if (i === 18) {
      days.push({ day: i, status: "absent" });
    } else {
      days.push({ day: i, status: "present" });
    }
  }
  return days;
};
const calendarDays = generateHeatmap();

function DashCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div variants={itemVariants} className={cn("rounded-2xl border border-border bg-card p-5 dark:bg-card/80 dark:glass-card", className)}>
      {children}
    </motion.div>
  );
}

export default function AttendancePage() {
  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Col: Calendar & Balances */}
        <div className="space-y-6">
          {/* Calendar Heatmap */}
          <DashCard>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-sm">My Attendance Heatmap</h3>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="h-7 w-7"><ChevronLeft className="h-4 w-4" /></Button>
                <span className="text-xs font-medium w-16 text-center">May 2026</span>
                <Button variant="ghost" size="icon" className="h-7 w-7"><ChevronRight className="h-4 w-4" /></Button>
              </div>
            </div>
            
            <div className="grid grid-cols-7 gap-1 text-center mb-2">
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                <div key={i} className="text-[10px] font-medium text-muted-foreground">{d}</div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1.5">
              {/* Pad start of month */}
              <div className="aspect-square"></div>
              <div className="aspect-square"></div>
              <div className="aspect-square"></div>
              <div className="aspect-square"></div>
              
              {calendarDays.map((d) => (
                <div 
                  key={d.day} 
                  className={cn(
                    "aspect-square rounded flex items-center justify-center text-xs font-medium cursor-pointer transition-transform hover:scale-110",
                    d.status === "present" ? "bg-success/20 text-success" :
                    d.status === "absent" ? "bg-danger/20 text-danger" :
                    d.status === "leave" ? "bg-brand/20 text-brand" :
                    "bg-muted/50 text-muted-foreground/50"
                  )}
                >
                  {d.day}
                </div>
              ))}
            </div>
            
            <div className="flex justify-between items-center mt-4 pt-4 border-t border-border text-[10px]">
              <div className="flex items-center gap-1"><div className="h-2 w-2 rounded bg-success/40" /> Present</div>
              <div className="flex items-center gap-1"><div className="h-2 w-2 rounded bg-brand/40" /> Leave</div>
              <div className="flex items-center gap-1"><div className="h-2 w-2 rounded bg-danger/40" /> Absent</div>
              <div className="flex items-center gap-1"><div className="h-2 w-2 rounded bg-muted/50" /> Holiday</div>
            </div>
          </DashCard>

          {/* Leave Balances */}
          <DashCard>
            <h3 className="font-semibold text-sm mb-4">My Leave Balance</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-muted/20 border border-border/50 rounded-lg p-3 text-center">
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1">Casual (CL)</p>
                <p className="text-xl font-bold">04</p>
                <p className="text-[9px] text-muted-foreground">of 12 used</p>
              </div>
              <div className="bg-muted/20 border border-border/50 rounded-lg p-3 text-center">
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1">Sick (SL)</p>
                <p className="text-xl font-bold">02</p>
                <p className="text-[9px] text-muted-foreground">of 8 used</p>
              </div>
              <div className="bg-muted/20 border border-border/50 rounded-lg p-3 text-center">
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1">Earned (EL)</p>
                <p className="text-xl font-bold">12</p>
                <p className="text-[9px] text-muted-foreground">Available</p>
              </div>
              <div className="bg-muted/20 border border-border/50 rounded-lg p-3 text-center">
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1">Comp-off</p>
                <p className="text-xl font-bold">01</p>
                <p className="text-[9px] text-muted-foreground">Expires soon</p>
              </div>
            </div>
            <Button className="w-full mt-4 bg-brand hover:bg-brand-dark text-white text-xs h-8">Apply Leave</Button>
          </DashCard>
        </div>

        {/* Right Col: Today & Requests */}
        <div className="lg:col-span-2 space-y-6 flex flex-col">
          
          {/* Today's Attendance */}
          <DashCard className="flex-1 flex flex-col p-0 overflow-hidden">
            <div className="p-4 border-b border-border flex justify-between items-center bg-muted/10">
              <div>
                <h3 className="font-semibold text-sm">Today's Attendance</h3>
                <p className="text-xs text-muted-foreground mt-0.5">04 May 2026</p>
              </div>
              <div className="flex gap-2">
                <div className="bg-success/10 text-success text-xs font-medium px-2.5 py-1 rounded-md border border-success/20">44 Present</div>
                <div className="bg-danger/10 text-danger text-xs font-medium px-2.5 py-1 rounded-md border border-danger/20">6 Absent/Leave</div>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Employee</th>
                    <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Check-in</th>
                    <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Check-out</th>
                    <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Hours</th>
                    <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {todayAttendance.map((emp, i) => (
                    <tr key={i} className="border-b border-border/50 hover:bg-muted/20 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-7 w-7">
                            <AvatarFallback className="text-[10px] font-semibold" style={{ backgroundColor: `${emp.color}20`, color: emp.color }}>
                              {emp.initial}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="text-sm font-medium">{emp.name}</p>
                            <p className="text-[10px] text-muted-foreground">{emp.role}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm font-medium">{emp.in}</td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">{emp.out}</td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">{emp.hours}</td>
                      <td className="px-4 py-3">
                        <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium", statusStyles[emp.status])}>
                          {emp.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </DashCard>

          {/* Pending Leave Approvals */}
          <DashCard className="p-0 overflow-hidden">
             <div className="p-4 border-b border-border bg-muted/10">
              <h3 className="font-semibold text-sm">Pending Leave Approvals</h3>
            </div>
            <div className="p-2 space-y-2">
              {leaveRequests.map((req) => (
                <div key={req.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-3 rounded-lg border border-border bg-muted/10 hover:bg-muted/20 transition-colors">
                  <div className="flex items-start gap-3 mb-3 sm:mb-0">
                    <Avatar className="h-8 w-8 mt-0.5">
                      <AvatarFallback className="text-xs font-semibold" style={{ backgroundColor: `${req.color}20`, color: req.color }}>
                        {req.initial}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">{req.name} <span className="text-xs text-muted-foreground font-normal ml-2">requested {req.type}</span></p>
                      <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><CalendarDays className="h-3 w-3" /> {req.dates}</span>
                        <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {req.days} days</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 w-full sm:w-auto">
                    <Button variant="outline" size="sm" className="flex-1 text-danger border-danger/20 hover:bg-danger/10 hover:text-danger h-8">Reject</Button>
                    <Button size="sm" className="flex-1 bg-success hover:bg-success/90 text-white h-8">Approve</Button>
                  </div>
                </div>
              ))}
            </div>
          </DashCard>

        </div>
      </div>
    </motion.div>
  );
}
