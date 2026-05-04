"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  Globe,
  CalendarCheck,
  Search,
  Filter,
  X,
  Phone,
  Mail,
  MapPin,
  Building2,
  ShoppingCart,
  IndianRupee,
  Clock,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

// ===== ANIMATION =====
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] } },
};

// ===== KPI =====
const kpis = [
  { title: "Total Customers", value: "148", icon: Users, color: "#7C6AF7", sub: "+12 this quarter" },
  { title: "Export Customers", value: "56", icon: Globe, color: "#3B82F6", sub: "11 countries" },
  { title: "Active This Year", value: "92", icon: CalendarCheck, color: "#10B981", sub: "62% activity rate" },
];

// ===== DATA =====
type CustomerType = "Domestic" | "Export";

interface OrderHistory {
  id: string;
  date: string;
  product: string;
  value: string;
  status: "Delivered" | "In Production" | "Dispatched";
}

interface Customer {
  id: string;
  company: string;
  initials: string;
  avatarColor: string;
  country: string;
  flag: string;
  contact: string;
  phone: string;
  email: string;
  address: string;
  ordersCount: number;
  lifetimeValue: string;
  type: CustomerType;
  outstandingBalance: string;
  orders: OrderHistory[];
}

const customers: Customer[] = [
  {
    id: "C001", company: "Tata Projects Ltd", initials: "TP", avatarColor: "#7C6AF7",
    country: "India", flag: "🇮🇳", contact: "Rakesh Sharma", phone: "+91 98765 43210",
    email: "rakesh@tataprojects.com", address: "Mumbai, Maharashtra, India",
    ordersCount: 12, lifetimeValue: "₹4.8Cr", type: "Domestic", outstandingBalance: "₹32L",
    orders: [
      { id: "ORD-2402", date: "2026-04-25", product: "CR-500 Stone Crusher", value: "₹32L", status: "Dispatched" },
      { id: "ORD-2312", date: "2025-12-10", product: "BT-400 Batching Plant", value: "₹56L", status: "Delivered" },
      { id: "ORD-2298", date: "2025-09-15", product: "AP-200 Asphalt Plant", value: "₹45L", status: "Delivered" },
    ],
  },
  {
    id: "C002", company: "Al-Futtaim Industries", initials: "AF", avatarColor: "#10B981",
    country: "UAE", flag: "🇦🇪", contact: "Ahmed Al-Rashid", phone: "+971 50 123 4567",
    email: "ahmed@alfuttaim.ae", address: "Dubai, United Arab Emirates",
    ordersCount: 8, lifetimeValue: "₹2.1Cr", type: "Export", outstandingBalance: "₹18.5L",
    orders: [
      { id: "ORD-2401", date: "2026-04-28", product: "HM-320 Concrete Mixer", value: "₹18.5L", status: "In Production" },
      { id: "ORD-2345", date: "2026-01-15", product: "WB-150 Wheel Loader", value: "₹22L", status: "Delivered" },
    ],
  },
  {
    id: "C003", company: "L&T Construction", initials: "LT", avatarColor: "#3B82F6",
    country: "India", flag: "🇮🇳", contact: "Deepak Menon", phone: "+91 99887 76655",
    email: "deepak@lnt.com", address: "Chennai, Tamil Nadu, India",
    ordersCount: 18, lifetimeValue: "₹8.2Cr", type: "Domestic", outstandingBalance: "₹61L",
    orders: [
      { id: "ORD-2408", date: "2026-04-01", product: "CR-750 Jaw Crusher", value: "₹61L", status: "In Production" },
      { id: "ORD-2367", date: "2026-02-20", product: "DM-600 Drum Mix Plant", value: "₹38L", status: "Delivered" },
      { id: "ORD-2330", date: "2025-11-08", product: "HM-320 Concrete Mixer", value: "₹18.5L", status: "Delivered" },
    ],
  },
  {
    id: "C004", company: "Coteccons Group", initials: "CG", avatarColor: "#F59E0B",
    country: "Vietnam", flag: "🇻🇳", contact: "Nguyen Thi Lan", phone: "+84 912 345 678",
    email: "lan@coteccons.vn", address: "Ho Chi Minh City, Vietnam",
    ordersCount: 4, lifetimeValue: "₹92L", type: "Export", outstandingBalance: "₹22.8L",
    orders: [
      { id: "ORD-2404", date: "2026-04-18", product: "WB-150 Wheel Loader", value: "₹22.8L", status: "In Production" },
      { id: "ORD-2290", date: "2025-08-22", product: "HM-320 Concrete Mixer", value: "₹18.5L", status: "Delivered" },
    ],
  },
  {
    id: "C005", company: "COSIDER Group", initials: "CS", avatarColor: "#EF4444",
    country: "Algeria", flag: "🇩🇿", contact: "Karim Boudiaf", phone: "+213 555 123 456",
    email: "karim@cosider.dz", address: "Algiers, Algeria",
    ordersCount: 6, lifetimeValue: "₹1.8Cr", type: "Export", outstandingBalance: "₹56L",
    orders: [
      { id: "ORD-2405", date: "2026-04-15", product: "BT-400 Batching Plant", value: "₹56L", status: "In Production" },
      { id: "ORD-2320", date: "2025-10-30", product: "AP-200 Asphalt Plant", value: "₹45L", status: "Delivered" },
    ],
  },
  {
    id: "C006", company: "Bashundhara Group", initials: "BG", avatarColor: "#8B5CF6",
    country: "Bangladesh", flag: "🇧🇩", contact: "Tariq Rahman", phone: "+880 171 234 5678",
    email: "tariq@bashundhara.com", address: "Dhaka, Bangladesh",
    ordersCount: 5, lifetimeValue: "₹1.4Cr", type: "Export", outstandingBalance: "₹0",
    orders: [
      { id: "ORD-2406", date: "2026-04-10", product: "DM-600 Drum Mix Plant", value: "₹38.5L", status: "Delivered" },
    ],
  },
  {
    id: "C007", company: "SGTM Morocco", initials: "SM", avatarColor: "#EC4899",
    country: "Morocco", flag: "🇲🇦", contact: "Youssef Bennani", phone: "+212 661 234 567",
    email: "youssef@sgtm.ma", address: "Casablanca, Morocco",
    ordersCount: 3, lifetimeValue: "₹58L", type: "Export", outstandingBalance: "₹19.2L",
    orders: [
      { id: "ORD-2407", date: "2026-04-05", product: "HM-320 Concrete Mixer", value: "₹19.2L", status: "Dispatched" },
    ],
  },
  {
    id: "C008", company: "Dangote Cement", initials: "DC", avatarColor: "#14B8A6",
    country: "Nigeria", flag: "🇳🇬", contact: "Chinedu Okafor", phone: "+234 803 456 7890",
    email: "chinedu@dangote.com", address: "Lagos, Nigeria",
    ordersCount: 7, lifetimeValue: "₹2.5Cr", type: "Export", outstandingBalance: "₹22.8L",
    orders: [
      { id: "ORD-2389", date: "2026-03-10", product: "WB-150 Wheel Loader", value: "₹22.8L", status: "Dispatched" },
      { id: "ORD-2310", date: "2025-10-05", product: "BT-400 Batching Plant", value: "₹56L", status: "Delivered" },
    ],
  },
  {
    id: "C009", company: "Kenya Road Authority", initials: "KR", avatarColor: "#F97316",
    country: "Kenya", flag: "🇰🇪", contact: "James Kamau", phone: "+254 722 345 678",
    email: "james@kenha.co.ke", address: "Nairobi, Kenya",
    ordersCount: 5, lifetimeValue: "₹1.6Cr", type: "Export", outstandingBalance: "₹45.2L",
    orders: [
      { id: "ORD-2403", date: "2026-04-22", product: "AP-200 Asphalt Plant", value: "₹45.2L", status: "In Production" },
    ],
  },
  {
    id: "C010", company: "Shapoorji Pallonji", initials: "SP", avatarColor: "#6366F1",
    country: "India", flag: "🇮🇳", contact: "Naved Khan", phone: "+91 98234 56789",
    email: "naved@shapoorji.in", address: "Mumbai, Maharashtra, India",
    ordersCount: 15, lifetimeValue: "₹6.8Cr", type: "Domestic", outstandingBalance: "₹1.2Cr",
    orders: [
      { id: "ORD-2415", date: "2026-05-01", product: "BT-400 Batching Plant", value: "₹1.2Cr", status: "In Production" },
      { id: "ORD-2350", date: "2026-01-20", product: "DM-600 Drum Mix Plant", value: "₹38L", status: "Delivered" },
      { id: "ORD-2299", date: "2025-09-18", product: "CR-500 Stone Crusher", value: "₹32L", status: "Delivered" },
    ],
  },
];

function DashCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div variants={itemVariants} className={cn("rounded-2xl border border-border bg-card p-5 dark:bg-card/80 dark:glass-card transition-all duration-200", className)}>
      {children}
    </motion.div>
  );
}

// ===== CUSTOMER PROFILE SHEET =====
function CustomerProfile({ customer, open, onClose }: { customer: Customer | null; open: boolean; onClose: () => void }) {
  if (!customer) return null;

  const orderStatusStyles: Record<string, string> = {
    Delivered: "bg-success-muted text-success",
    "In Production": "bg-info-muted text-info",
    Dispatched: "bg-brand/10 text-brand",
  };

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Customer Profile</SheetTitle>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          {/* Header */}
          <div className="flex items-center gap-4">
            <Avatar className="h-14 w-14 border-2" style={{ borderColor: `${customer.avatarColor}50` }}>
              <AvatarFallback className="text-lg font-bold" style={{ backgroundColor: `${customer.avatarColor}15`, color: customer.avatarColor }}>
                {customer.initials}
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="text-lg font-semibold">{customer.company}</h3>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-base">{customer.flag}</span>
                <span className="text-sm text-muted-foreground">{customer.country}</span>
                <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", customer.type === "Export" ? "bg-info-muted text-info" : "bg-brand/10 text-brand")}>
                  {customer.type}
                </span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Contact Info */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Contact Information</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-3 text-sm">
                <Building2 className="h-4 w-4 text-muted-foreground" />
                <span>{customer.contact}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span>{customer.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span className="text-brand">{customer.email}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">{customer.address}</span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Financial Summary */}
          <div className="grid grid-cols-3 gap-4">
            <div className="rounded-xl border border-border p-3 text-center">
              <ShoppingCart className="mx-auto h-4 w-4 text-muted-foreground" />
              <p className="mt-1 text-lg font-semibold">{customer.ordersCount}</p>
              <p className="text-[10px] text-muted-foreground">Orders</p>
            </div>
            <div className="rounded-xl border border-border p-3 text-center">
              <IndianRupee className="mx-auto h-4 w-4 text-muted-foreground" />
              <p className="mt-1 text-lg font-semibold">{customer.lifetimeValue}</p>
              <p className="text-[10px] text-muted-foreground">Lifetime</p>
            </div>
            <div className="rounded-xl border border-border p-3 text-center">
              <AlertCircle className="mx-auto h-4 w-4 text-muted-foreground" />
              <p className={cn("mt-1 text-lg font-semibold", customer.outstandingBalance !== "₹0" ? "text-warning" : "text-success")}>
                {customer.outstandingBalance}
              </p>
              <p className="text-[10px] text-muted-foreground">Outstanding</p>
            </div>
          </div>

          <Separator />

          {/* Order History Timeline */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Order History</h4>
            <div className="space-y-0">
              {customer.orders.map((order, idx) => (
                <div key={order.id} className="relative flex gap-3 pb-4">
                  {/* Timeline line */}
                  {idx < customer.orders.length - 1 && (
                    <div className="absolute left-[11px] top-6 h-full w-px bg-border" />
                  )}
                  {/* Timeline dot */}
                  <div className={cn("mt-1 h-[22px] w-[22px] flex-shrink-0 rounded-full border-2 flex items-center justify-center",
                    order.status === "Delivered" ? "border-success bg-success/10" : order.status === "Dispatched" ? "border-brand bg-brand/10" : "border-info bg-info/10"
                  )}>
                    {order.status === "Delivered" ? (
                      <CheckCircle2 className="h-3 w-3 text-success" />
                    ) : (
                      <Clock className="h-3 w-3 text-info" />
                    )}
                  </div>
                  <div className="flex-1 rounded-xl border border-border/50 p-3 hover:bg-muted/20 transition-colors">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{order.id}</span>
                      <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", orderStatusStyles[order.status])}>
                        {order.status}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">{order.product}</p>
                    <div className="mt-1 flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        {new Date(order.date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
                      </span>
                      <span className="text-sm font-semibold">{order.value}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

// ===== MAIN PAGE =====
export default function CustomersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);

  const filtered = customers.filter((c) => {
    const matchesSearch =
      c.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.contact.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.country.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === "all" || c.type === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      {/* KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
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

      {/* Filter Bar */}
      <DashCard>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search customers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-9 w-72 pl-9 text-sm"
              />
            </div>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="h-9 w-36">
                <Filter className="mr-1.5 h-3.5 w-3.5 text-muted-foreground" />
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="Domestic">Domestic</SelectItem>
                <SelectItem value="Export">Export</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <p className="text-xs text-muted-foreground">{filtered.length} customers</p>
        </div>
      </DashCard>

      {/* Customer Table */}
      <DashCard className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Company</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground hidden md:table-cell">Country</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground hidden lg:table-cell">Contact</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Orders</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Lifetime Value</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Type</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((customer) => (
                <tr
                  key={customer.id}
                  onClick={() => { setSelectedCustomer(customer); setProfileOpen(true); }}
                  className="border-b border-border/50 transition-colors duration-150 last:border-0 hover:bg-muted/20 cursor-pointer"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8 border" style={{ borderColor: `${customer.avatarColor}40` }}>
                        <AvatarFallback className="text-[10px] font-bold" style={{ backgroundColor: `${customer.avatarColor}15`, color: customer.avatarColor }}>
                          {customer.initials}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm font-medium">{customer.company}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <div className="flex items-center gap-1.5">
                      <span className="text-base">{customer.flag}</span>
                      <span className="text-sm">{customer.country}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 hidden lg:table-cell">
                    <div>
                      <span className="text-sm">{customer.contact}</span>
                      <span className="block text-[11px] text-muted-foreground">{customer.email}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-muted text-xs font-semibold">
                      {customer.ordersCount}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm font-semibold">{customer.lifetimeValue}</td>
                  <td className="px-4 py-3">
                    <span className={cn("rounded-full px-2.5 py-0.5 text-[11px] font-medium", customer.type === "Export" ? "bg-info-muted text-info" : "bg-brand/10 text-brand")}>
                      {customer.type}
                    </span>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-sm text-muted-foreground">
                    No customers found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between border-t border-border px-4 py-3">
          <p className="text-xs text-muted-foreground">
            Showing {filtered.length} of {customers.length} customers
          </p>
        </div>
      </DashCard>

      {/* Customer Profile Sheet */}
      <CustomerProfile
        customer={selectedCustomer}
        open={profileOpen}
        onClose={() => setProfileOpen(false)}
      />
    </motion.div>
  );
}
