"use client";

import { useState, createContext, useContext } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Factory,
  Wrench,
  Users,
  Truck,
  FileText,
  BarChart3,
  Settings,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  Wallet,
  ClipboardList,
  Boxes,
  CalendarCheck,
  Shield,
  Globe,
  HeartPulse,
  Cpu,
  Receipt,
  Megaphone,
  Building2,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

// Sidebar context
interface SidebarContextType {
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
}

const SidebarContext = createContext<SidebarContextType>({
  collapsed: false,
  setCollapsed: () => {},
});

export const useSidebar = () => useContext(SidebarContext);

interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

const navigation: NavGroup[] = [
  {
    title: "Overview",
    items: [
      { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
      { label: "Analytics", href: "/analytics", icon: BarChart3 },
    ],
  },
  {
    title: "Sales & CRM",
    items: [
      { label: "Sales & Orders", href: "/sales", icon: ShoppingCart },
      { label: "Quotations", href: "/quotation", icon: FileText },
      { label: "Customers", href: "/customers", icon: Users },
      { label: "CRM & Leads", href: "/crm", icon: Megaphone },
    ],
  },
  {
    title: "Manufacturing",
    items: [
      { label: "Manufacturing", href: "/manufacturing", icon: Factory },
      { label: "Bill of Materials", href: "/bom", icon: ClipboardList },
      { label: "Quality Control", href: "/quality", icon: Shield },
      { label: "Asset Maintenance", href: "/assets", icon: Cpu },
    ],
  },
  {
    title: "Supply Chain",
    items: [
      { label: "Inventory", href: "/inventory", icon: Boxes },
      { label: "Spares", href: "/spares", icon: Settings },
      { label: "Purchase", href: "/purchase", icon: Receipt },
      { label: "Vendors", href: "/vendors", icon: Building2 },
      { label: "Dispatch", href: "/dispatch", icon: Package },
      { label: "Export", href: "/export", icon: Globe },
    ],
  },
  {
    title: "Finance & Accounts",
    items: [
      { label: "Accounts", href: "/accounts", icon: Wallet },
      { label: "GST & Tax", href: "/gst", icon: Receipt },
      { label: "Invoices", href: "/invoices", icon: FileText },
    ],
  },
  {
    title: "HR & Team",
    items: [
      { label: "Users & Roles", href: "/users", icon: Users },
      { label: "HR & Payroll", href: "/hr", icon: Users },
      { label: "Attendance", href: "/attendance", icon: CalendarCheck },
    ],
  },
  {
    title: "Operations",
    items: [
      { label: "Reports & MIS", href: "/reports", icon: BarChart3 },
      { label: "Documents", href: "/documents", icon: FileText },
      { label: "After-Sales", href: "/aftersales", icon: Wrench },
      { label: "HSE", href: "/hse", icon: HeartPulse },
      { label: "Settings", href: "/settings", icon: Settings },
      { label: "Help", href: "/help", icon: HelpCircle },
    ],
  },
];

function NavItemComponent({
  item,
  collapsed,
  isActive,
}: {
  item: NavItem;
  collapsed: boolean;
  isActive: boolean;
}) {
  const Icon = item.icon;

  const content = (
    <Link
      href={item.href}
      className={cn(
        "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
        isActive
          ? "bg-brand/10 text-brand dark:bg-brand/15 dark:text-brand-light"
          : "text-muted-foreground hover:bg-muted hover:text-foreground",
        collapsed && "justify-center px-0"
      )}
    >
      {/* Active glow indicator */}
      {isActive && (
        <motion.div
          layoutId="sidebar-active-indicator"
          className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-[3px] rounded-full bg-brand glow-brand-sm"
          transition={{ type: "spring", stiffness: 350, damping: 30 }}
        />
      )}

      <Icon
        className={cn(
          "h-[18px] w-[18px] flex-shrink-0 transition-colors duration-200",
          isActive
            ? "text-brand dark:text-brand-light"
            : "text-muted-foreground group-hover:text-foreground"
        )}
      />

      <AnimatePresence mode="wait">
        {!collapsed && (
          <motion.span
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: "auto" }}
            exit={{ opacity: 0, width: 0 }}
            transition={{ duration: 0.2 }}
            className="truncate whitespace-nowrap"
          >
            {item.label}
          </motion.span>
        )}
      </AnimatePresence>
    </Link>
  );

  if (collapsed) {
    return (
      <Tooltip delayDuration={0}>
        <TooltipTrigger asChild>{content}</TooltipTrigger>
        <TooltipContent side="right" className="font-medium">
          {item.label}
        </TooltipContent>
      </Tooltip>
    );
  }

  return content;
}

export function SidebarProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <SidebarContext.Provider value={{ collapsed, setCollapsed }}>
      {children}
    </SidebarContext.Provider>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const { collapsed, setCollapsed } = useSidebar();

  return (
    <>
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 64 : 240 }}
      transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
      className={cn(
        "hidden md:flex fixed left-0 top-0 z-40 h-screen flex-col border-r border-border bg-card dark:bg-[#0A0A0F]",
        "dark:glass-card dark:bg-opacity-80"
      )}
    >
      {/* Logo */}
      <div
        className={cn(
          "flex h-16 items-center border-b border-border px-4",
          collapsed && "justify-center px-2"
        )}
      >
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand glow-brand-sm">
            <span className="text-sm font-bold text-white">R</span>
          </div>
          <AnimatePresence mode="wait">
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col"
              >
                <span className="text-sm font-semibold tracking-tight">
                  Rosava
                </span>
                <span className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
                  ERP System
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 scrollbar-thin">
        <div className="space-y-6">
          {navigation.map((group) => (
            <div key={group.title}>
              <AnimatePresence mode="wait">
                {!collapsed && (
                  <motion.h4
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground"
                  >
                    {group.title}
                  </motion.h4>
                )}
              </AnimatePresence>
              {collapsed && (
                <div className="mb-2 mx-auto h-px w-6 bg-border" />
              )}
              <div className="space-y-1">
                {group.items.map((item) => (
                  <NavItemComponent
                    key={item.href}
                    item={item}
                    collapsed={collapsed}
                    isActive={pathname === item.href}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </nav>

      {/* Bottom section */}
      <div className="border-t border-border p-3">
        {/* User avatar */}
        <div
          className={cn(
            "flex items-center gap-3 rounded-xl px-3 py-2",
            collapsed && "justify-center px-0"
          )}
        >
          <Avatar className="h-8 w-8 border-2 border-brand/30">
            <AvatarFallback className="bg-brand/10 text-xs font-semibold text-brand">
              CS
            </AvatarFallback>
          </Avatar>
          <AnimatePresence mode="wait">
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col overflow-hidden"
              >
                <span className="truncate text-sm font-medium">
                  Chandra Prakash Sharma
                </span>
                <span className="truncate text-[11px] text-muted-foreground">
                  Admin
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={cn(
            "mt-2 hidden md:flex w-full items-center justify-center rounded-lg py-2 text-muted-foreground transition-colors duration-200 hover:bg-muted hover:text-foreground",
            !collapsed && "justify-end px-3"
          )}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </button>

        {/* Version Tag */}
        <AnimatePresence mode="wait">
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-4 text-center"
            >
              <p className="text-[10px] font-medium text-muted-foreground">Rosava ERP v1.0</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.aside>
    
    {/* Mobile Bottom Navigation */}
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex h-16 items-center justify-around border-t border-border bg-background/80 backdrop-blur-lg md:hidden px-2 pb-safe">
      <Link href="/dashboard" className={cn("flex flex-col items-center justify-center w-full h-full gap-1", pathname === "/dashboard" ? "text-brand" : "text-muted-foreground")}>
        <LayoutDashboard className="h-5 w-5" />
        <span className="text-[10px] font-medium">Overview</span>
      </Link>
      <Link href="/sales" className={cn("flex flex-col items-center justify-center w-full h-full gap-1", pathname === "/sales" ? "text-brand" : "text-muted-foreground")}>
        <ShoppingCart className="h-5 w-5" />
        <span className="text-[10px] font-medium">Sales</span>
      </Link>
      <Link href="/manufacturing" className={cn("flex flex-col items-center justify-center w-full h-full gap-1", pathname === "/manufacturing" ? "text-brand" : "text-muted-foreground")}>
        <Factory className="h-5 w-5" />
        <span className="text-[10px] font-medium">Mfg</span>
      </Link>
      <Link href="/inventory" className={cn("flex flex-col items-center justify-center w-full h-full gap-1", pathname === "/inventory" ? "text-brand" : "text-muted-foreground")}>
        <Package className="h-5 w-5" />
        <span className="text-[10px] font-medium">Inventory</span>
      </Link>
      <Link href="/settings" className={cn("flex flex-col items-center justify-center w-full h-full gap-1", pathname === "/settings" ? "text-brand" : "text-muted-foreground")}>
        <Settings className="h-5 w-5" />
        <span className="text-[10px] font-medium">Settings</span>
      </Link>
    </nav>
    </>
  );
}
