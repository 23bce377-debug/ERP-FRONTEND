"use client";

import { motion } from "framer-motion";
import {
  ShoppingCart,
  IndianRupee,
  Factory,
  Wrench,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Clock,
  Package,
  CheckCircle2,
  Circle,
  ArrowUpRight,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";

// ===== ANIMATION VARIANTS =====
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] },
  },
};

// ===== DATA =====
const kpiData = [
  {
    title: "Total Orders",
    value: "38",
    trend: "+12%",
    trendUp: true,
    icon: ShoppingCart,
    sparkline: [20, 25, 22, 30, 28, 34, 38],
    color: "#7C6AF7",
  },
  {
    title: "Monthly Revenue",
    value: "₹42.6L",
    trend: "+30% YoY",
    trendUp: true,
    icon: IndianRupee,
    sparkline: [28, 32, 30, 36, 38, 42.6],
    color: "#10B981",
  },
  {
    title: "Machines in Production",
    value: "14",
    trend: "+2 this week",
    trendUp: true,
    icon: Factory,
    sparkline: [8, 10, 9, 11, 12, 14],
    color: "#3B82F6",
  },
  {
    title: "Open Service Tickets",
    value: "6",
    trend: "-3 resolved",
    trendUp: false,
    icon: Wrench,
    sparkline: [12, 10, 9, 8, 7, 6],
    color: "#F59E0B",
  },
];

const revenueData = [
  { month: "Dec", revenue: 28 },
  { month: "Jan", revenue: 32 },
  { month: "Feb", revenue: 30 },
  { month: "Mar", revenue: 36 },
  { month: "Apr", revenue: 38 },
  { month: "May", revenue: 42.6 },
];

const orderStatusData = [
  { name: "In Production", value: 14, color: "#7C6AF7" },
  { name: "Dispatched", value: 18, color: "#10B981" },
  { name: "Pending", value: 8, color: "#F59E0B" },
  { name: "Delayed", value: 3, color: "#EF4444" },
];

const recentOrders = [
  {
    id: "ORD-2401",
    customer: "Al-Futtaim Industries",
    product: "HM-320 Concrete Mixer",
    country: "🇦🇪",
    value: "₹18.5L",
    status: "In Production",
    statusColor: "bg-brand/10 text-brand dark:bg-brand/20",
  },
  {
    id: "ORD-2402",
    customer: "Tata Projects Ltd",
    product: "CR-500 Stone Crusher",
    country: "🇮🇳",
    value: "₹32.0L",
    status: "Dispatched",
    statusColor: "bg-success-muted text-success",
  },
  {
    id: "ORD-2403",
    customer: "Kenya Road Authority",
    product: "AP-200 Asphalt Plant",
    country: "🇰🇪",
    value: "₹45.2L",
    status: "Pending",
    statusColor: "bg-warning-muted text-warning",
  },
  {
    id: "ORD-2404",
    customer: "Dangote Cement",
    product: "WB-150 Wheel Loader",
    country: "🇳🇬",
    value: "₹22.8L",
    status: "In Production",
    statusColor: "bg-brand/10 text-brand dark:bg-brand/20",
  },
  {
    id: "ORD-2405",
    customer: "L&T Construction",
    product: "BT-400 Batching Plant",
    country: "🇮🇳",
    value: "₹56.0L",
    status: "Delayed",
    statusColor: "bg-danger-muted text-danger",
  },
];

const productionUnits = [
  { name: "Unit 1", status: "Running", progress: 87, product: "HM-320" },
  { name: "Unit 2", status: "Running", progress: 64, product: "CR-500" },
  { name: "Unit 3", status: "Maintenance", progress: 0, product: "—" },
  { name: "Unit 4", status: "Running", progress: 92, product: "AP-200" },
  { name: "Unit 5", status: "Finishing", progress: 98, product: "WB-150" },
  { name: "Unit 6", status: "Running", progress: 45, product: "BT-400" },
  { name: "Unit 7", status: "Running", progress: 73, product: "HM-320" },
];

const inventoryAlerts = [
  {
    item: "Hydraulic Cylinders (HC-12)",
    severity: "critical",
    message: "Only 3 left — min. stock is 10",
  },
  {
    item: "Steel Plates (SP-8mm)",
    severity: "warning",
    message: "12 remaining — reorder threshold 20",
  },
  {
    item: "Diesel Engines (DE-4C)",
    severity: "critical",
    message: "Stockout in 5 days at current rate",
  },
  {
    item: "Rubber Belts (RB-24)",
    severity: "low",
    message: "45 units — 3 weeks supply",
  },
  {
    item: "Gear Assemblies (GA-6)",
    severity: "warning",
    message: "8 remaining — lead time 14 days",
  },
];

const pendingQuotations = [
  { client: "Shapoorji Pallonji", value: "₹1.2Cr", daysOld: 3, product: "Batching Plant" },
  { client: "Adani Infra", value: "₹85L", daysOld: 7, product: "Asphalt Drum Mix" },
  { client: "Ethiopian Roads Auth.", value: "₹62L", daysOld: 12, product: "Stone Crusher" },
  { client: "NHAI Contractor", value: "₹44L", daysOld: 1, product: "Hot Mix Plant" },
];

// ===== MINI SPARKLINE COMPONENT =====
function Sparkline({ data, color }: { data: number[]; color: string }) {
  const chartData = data.map((v, i) => ({ v, i }));
  return (
    <div className="h-8 w-20">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 2, right: 2, bottom: 2, left: 2 }}>
          <defs>
            <linearGradient id={`spark-${color.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.3} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey="v"
            stroke={color}
            strokeWidth={1.5}
            fill={`url(#spark-${color.replace("#", "")})`}
            dot={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

// ===== CUSTOM RECHARTS TOOLTIP =====
function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-border bg-card p-3 shadow-xl dark:glass-card">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-sm font-semibold">₹{payload[0].value}L</p>
    </div>
  );
}

// ===== CARD WRAPPER =====
function DashCard({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      variants={itemVariants}
      className={cn(
        "rounded-2xl border border-border bg-card p-5",
        "dark:bg-card/80 dark:glass-card",
        "transition-all duration-200",
        className
      )}
    >
      {children}
    </motion.div>
  );
}

// ===== MAIN DASHBOARD =====
export default function DashboardPage() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* KPI Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpiData.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <DashCard key={kpi.title}>
              <div className="flex items-start justify-between">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-muted-foreground">
                    {kpi.title}
                  </span>
                  <span className="text-2xl font-semibold tracking-tight">
                    {kpi.value}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {kpi.trendUp ? (
                      <TrendingUp className="h-3 w-3 text-success" />
                    ) : (
                      <TrendingDown className="h-3 w-3 text-warning" />
                    )}
                    <span
                      className={cn(
                        "text-[11px] font-medium",
                        kpi.trendUp ? "text-success" : "text-warning"
                      )}
                    >
                      {kpi.trend}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <div
                    className="flex h-9 w-9 items-center justify-center rounded-xl"
                    style={{ backgroundColor: `${kpi.color}15` }}
                  >
                    <Icon
                      className="h-4 w-4"
                      style={{ color: kpi.color }}
                    />
                  </div>
                  <Sparkline data={kpi.sparkline} color={kpi.color} />
                </div>
              </div>
            </DashCard>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Revenue Trend */}
        <DashCard className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold">Revenue Trend</h3>
              <p className="text-xs text-muted-foreground">
                Last 6 months (₹ in Lakhs)
              </p>
            </div>
            <Badge variant="secondary" className="gap-1 text-success">
              <ArrowUpRight className="h-3 w-3" />
              +30%
            </Badge>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={revenueData}
                margin={{ top: 5, right: 5, bottom: 5, left: -20 }}
              >
                <defs>
                  <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7C6AF7" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#7C6AF7" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="var(--border)"
                  vertical={false}
                />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `${v}L`}
                />
                <RechartsTooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#7C6AF7"
                  strokeWidth={2.5}
                  fill="url(#revenueGrad)"
                  dot={{ fill: "#7C6AF7", r: 4, strokeWidth: 2, stroke: "var(--card)" }}
                  activeDot={{ r: 6, fill: "#7C6AF7", stroke: "var(--card)", strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </DashCard>

        {/* Order Status Donut */}
        <DashCard>
          <div className="mb-4">
            <h3 className="text-sm font-semibold">Order Status</h3>
            <p className="text-xs text-muted-foreground">
              Current distribution
            </p>
          </div>
          <div className="flex flex-col items-center">
            <div className="relative h-48 w-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={orderStatusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                    strokeWidth={0}
                  >
                    {orderStatusData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              {/* Center label */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold">43</span>
                <span className="text-[10px] text-muted-foreground">
                  Total
                </span>
              </div>
            </div>
            {/* Legend */}
            <div className="mt-3 grid w-full grid-cols-2 gap-2">
              {orderStatusData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-xs text-muted-foreground">
                    {item.name}
                  </span>
                  <span className="ml-auto text-xs font-medium">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </DashCard>
      </div>

      {/* Orders Table + Production Units */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
        {/* Recent Orders */}
        <DashCard className="xl:col-span-3">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold">Recent Orders</h3>
              <p className="text-xs text-muted-foreground">
                Latest 5 orders
              </p>
            </div>
            <button className="text-xs font-medium text-brand hover:underline">
              View All →
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="pb-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Order
                  </th>
                  <th className="pb-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Customer
                  </th>
                  <th className="hidden pb-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground md:table-cell">
                    Product
                  </th>
                  <th className="pb-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Value
                  </th>
                  <th className="pb-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-b border-border/50 transition-colors duration-200 last:border-0 hover:bg-muted/30"
                  >
                    <td className="py-3 text-sm font-medium">{order.id}</td>
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <span className="text-base">{order.country}</span>
                        <span className="text-sm">{order.customer}</span>
                      </div>
                    </td>
                    <td className="hidden py-3 text-sm text-muted-foreground md:table-cell">
                      {order.product}
                    </td>
                    <td className="py-3 text-sm font-medium">{order.value}</td>
                    <td className="py-3">
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium",
                          order.statusColor
                        )}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DashCard>

        {/* Production Units */}
        <DashCard className="xl:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold">Production Units</h3>
              <p className="text-xs text-muted-foreground">
                7 active bays
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <Circle className="h-2 w-2 fill-success text-success" />
              <span className="text-[11px] text-muted-foreground">
                5 Running
              </span>
            </div>
          </div>
          <div className="space-y-3">
            {productionUnits.map((unit) => {
              const statusColor =
                unit.status === "Running"
                  ? "text-success"
                  : unit.status === "Maintenance"
                  ? "text-warning"
                  : "text-brand";

              const progressColor =
                unit.status === "Running"
                  ? "bg-success"
                  : unit.status === "Maintenance"
                  ? "bg-warning"
                  : "bg-brand";

              return (
                <div
                  key={unit.name}
                  className="rounded-xl border border-border/50 p-3 transition-all duration-200 hover:border-border hover:bg-muted/20"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{unit.name}</span>
                      <span className="text-xs text-muted-foreground">
                        {unit.product}
                      </span>
                    </div>
                    <span
                      className={cn("text-[11px] font-medium", statusColor)}
                    >
                      {unit.status}
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${unit.progress}%` }}
                      transition={{
                        duration: 1,
                        ease: "easeOut",
                        delay: 0.3,
                      }}
                      className={cn("h-full rounded-full", progressColor)}
                    />
                  </div>
                  {unit.progress > 0 && (
                    <span className="mt-1 block text-right text-[10px] text-muted-foreground">
                      {unit.progress}%
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </DashCard>
      </div>

      {/* Bottom Row: Inventory Alerts + Pending Quotations */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Inventory Alerts */}
        <DashCard>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold">Inventory Alerts</h3>
              <p className="text-xs text-muted-foreground">
                Items needing attention
              </p>
            </div>
            <Badge variant="destructive" className="gap-1 text-[11px]">
              <AlertTriangle className="h-3 w-3" />2 Critical
            </Badge>
          </div>
          <div className="space-y-3">
            {inventoryAlerts.map((alert, i) => {
              const severityConfig = {
                critical: {
                  badge: "bg-danger-muted text-danger",
                  icon: "text-danger",
                  label: "Critical",
                },
                warning: {
                  badge: "bg-warning-muted text-warning",
                  icon: "text-warning",
                  label: "Warning",
                },
                low: {
                  badge: "bg-info-muted text-info",
                  icon: "text-info",
                  label: "Low",
                },
              }[alert.severity] || {
                badge: "bg-muted text-muted-foreground",
                icon: "text-muted-foreground",
                label: "Info",
              };

              return (
                <div
                  key={i}
                  className="flex items-start gap-3 rounded-xl border border-border/50 p-3 transition-all duration-200 hover:border-border hover:bg-muted/20"
                >
                  <AlertTriangle
                    className={cn("mt-0.5 h-4 w-4 flex-shrink-0", severityConfig.icon)}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium truncate">{alert.item}</span>
                      <span
                        className={cn(
                          "flex-shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium",
                          severityConfig.badge
                        )}
                      >
                        {severityConfig.label}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {alert.message}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </DashCard>

        {/* Pending Quotations */}
        <DashCard>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold">Pending Quotations</h3>
              <p className="text-xs text-muted-foreground">
                Awaiting client response
              </p>
            </div>
            <Badge variant="secondary" className="gap-1 text-[11px]">
              <Clock className="h-3 w-3" />4 Active
            </Badge>
          </div>
          <div className="space-y-3">
            {pendingQuotations.map((quote, i) => {
              const urgency =
                quote.daysOld >= 10
                  ? "text-danger"
                  : quote.daysOld >= 5
                  ? "text-warning"
                  : "text-muted-foreground";

              return (
                <div
                  key={i}
                  className="flex items-center justify-between rounded-xl border border-border/50 p-3 transition-all duration-200 hover:border-border hover:bg-muted/20"
                >
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="text-sm font-medium truncate">
                      {quote.client}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {quote.product}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <span className="text-sm font-semibold">{quote.value}</span>
                    <div
                      className={cn(
                        "flex items-center gap-1 rounded-full bg-muted px-2 py-0.5",
                        urgency
                      )}
                    >
                      <Clock className="h-3 w-3" />
                      <span className="text-[11px] font-medium">
                        {quote.daysOld}d
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </DashCard>
      </div>
    </motion.div>
  );
}
