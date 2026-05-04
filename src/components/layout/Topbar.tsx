"use client";

import { useTheme } from "next-themes";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bell,
  Sun,
  Moon,
  ChevronRight,
  LogOut,
  User,
  Settings,
  Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { useSidebar } from "./Sidebar";
import { useEffect, useState } from "react";

const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/analytics": "Analytics",
  "/sales": "Sales & Orders",
  "/quotation": "Quotations & Estimation",
  "/customers": "Customer Management",
  "/crm": "CRM & Leads",
  "/manufacturing": "Manufacturing & Production",
  "/bom": "Bill of Materials",
  "/inventory": "Inventory Management",
  "/quality": "Quality Control",
  "/dispatch": "Dispatch & Delivery",
  "/export": "Export & Logistics",
  "/aftersales": "After-Sales & Service",
  "/assets": "Asset & Plant Maintenance",
  "/spares": "Spare Parts Management",
  "/purchase": "Purchase Orders",
  "/vendors": "Vendor Management",
  "/accounts": "Accounts & Finance",
  "/gst": "GST & Tax",
  "/hr": "HR & Payroll",
  "/attendance": "Attendance & Leave",
  "/invoices": "Invoices",
  "/hse": "Health, Safety & Environment",
  "/help": "Help & Support",
};

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="h-9 w-9" />;

  const isDark = theme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-muted/50 text-muted-foreground transition-all duration-200 hover:bg-muted hover:text-foreground"
      aria-label="Toggle theme"
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.div
            key="sun"
            initial={{ rotate: -90, scale: 0, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: 90, scale: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Sun className="h-4 w-4" />
          </motion.div>
        ) : (
          <motion.div
            key="moon"
            initial={{ rotate: 90, scale: 0, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: -90, scale: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Moon className="h-4 w-4" />
          </motion.div>
        )}
      </AnimatePresence>
    </button>
  );
}

export function Topbar() {
  const pathname = usePathname();
  const { collapsed } = useSidebar();

  const pageTitle = pageTitles[pathname] || "Dashboard";
  const breadcrumbSegments = pathname
    .split("/")
    .filter(Boolean)
    .map((seg) => seg.charAt(0).toUpperCase() + seg.slice(1).replace(/-/g, " "));

  return (
    <motion.header
      initial={false}
      className={cn(
        "fixed top-0 right-0 left-0 z-30 h-16 border-b border-border bg-card/80 dark:bg-[#0A0A0F]/80 glass transition-all duration-300 ease-in-out",
        collapsed ? "md:left-[64px]" : "md:left-[240px]"
      )}
    >
      <div className="flex h-full items-center justify-between px-6">
        {/* Left: Breadcrumb + Title */}
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span>Rosava</span>
            {breadcrumbSegments.map((segment, i) => (
              <span key={i} className="flex items-center gap-1.5">
                <ChevronRight className="h-3 w-3" />
                <span
                  className={cn(
                    i === breadcrumbSegments.length - 1 && "text-foreground font-medium"
                  )}
                >
                  {segment}
                </span>
              </span>
            ))}
          </div>
          <h1 className="text-lg font-semibold tracking-tight">{pageTitle}</h1>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle />

          {/* Command Menu Trigger */}
          <button 
            className="hidden sm:flex items-center gap-2 h-9 px-3 rounded-xl bg-muted/50 text-sm text-muted-foreground transition-all duration-200 hover:bg-muted hover:text-foreground border border-transparent hover:border-border mr-2"
            onClick={() => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', metaKey: true }))}
          >
            <Search className="h-4 w-4" />
            <span className="mr-4">Search...</span>
            <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-background px-1.5 font-mono text-[10px] font-medium opacity-100">
              <span className="text-xs">⌘</span>K
            </kbd>
          </button>

          {/* Notification dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-muted/50 text-muted-foreground transition-all duration-200 hover:bg-muted hover:text-foreground">
                <Bell className="h-4 w-4" />
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-brand text-[9px] font-bold text-white">
                  3
                </span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <div className="flex items-center justify-between px-4 py-3 border-b border-border">
                <p className="text-sm font-semibold">Notifications</p>
                <span className="text-xs text-brand cursor-pointer hover:underline">Mark all as read</span>
              </div>
              <div className="max-h-[300px] overflow-y-auto">
                <DropdownMenuItem className="flex flex-col items-start gap-1 p-3 cursor-pointer">
                  <div className="flex items-center gap-2 w-full">
                    <span className="h-2 w-2 rounded-full bg-danger"></span>
                    <p className="text-sm font-medium">Low stock alert</p>
                    <span className="text-[10px] text-muted-foreground ml-auto">10m ago</span>
                  </div>
                  <p className="text-xs text-muted-foreground pl-4">Bearing 6312 ZZ is below minimum stock level.</p>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="flex flex-col items-start gap-1 p-3 cursor-pointer">
                  <div className="flex items-center gap-2 w-full">
                    <span className="h-2 w-2 rounded-full bg-brand"></span>
                    <p className="text-sm font-medium">New lead from IndiaMart</p>
                    <span className="text-[10px] text-muted-foreground ml-auto">1h ago</span>
                  </div>
                  <p className="text-xs text-muted-foreground pl-4">Inquiry received for 20T EOT Crane.</p>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="flex flex-col items-start gap-1 p-3 cursor-pointer">
                  <div className="flex items-center gap-2 w-full">
                    <span className="h-2 w-2 rounded-full bg-warning"></span>
                    <p className="text-sm font-medium">Overdue PO</p>
                    <span className="text-[10px] text-muted-foreground ml-auto">2h ago</span>
                  </div>
                  <p className="text-xs text-muted-foreground pl-4">PO-8815 from L&T Switchgear is past delivery date.</p>
                </DropdownMenuItem>
              </div>
              <div className="p-2 border-t border-border">
                <Button variant="ghost" className="w-full text-xs h-8">View all notifications</Button>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* User dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="ml-1 flex items-center gap-2.5 rounded-xl px-2 py-1.5 transition-colors duration-200 hover:bg-muted">
                <Avatar className="h-8 w-8 border-2 border-brand/30">
                  <AvatarFallback className="bg-brand/10 text-xs font-semibold text-brand">
                    CS
                  </AvatarFallback>
                </Avatar>
                <div className="hidden flex-col text-left md:flex">
                  <span className="text-sm font-medium">Chandra P.</span>
                  <span className="text-[11px] text-muted-foreground">
                    Admin
                  </span>
                </div>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <div className="px-2 py-2">
                <p className="text-sm font-medium">Chandra Prakash Sharma</p>
                <p className="text-xs text-muted-foreground">
                  chandra@rosavagroup.com
                </p>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <User className="mr-2 h-4 w-4" />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">
                <LogOut className="mr-2 h-4 w-4" />
                Log Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </motion.header>
  );
}
