"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  ShieldAlert,
  Activity,
  Search,
  Filter,
  Plus,
  MoreHorizontal,
  Mail,
  Shield,
  ArrowUpDown,
  X,
  Check,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useSortableData } from "@/hooks/use-sortable-data";
import { EmptyState } from "@/components/ui/empty-state";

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
  { title: "System Users", value: "18", icon: Users, color: "#3B82F6", sub: "active accounts" },
  { title: "Roles Defined", value: "8", icon: Shield, color: "#7C6AF7", sub: "permission sets" },
  { title: "Active Sessions", value: "6", icon: Activity, color: "#10B981", sub: "currently online" },
];

const rolesData = [
  { name: "Super Admin", count: 2, desc: "Full system access including settings and billing.", color: "#EF4444" },
  { name: "Plant Head", count: 1, desc: "Access to all manufacturing and operations data.", color: "#3B82F6" },
  { name: "Sales Manager", count: 4, desc: "Can view and manage sales orders and quotations.", color: "#10B981" },
  { name: "QC Lead", count: 2, desc: "Access to quality module and NCR forms.", color: "#7C6AF7" },
  { name: "Accountant", count: 2, desc: "Access to finance, GST, and payroll modules.", color: "#F59E0B" },
];

interface SystemUser {
  id: string;
  name: string;
  email: string;
  role: string;
  lastLogin: string;
  status: "Active" | "Inactive" | "Locked";
  initials: string;
  color: string;
}

const users: SystemUser[] = [
  { id: "USR-01", name: "Chandra Prakash Sharma", email: "chandra@rosavagroup.com", role: "Super Admin", lastLogin: "Just now", status: "Active", initials: "CS", color: "#EF4444" },
  { id: "USR-02", name: "Sanjay Verma", email: "sanjay@rosavagroup.com", role: "Plant Head", lastLogin: "2 hours ago", status: "Active", initials: "SV", color: "#3B82F6" },
  { id: "USR-03", name: "Priya Nair", email: "priya@rosavagroup.com", role: "Sales Manager", lastLogin: "1 day ago", status: "Active", initials: "PN", color: "#10B981" },
  { id: "USR-04", name: "Amit Desai", email: "amit@rosavagroup.com", role: "QC Lead", lastLogin: "3 days ago", status: "Active", initials: "AD", color: "#7C6AF7" },
  { id: "USR-05", name: "Rahul Singh", email: "rahul@rosavagroup.com", role: "Sales Rep", lastLogin: "1 month ago", status: "Inactive", initials: "RS", color: "#6B7280" },
  { id: "USR-06", name: "Deepak Sharma", email: "deepak@rosavagroup.com", role: "Accountant", lastLogin: "5 mins ago", status: "Active", initials: "DS", color: "#F59E0B" },
  { id: "USR-07", name: "External Auditor", email: "audit@external.com", role: "Guest", lastLogin: "Never", status: "Locked", initials: "EA", color: "#EC4899" },
];

const statusStyles: Record<string, string> = {
  Active: "bg-success-muted text-success",
  Inactive: "bg-warning-muted text-warning",
  Locked: "bg-danger-muted text-danger",
};

const modulePermissions = ["Dashboard", "Sales", "Manufacturing", "Inventory", "Quality", "Accounts", "HR", "Settings"];

function DashCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div variants={itemVariants} className={cn("rounded-2xl border border-border bg-card p-5 dark:bg-card/80 dark:glass-card", className)}>
      {children}
    </motion.div>
  );
}

export default function UsersPage() {
  const [search, setSearch] = useState("");
  const [showAddDrawer, setShowAddDrawer] = useState(false);

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(search.toLowerCase()) || 
    u.email.toLowerCase().includes(search.toLowerCase()) ||
    u.role.toLowerCase().includes(search.toLowerCase())
  );

  const { items: sortedUsers, requestSort, sortConfig } = useSortableData(filteredUsers, { key: "id", direction: "asc" });

  const SortIcon = ({ columnKey }: { columnKey: keyof SystemUser }) => {
    if (sortConfig?.key === columnKey) {
      return <ArrowUpDown className={cn("ml-1 h-3 w-3", sortConfig.direction === "asc" ? "text-brand" : "text-brand rotate-180")} />;
    }
    return <ArrowUpDown className="ml-1 h-3 w-3 opacity-20 group-hover:opacity-100" />;
  };

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="relative space-y-6 flex flex-col h-[calc(100vh-8rem)]">
      
      {/* Top Section: KPIs & Roles */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 shrink-0">
        <div className="lg:col-span-1 space-y-4">
          {kpis.map((kpi) => {
            const Icon = kpi.icon;
            return (
              <DashCard key={kpi.title} className="p-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl" style={{ backgroundColor: `${kpi.color}15` }}>
                    <Icon className="h-6 w-6" style={{ color: kpi.color }} />
                  </div>
                  <div>
                    <p className="text-2xl font-semibold tracking-tight">{kpi.value}</p>
                    <p className="text-xs font-medium text-muted-foreground">{kpi.title}</p>
                  </div>
                </div>
              </DashCard>
            );
          })}
        </div>

        <DashCard className="lg:col-span-3 p-0 overflow-hidden flex flex-col">
           <div className="p-4 border-b border-border bg-muted/10">
            <h3 className="font-semibold text-sm">Roles & Permissions Overview</h3>
          </div>
          <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 overflow-y-auto">
            {rolesData.map(role => (
              <div key={role.name} className="border border-border/50 rounded-xl p-4 bg-muted/5 hover:bg-muted/20 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-sm font-semibold flex items-center gap-1.5" style={{ color: role.color }}>
                    <ShieldAlert className="h-3.5 w-3.5" /> {role.name}
                  </span>
                  <span className="text-xs font-medium bg-background px-2 py-0.5 rounded-full border border-border">{role.count} Users</span>
                </div>
                <p className="text-xs text-muted-foreground">{role.desc}</p>
              </div>
            ))}
          </div>
        </DashCard>
      </div>

      {/* Main Users Table */}
      <DashCard className="flex-1 flex flex-col overflow-hidden p-0 min-h-0">
        <div className="p-4 border-b border-border flex justify-between items-center bg-muted/10 flex-wrap gap-4">
          <h3 className="font-semibold">User Management</h3>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input 
                placeholder="Search user or role..." 
                className="h-9 w-64 pl-9 text-sm" 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Button size="sm" className="h-9 gap-1.5 bg-brand hover:bg-brand-dark text-white" onClick={() => setShowAddDrawer(true)}>
              <Plus className="h-3.5 w-3.5" /> Add User
            </Button>
          </div>
        </div>
        
        <div className="overflow-x-auto flex-1">
          {sortedUsers.length === 0 ? (
            <EmptyState 
              title="No users found" 
              description="No users match your current search query."
              onAction={() => setSearch("")}
            />
          ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground cursor-pointer group" onClick={() => requestSort("name")}>
                    <div className="flex items-center">User <SortIcon columnKey="name" /></div>
                  </th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground cursor-pointer group" onClick={() => requestSort("role")}>
                    <div className="flex items-center">Role <SortIcon columnKey="role" /></div>
                  </th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground cursor-pointer group" onClick={() => requestSort("lastLogin")}>
                    <div className="flex items-center">Last Login <SortIcon columnKey="lastLogin" /></div>
                  </th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground cursor-pointer group" onClick={() => requestSort("status")}>
                    <div className="flex items-center">Status <SortIcon columnKey="status" /></div>
                  </th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {sortedUsers.map((user) => (
                  <tr key={user.id} className="border-b border-border/50 hover:bg-muted/20 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="text-xs font-semibold" style={{ backgroundColor: `${user.color}20`, color: user.color }}>
                            {user.initials}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium">{user.name}</p>
                          <p className="text-[10px] text-muted-foreground">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium border" style={{ color: user.color, borderColor: `${user.color}30`, backgroundColor: `${user.color}10` }}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">{user.lastLogin}</td>
                    <td className="px-4 py-3">
                      <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium", statusStyles[user.status])}>
                        {user.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex justify-end gap-1">
                        <button className="h-7 w-7 inline-flex items-center justify-center rounded hover:bg-muted text-muted-foreground"><Mail className="h-3.5 w-3.5" /></button>
                        <button className="h-7 w-7 inline-flex items-center justify-center rounded hover:bg-muted text-muted-foreground"><MoreHorizontal className="h-4 w-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </DashCard>

      {/* Add User Drawer */}
      <AnimatePresence>
        {showAddDrawer && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} 
              className="fixed inset-0 bg-background/50 backdrop-blur-sm z-40"
              onClick={() => setShowAddDrawer(false)}
            />
            <motion.div
              variants={slideInVariants} initial="hidden" animate="visible" exit="exit"
              className="fixed inset-y-0 right-0 w-full max-w-md bg-card border-l border-border z-50 flex flex-col shadow-2xl"
            >
              <div className="p-4 border-b border-border flex justify-between items-center bg-muted/10">
                <h3 className="font-semibold text-lg">Add New User</h3>
                <Button variant="ghost" size="icon" onClick={() => setShowAddDrawer(false)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <div className="flex-1 overflow-y-auto p-5 space-y-6">
                <div className="space-y-4">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Basic Details</h4>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-muted-foreground">Full Name</label>
                    <Input placeholder="e.g. John Doe" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-muted-foreground">Email Address</label>
                    <Input type="email" placeholder="john@rosavagroup.com" />
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t border-border">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Role & Access</h4>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-muted-foreground">System Role</label>
                    <select className="w-full h-10 px-3 rounded-md border border-border bg-background text-sm focus:outline-none focus:ring-1 focus:ring-brand">
                      <option>Select Role...</option>
                      {rolesData.map(r => <option key={r.name}>{r.name}</option>)}
                      <option>Custom Role</option>
                    </select>
                  </div>
                  
                  <div className="space-y-2 pt-2">
                    <label className="text-xs font-medium text-muted-foreground">Module Permissions</label>
                    <div className="grid grid-cols-2 gap-2">
                      {modulePermissions.map(mod => (
                        <label key={mod} className="flex items-center gap-2 p-2 rounded-md border border-border hover:bg-muted/50 cursor-pointer">
                          <div className="relative flex h-4 w-4 items-center justify-center rounded border border-brand bg-brand">
                            <Check className="h-3 w-3 text-white" />
                          </div>
                          <span className="text-xs font-medium">{mod}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 border-t border-border bg-muted/10 flex gap-3">
                <Button variant="outline" className="flex-1" onClick={() => setShowAddDrawer(false)}>Cancel</Button>
                <Button className="flex-1 bg-brand hover:bg-brand-dark text-white">Create User</Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </motion.div>
  );
}
