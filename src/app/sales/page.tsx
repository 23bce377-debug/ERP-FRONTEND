"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  flexRender,
  type ColumnDef,
  type SortingState,
} from "@tanstack/react-table";
import {
  ShoppingCart,
  IndianRupee,
  Globe,
  AlertTriangle,
  Search,
  Plus,
  Download,
  ArrowUpDown,
  MoreHorizontal,
  X,
  Calendar,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// ===== ANIMATION =====
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] },
  },
};

// ===== KPI DATA =====
const kpis = [
  { title: "Total Orders", value: "38", icon: ShoppingCart, color: "#7C6AF7", trend: "+5 this month" },
  { title: "Order Value", value: "₹1.28Cr", icon: IndianRupee, color: "#10B981", trend: "+18% QoQ" },
  { title: "Export Orders", value: "14", icon: Globe, color: "#3B82F6", trend: "6 countries" },
  { title: "Delayed", value: "3", icon: AlertTriangle, color: "#EF4444", trend: "Action needed" },
];

// ===== STATUS =====
type OrderStatus = "In Production" | "Packing" | "Dispatched" | "Delayed" | "Delivered";

const statusStyles: Record<OrderStatus, string> = {
  "In Production": "bg-info-muted text-info",
  Packing: "bg-warning-muted text-warning",
  Dispatched: "bg-success-muted text-success",
  Delayed: "bg-danger-muted text-danger",
  Delivered: "bg-[rgba(20,184,166,0.12)] text-[#14B8A6]",
};

// ===== ORDER DATA =====
interface Order {
  id: string;
  date: string;
  customer: string;
  product: string;
  country: string;
  flag: string;
  value: string;
  deliveryDate: string;
  status: OrderStatus;
}

const orders: Order[] = [
  { id: "ORD-2401", date: "2026-04-28", customer: "Al-Futtaim Industries", product: "HM-320 Concrete Mixer", country: "Oman", flag: "🇴🇲", value: "₹18.5L", deliveryDate: "2026-06-15", status: "In Production" },
  { id: "ORD-2402", date: "2026-04-25", customer: "Tata Projects Ltd", product: "CR-500 Stone Crusher", country: "India", flag: "🇮🇳", value: "₹32.0L", deliveryDate: "2026-05-30", status: "Dispatched" },
  { id: "ORD-2403", date: "2026-04-22", customer: "Arab Contractors", product: "AP-200 Asphalt Plant", country: "Egypt", flag: "🇪🇬", value: "₹45.2L", deliveryDate: "2026-07-10", status: "In Production" },
  { id: "ORD-2404", date: "2026-04-18", customer: "Coteccons Group", product: "WB-150 Wheel Loader", country: "Vietnam", flag: "🇻🇳", value: "₹22.8L", deliveryDate: "2026-05-20", status: "Delayed" },
  { id: "ORD-2405", date: "2026-04-15", customer: "COSIDER Group", product: "BT-400 Batching Plant", country: "Algeria", flag: "🇩🇿", value: "₹56.0L", deliveryDate: "2026-06-28", status: "Packing" },
  { id: "ORD-2406", date: "2026-04-10", customer: "Bashundhara Group", product: "DM-600 Drum Mix Plant", country: "Bangladesh", flag: "🇧🇩", value: "₹38.5L", deliveryDate: "2026-05-18", status: "Delivered" },
  { id: "ORD-2407", date: "2026-04-05", customer: "SGTM Morocco", product: "HM-320 Concrete Mixer", country: "Morocco", flag: "🇲🇦", value: "₹19.2L", deliveryDate: "2026-06-01", status: "Dispatched" },
  { id: "ORD-2408", date: "2026-04-01", customer: "L&T Construction", product: "CR-750 Jaw Crusher", country: "India", flag: "🇮🇳", value: "₹61.0L", deliveryDate: "2026-05-10", status: "Delayed" },
];

const filterTabs: { label: string; value: string }[] = [
  { label: "All", value: "all" },
  { label: "In Production", value: "In Production" },
  { label: "Dispatched", value: "Dispatched" },
  { label: "Delayed", value: "Delayed" },
  { label: "Delivered", value: "Delivered" },
];

// ===== CARD WRAPPER =====
function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      variants={itemVariants}
      className={cn(
        "rounded-2xl border border-border bg-card p-5 dark:bg-card/80 dark:glass-card transition-all duration-200",
        className
      )}
    >
      {children}
    </motion.div>
  );
}

// ===== MAIN PAGE =====
export default function SalesPage() {
  const [activeTab, setActiveTab] = useState("all");
  const [globalFilter, setGlobalFilter] = useState("");
  const [sorting, setSorting] = useState<SortingState>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const columns = useMemo<ColumnDef<Order>[]>(
    () => [
      {
        accessorKey: "id",
        header: ({ column }) => (
          <button className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider" onClick={() => column.toggleSorting()}>
            Order No <ArrowUpDown className="h-3 w-3" />
          </button>
        ),
        cell: ({ getValue }) => <span className="font-medium text-sm">{getValue<string>()}</span>,
      },
      {
        accessorKey: "date",
        header: "Date",
        cell: ({ getValue }) => <span className="text-sm text-muted-foreground">{new Date(getValue<string>()).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })}</span>,
      },
      {
        accessorKey: "customer",
        header: ({ column }) => (
          <button className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider" onClick={() => column.toggleSorting()}>
            Customer <ArrowUpDown className="h-3 w-3" />
          </button>
        ),
        cell: ({ getValue }) => <span className="text-sm font-medium">{getValue<string>()}</span>,
      },
      {
        accessorKey: "product",
        header: "Product",
        cell: ({ getValue }) => <span className="text-sm text-muted-foreground">{getValue<string>()}</span>,
      },
      {
        id: "country",
        header: "Country",
        accessorFn: (row) => row.country,
        cell: ({ row }) => (
          <div className="flex items-center gap-1.5">
            <span className="text-base">{row.original.flag}</span>
            <span className="text-sm">{row.original.country}</span>
          </div>
        ),
      },
      {
        accessorKey: "value",
        header: ({ column }) => (
          <button className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider" onClick={() => column.toggleSorting()}>
            Value <ArrowUpDown className="h-3 w-3" />
          </button>
        ),
        cell: ({ getValue }) => <span className="text-sm font-semibold">{getValue<string>()}</span>,
      },
      {
        accessorKey: "deliveryDate",
        header: "Delivery",
        cell: ({ getValue }) => (
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Calendar className="h-3 w-3" />
            {new Date(getValue<string>()).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })}
          </div>
        ),
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ getValue }) => {
          const status = getValue<OrderStatus>();
          return (
            <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium", statusStyles[status])}>
              {status}
            </span>
          );
        },
        filterFn: (row, _, filterValue) => {
          if (filterValue === "all") return true;
          return row.original.status === filterValue;
        },
      },
      {
        id: "actions",
        header: "",
        cell: () => (
          <button className="flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
            <MoreHorizontal className="h-4 w-4" />
          </button>
        ),
      },
    ],
    []
  );

  // Pre-filter data by tab to avoid columnFilters re-render loop
  const filteredData = useMemo(() => {
    if (activeTab === "all") return orders;
    return orders.filter((o) => o.status === activeTab);
  }, [activeTab]);

  const table = useReactTable({
    data: filteredData,
    columns,
    state: { sorting, globalFilter },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      {/* KPI Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.title}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-muted-foreground">{kpi.title}</p>
                  <p className="mt-1 text-2xl font-semibold tracking-tight">{kpi.value}</p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">{kpi.trend}</p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ backgroundColor: `${kpi.color}15` }}>
                  <Icon className="h-5 w-5" style={{ color: kpi.color }} />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Filter & Actions Bar */}
      <Card>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Tabs */}
          <div className="flex gap-1 overflow-x-auto">
            {filterTabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => setActiveTab(tab.value)}
                className={cn(
                  "relative whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium transition-all duration-200",
                  activeTab === tab.value
                    ? "bg-brand/10 text-brand"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {activeTab === tab.value && (
                  <motion.div
                    layoutId="sales-tab-indicator"
                    className="absolute inset-0 rounded-lg bg-brand/10"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Search + Actions */}
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search orders..."
                value={globalFilter}
                onChange={(e) => setGlobalFilter(e.target.value)}
                className="h-9 w-64 pl-9 text-sm"
              />
            </div>
            <Button variant="outline" size="sm" className="h-9 gap-1.5">
              <Download className="h-3.5 w-3.5" />
              Export CSV
            </Button>
            <Button size="sm" className="h-9 gap-1.5 bg-brand hover:bg-brand-dark text-white" onClick={() => setDrawerOpen(true)}>
              <Plus className="h-3.5 w-3.5" />
              New Order
            </Button>
          </div>
        </div>
      </Card>

      {/* Data Table */}
      <Card className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id} className="border-b border-border bg-muted/30">
                  {headerGroup.headers.map((header) => (
                    <th key={header.id} className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel().rows.map((row) => (
                <tr key={row.id} className="border-b border-border/50 transition-colors duration-150 last:border-0 hover:bg-muted/20">
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-4 py-3">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))}
              {table.getRowModel().rows.length === 0 && (
                <tr>
                  <td colSpan={columns.length} className="py-12 text-center text-sm text-muted-foreground">
                    No orders found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between border-t border-border px-4 py-3">
          <p className="text-xs text-muted-foreground">
            Showing {table.getRowModel().rows.length} of {orders.length} orders
          </p>
        </div>
      </Card>

      {/* New Order Drawer */}
      <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
        <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
          <SheetHeader>
            <SheetTitle>Create New Order</SheetTitle>
            <SheetDescription>Fill in the details to create a new sales order.</SheetDescription>
          </SheetHeader>

          <div className="mt-6 space-y-5">
            <div className="space-y-2">
              <Label>Customer</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select customer" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="al-futtaim">Al-Futtaim Industries</SelectItem>
                  <SelectItem value="tata">Tata Projects Ltd</SelectItem>
                  <SelectItem value="larsen">L&T Construction</SelectItem>
                  <SelectItem value="coteccons">Coteccons Group</SelectItem>
                  <SelectItem value="dangote">Dangote Cement</SelectItem>
                  <SelectItem value="cosider">COSIDER Group</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Product</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select product" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="hm320">HM-320 Concrete Mixer</SelectItem>
                  <SelectItem value="cr500">CR-500 Stone Crusher</SelectItem>
                  <SelectItem value="ap200">AP-200 Asphalt Plant</SelectItem>
                  <SelectItem value="wb150">WB-150 Wheel Loader</SelectItem>
                  <SelectItem value="bt400">BT-400 Batching Plant</SelectItem>
                  <SelectItem value="dm600">DM-600 Drum Mix Plant</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Quantity</Label>
                <Input type="number" placeholder="1" min={1} />
              </div>
              <div className="space-y-2">
                <Label>Delivery Date</Label>
                <Input type="date" />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Payment Terms</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select terms" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="advance">100% Advance</SelectItem>
                  <SelectItem value="50-50">50% Advance, 50% on Delivery</SelectItem>
                  <SelectItem value="lc">Letter of Credit</SelectItem>
                  <SelectItem value="30-net">Net 30 Days</SelectItem>
                  <SelectItem value="60-net">Net 60 Days</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Notes</Label>
              <Textarea placeholder="Special instructions, packaging requirements, etc." rows={3} />
            </div>

            <div className="flex gap-3 pt-4">
              <Button variant="outline" className="flex-1" onClick={() => setDrawerOpen(false)}>
                Cancel
              </Button>
              <Button className="flex-1 bg-brand hover:bg-brand-dark text-white" onClick={() => setDrawerOpen(false)}>
                Create Order
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </motion.div>
  );
}
