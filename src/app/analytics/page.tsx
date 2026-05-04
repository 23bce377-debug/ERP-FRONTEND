"use client";

import { motion } from "framer-motion";
import {
  TrendingUp,
  TrendingDown,
  Activity,
  Globe,
  PieChart as PieChartIcon,
  BarChart3,
  Calendar,
  Download,
  Factory,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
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
  { title: "Total Revenue", value: "₹8.4Cr", icon: TrendingUp, color: "#10B981", trend: "+12.5%", trendUp: true },
  { title: "Production Output", value: "1,420T", icon: Activity, color: "#3B82F6", trend: "+5.2%", trendUp: true },
  { title: "Export Volume", value: "$4.2M", icon: Globe, color: "#7C6AF7", trend: "-2.1%", trendUp: false },
  { title: "Operating Margin", value: "24.8%", icon: PieChartIcon, color: "#F59E0B", trend: "+1.4%", trendUp: true },
];

// ===== CHART DATA =====
const revenueVsTargetData = [
  { month: "Jan", actual: 65, target: 60 },
  { month: "Feb", actual: 59, target: 65 },
  { month: "Mar", actual: 80, target: 70 },
  { month: "Apr", actual: 81, target: 75 },
  { month: "May", actual: 56, target: 80 },
  { month: "Jun", actual: 95, target: 85 },
  { month: "Jul", actual: 110, target: 90 },
  { month: "Aug", actual: 105, target: 95 },
];

const unitEfficiencyData = [
  { unit: "Plant 1", oee: 88, availability: 92, quality: 95 },
  { unit: "Plant 2", oee: 75, availability: 80, quality: 88 },
  { unit: "Plant 3", oee: 92, availability: 96, quality: 98 },
  { unit: "Plant 4", oee: 65, availability: 70, quality: 85 },
];

const regionalSalesData = [
  { name: "Domestic", value: 45, color: "#3B82F6" },
  { name: "Middle East", value: 25, color: "#10B981" },
  { name: "Africa", value: 20, color: "#7C6AF7" },
  { name: "South Asia", value: 10, color: "#F59E0B" },
];

const downtimeData = [
  { week: "W1", mechanical: 12, electrical: 5, operator: 2 },
  { week: "W2", mechanical: 8, electrical: 15, operator: 1 },
  { week: "W3", mechanical: 15, electrical: 4, operator: 3 },
  { week: "W4", mechanical: 5, electrical: 2, operator: 8 },
];

function DashCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div variants={itemVariants} className={cn("rounded-2xl border border-border bg-card p-5 dark:bg-card/80 dark:glass-card", className)}>
      {children}
    </motion.div>
  );
}

export default function AnalyticsPage() {
  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      
      {/* Header Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Analytics Overview</h2>
          <p className="text-sm text-muted-foreground">Comprehensive insights across all business units.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2 h-9">
            <Calendar className="h-4 w-4" /> This Year
          </Button>
          <Button size="sm" className="gap-2 h-9 bg-brand hover:bg-brand-dark text-white">
            <Download className="h-4 w-4" /> Export Report
          </Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <DashCard key={kpi.title}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ backgroundColor: `${kpi.color}15` }}>
                  <Icon className="h-5 w-5" style={{ color: kpi.color }} />
                </div>
                <div className={cn(
                  "flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full",
                  kpi.trendUp ? "text-success bg-success/10" : "text-danger bg-danger/10"
                )}>
                  {kpi.trendUp ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                  {kpi.trend}
                </div>
              </div>
              <div>
                <p className="text-2xl font-semibold tracking-tight">{kpi.value}</p>
                <p className="text-xs font-medium text-muted-foreground mt-1">{kpi.title}</p>
              </div>
            </DashCard>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Main Chart: Actual vs Target */}
        <DashCard className="xl:col-span-2 flex flex-col min-h-[400px]">
          <div className="mb-6 flex justify-between items-center">
            <div>
              <h3 className="font-semibold">Revenue: Actual vs Target</h3>
              <p className="text-xs text-muted-foreground">Monthly revenue performance (in Lakhs)</p>
            </div>
            <div className="flex gap-4 text-xs font-medium">
              <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-brand"></span> Actual</div>
              <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full border border-muted-foreground bg-transparent"></span> Target</div>
            </div>
          </div>
          <div className="flex-1 w-full relative min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueVsTargetData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7C6AF7" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#7C6AF7" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333333" opacity={0.2} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#888888" }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#888888" }} tickFormatter={(val) => `₹${val}L`} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'rgba(10, 10, 15, 0.9)', borderColor: '#1E1E2E', borderRadius: '8px', fontSize: '12px' }}
                  itemStyle={{ color: '#F2F2FF' }}
                  cursor={{ stroke: '#333333', strokeWidth: 1, strokeDasharray: '3 3' }}
                />
                <Area type="monotone" dataKey="target" stroke="#888888" strokeWidth={2} strokeDasharray="5 5" fill="none" />
                <Area type="monotone" dataKey="actual" stroke="#7C6AF7" strokeWidth={3} fill="url(#colorActual)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </DashCard>

        {/* Regional Sales Donut */}
        <DashCard className="flex flex-col min-h-[400px]">
          <div className="mb-2">
            <h3 className="font-semibold">Sales by Region</h3>
            <p className="text-xs text-muted-foreground">Revenue distribution across territories</p>
          </div>
          <div className="flex-1 w-full relative flex items-center justify-center min-h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={regionalSalesData} cx="50%" cy="50%" innerRadius={70} outerRadius={100} paddingAngle={3} dataKey="value" stroke="none">
                  {regionalSalesData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                </Pie>
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'rgba(10, 10, 15, 0.9)', borderColor: '#1E1E2E', borderRadius: '8px', fontSize: '12px' }}
                  itemStyle={{ color: '#F2F2FF' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-xs text-muted-foreground">Total</span>
              <span className="text-2xl font-bold tracking-tight">₹8.4Cr</span>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {regionalSalesData.map(c => (
              <div key={c.name} className="flex items-center gap-2 text-xs bg-muted/20 p-2 rounded-lg">
                <div className="h-2.5 w-2.5 rounded-full shrink-0" style={{ backgroundColor: c.color }} />
                <span className="text-muted-foreground truncate">{c.name}</span>
                <span className="font-medium ml-auto">{c.value}%</span>
              </div>
            ))}
          </div>
        </DashCard>
        
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        
        {/* Unit Efficiency Bar Chart */}
        <DashCard>
          <div className="mb-6 flex justify-between items-center">
            <div>
              <h3 className="font-semibold flex items-center gap-2"><Factory className="h-4 w-4 text-brand" /> Unit OEE Metrics</h3>
              <p className="text-xs text-muted-foreground">Overall Equipment Effectiveness across plants</p>
            </div>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={unitEfficiencyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333333" opacity={0.2} />
                <XAxis dataKey="unit" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#888888" }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#888888" }} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'rgba(10, 10, 15, 0.9)', borderColor: '#1E1E2E', borderRadius: '8px', fontSize: '12px' }}
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Bar dataKey="oee" name="OEE %" fill="#7C6AF7" radius={[4, 4, 0, 0]} />
                <Bar dataKey="availability" name="Availability %" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="quality" name="Quality %" fill="#10B981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </DashCard>

        {/* Downtime Analysis Stacked Bar */}
        <DashCard>
          <div className="mb-6 flex justify-between items-center">
            <div>
              <h3 className="font-semibold flex items-center gap-2"><BarChart3 className="h-4 w-4 text-danger" /> Downtime Root Cause</h3>
              <p className="text-xs text-muted-foreground">Hours lost by category per week</p>
            </div>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={downtimeData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333333" opacity={0.2} />
                <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#888888" }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#888888" }} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'rgba(10, 10, 15, 0.9)', borderColor: '#1E1E2E', borderRadius: '8px', fontSize: '12px' }}
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Bar dataKey="mechanical" name="Mechanical (hrs)" stackId="a" fill="#F59E0B" radius={[0, 0, 0, 0]} />
                <Bar dataKey="electrical" name="Electrical (hrs)" stackId="a" fill="#EF4444" radius={[0, 0, 0, 0]} />
                <Bar dataKey="operator" name="Operator Err (hrs)" stackId="a" fill="#6B7280" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </DashCard>

      </div>
    </motion.div>
  );
}
