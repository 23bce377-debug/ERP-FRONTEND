"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DndContext,
  DragOverlay,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
  type DragStartEvent,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  Users,
  TrendingUp,
  IndianRupee,
  Target,
  LayoutGrid,
  List,
  GripVertical,
  Building2,
  Globe,
  Award,
  Handshake,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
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

// ===== TYPES & DATA =====
type LeadSource = "IndiaMart" | "Website" | "Exhibition" | "Referral";
type KanbanColumn = "New Enquiry" | "Contacted" | "Quotation Sent" | "Converted";

const sourceBadgeStyles: Record<LeadSource, string> = {
  IndiaMart: "bg-[rgba(99,102,241,0.12)] text-[#6366F1]",
  Website: "bg-info-muted text-info",
  Exhibition: "bg-warning-muted text-warning",
  Referral: "bg-success-muted text-success",
};

interface Lead {
  id: string;
  company: string;
  contact: string;
  product: string;
  value: string;
  source: LeadSource;
  column: KanbanColumn;
  daysOld: number;
}

const initialLeads: Lead[] = [
  { id: "L001", company: "Afcons Infrastructure", contact: "Rajesh Menon", product: "Batching Plant", value: "₹92L", source: "IndiaMart", column: "New Enquiry", daysOld: 1 },
  { id: "L002", company: "KEC International", contact: "Suresh Patel", product: "Stone Crusher", value: "₹45L", source: "Website", column: "New Enquiry", daysOld: 2 },
  { id: "L003", company: "Arabian Construction", contact: "Ahmed Al-Sayed", product: "Asphalt Plant", value: "₹1.1Cr", source: "Exhibition", column: "New Enquiry", daysOld: 3 },
  { id: "L004", company: "Dilip Buildcon", contact: "Manish Gupta", product: "Drum Mix Plant", value: "₹68L", source: "Referral", column: "Contacted", daysOld: 5 },
  { id: "L005", company: "Egypt Contracting Co.", contact: "Hassan Mostafa", product: "Concrete Mixer", value: "₹22L", source: "Exhibition", column: "Contacted", daysOld: 7 },
  { id: "L006", company: "Sadbhav Engineering", contact: "Amit Shah", product: "Wheel Loader", value: "₹34L", source: "IndiaMart", column: "Contacted", daysOld: 8 },
  { id: "L007", company: "IRCON International", contact: "Deepak Verma", product: "Jaw Crusher", value: "₹58L", source: "Website", column: "Quotation Sent", daysOld: 12 },
  { id: "L008", company: "Gammon Engineers", contact: "Priya Nair", product: "Batching Plant", value: "₹78L", source: "Referral", column: "Quotation Sent", daysOld: 14 },
  { id: "L009", company: "NCC Limited", contact: "Ravi Kumar", product: "Asphalt Plant", value: "₹55L", source: "IndiaMart", column: "Quotation Sent", daysOld: 10 },
  { id: "L010", company: "JMC Projects", contact: "Vikas Jain", product: "Drum Mix Plant", value: "₹42L", source: "Website", column: "Converted", daysOld: 20 },
  { id: "L011", company: "Shapoorji Pallonji", contact: "Naved Khan", product: "Batching Plant", value: "₹1.2Cr", source: "Referral", column: "Converted", daysOld: 25 },
  { id: "L012", company: "Al-Futtaim Group", contact: "Mohammed Rashid", product: "Concrete Mixer", value: "₹18L", source: "Exhibition", column: "Converted", daysOld: 22 },
];

const columns: KanbanColumn[] = ["New Enquiry", "Contacted", "Quotation Sent", "Converted"];

const columnConfig: Record<KanbanColumn, { color: string; icon: React.ElementType }> = {
  "New Enquiry": { color: "#7C6AF7", icon: Target },
  Contacted: { color: "#3B82F6", icon: Handshake },
  "Quotation Sent": { color: "#F59E0B", icon: Globe },
  Converted: { color: "#10B981", icon: Award },
};

const kpis = [
  { title: "Total Leads", value: "24", icon: Users, color: "#7C6AF7", sub: "8 new this week" },
  { title: "Conversion Rate", value: "32%", icon: TrendingUp, color: "#10B981", sub: "+5% vs last month" },
  { title: "Pipeline Value", value: "₹7.2Cr", icon: IndianRupee, color: "#3B82F6", sub: "Weighted: ₹2.4Cr" },
  { title: "Avg Close Time", value: "18 days", icon: Target, color: "#F59E0B", sub: "-3 days improved" },
];

const sourceData = [
  { name: "IndiaMart", leads: 8, value: 3.2 },
  { name: "Website", leads: 6, value: 2.1 },
  { name: "Exhibition", leads: 5, value: 2.8 },
  { name: "Referral", leads: 5, value: 2.5 },
];

// ===== CARD COMPONENTS =====
function DashCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div variants={itemVariants} className={cn("rounded-2xl border border-border bg-card p-5 dark:bg-card/80 dark:glass-card transition-all duration-200", className)}>
      {children}
    </motion.div>
  );
}

// ===== LEAD CARD =====
function LeadCard({ lead }: { lead: Lead }) {
  return (
    <div className="rounded-xl border border-border/60 bg-card p-3 space-y-2 transition-all duration-200 hover:border-brand/30 hover:shadow-sm dark:bg-surface/50">
      <div className="flex items-start justify-between">
        <div className="min-w-0">
          <h4 className="text-sm font-medium truncate">{lead.company}</h4>
          <p className="text-[11px] text-muted-foreground">{lead.contact}</p>
        </div>
        <GripVertical className="h-4 w-4 flex-shrink-0 text-muted-foreground/50 cursor-grab" />
      </div>
      <p className="text-xs text-muted-foreground">{lead.product}</p>
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold">{lead.value}</span>
        <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", sourceBadgeStyles[lead.source])}>
          {lead.source}
        </span>
      </div>
      <div className="text-[10px] text-muted-foreground">{lead.daysOld}d ago</div>
    </div>
  );
}

// ===== SORTABLE LEAD CARD =====
function SortableLeadCard({ lead }: { lead: Lead }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: lead.id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <LeadCard lead={lead} />
    </div>
  );
}

// ===== DROPPABLE COLUMN =====
function KanbanColumnComponent({ column, leads }: { column: KanbanColumn; leads: Lead[] }) {
  const config = columnConfig[column];
  const Icon = config.icon;

  return (
    <div className="flex flex-col rounded-2xl border border-border bg-muted/20 dark:bg-muted/10 min-w-[260px]">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border/50">
        <div className="flex h-6 w-6 items-center justify-center rounded-lg" style={{ backgroundColor: `${config.color}15` }}>
          <Icon className="h-3.5 w-3.5" style={{ color: config.color }} />
        </div>
        <span className="text-sm font-semibold">{column}</span>
        <span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-muted text-[10px] font-bold text-muted-foreground">
          {leads.length}
        </span>
      </div>
      <SortableContext items={leads.map((l) => l.id)} strategy={verticalListSortingStrategy}>
        <div className="flex flex-col gap-2 p-3 min-h-[120px] max-h-[calc(100vh-360px)] overflow-y-auto scrollbar-thin">
          {leads.map((lead) => (
            <SortableLeadCard key={lead.id} lead={lead} />
          ))}
          {leads.length === 0 && (
            <div className="flex items-center justify-center py-8 text-xs text-muted-foreground">
              Drop leads here
            </div>
          )}
        </div>
      </SortableContext>
    </div>
  );
}

// ===== MAIN PAGE =====
export default function CRMPage() {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [viewMode, setViewMode] = useState<"kanban" | "list">("kanban");
  const [activeLead, setActiveLead] = useState<Lead | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  );

  function handleDragStart(event: DragStartEvent) {
    const lead = leads.find((l) => l.id === event.active.id);
    setActiveLead(lead || null);
  }

  function handleDragEnd(event: DragEndEvent) {
    setActiveLead(null);
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    // Find the target column
    const overLead = leads.find((l) => l.id === overId);
    if (overLead) {
      setLeads((prev) =>
        prev.map((l) => (l.id === activeId ? { ...l, column: overLead.column } : l))
      );
    }
  }

  function getColumnLeads(column: KanbanColumn) {
    return leads.filter((l) => l.column === column);
  }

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

      {/* View Toggle */}
      <DashCard>
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold">Lead Pipeline</h3>
          <div className="flex items-center gap-1 rounded-lg bg-muted p-1">
            <button
              onClick={() => setViewMode("kanban")}
              className={cn("flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all", viewMode === "kanban" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground")}
            >
              <LayoutGrid className="h-3.5 w-3.5" /> Board
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={cn("flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all", viewMode === "list" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground")}
            >
              <List className="h-3.5 w-3.5" /> List
            </button>
          </div>
        </div>
      </DashCard>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-4">
        {/* Main Content (3 cols) */}
        <div className="xl:col-span-3">
          {viewMode === "kanban" ? (
            <DndContext sensors={sensors} collisionDetection={closestCorners} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {columns.map((col) => (
                  <KanbanColumnComponent key={col} column={col} leads={getColumnLeads(col)} />
                ))}
              </div>
              <DragOverlay>
                {activeLead ? <LeadCard lead={activeLead} /> : null}
              </DragOverlay>
            </DndContext>
          ) : (
            <DashCard className="p-0 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border bg-muted/30">
                      <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Company</th>
                      <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Contact</th>
                      <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground hidden md:table-cell">Product</th>
                      <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Value</th>
                      <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Source</th>
                      <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Stage</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leads.map((lead) => (
                      <tr key={lead.id} className="border-b border-border/50 transition-colors duration-150 last:border-0 hover:bg-muted/20">
                        <td className="px-4 py-3">
                          <div>
                            <span className="text-sm font-medium">{lead.company}</span>
                            <span className="block text-[11px] text-muted-foreground">{lead.daysOld}d ago</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm">{lead.contact}</td>
                        <td className="px-4 py-3 text-sm text-muted-foreground hidden md:table-cell">{lead.product}</td>
                        <td className="px-4 py-3 text-sm font-semibold">{lead.value}</td>
                        <td className="px-4 py-3">
                          <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", sourceBadgeStyles[lead.source])}>
                            {lead.source}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-muted-foreground">{lead.column}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </DashCard>
          )}
        </div>

        {/* Right Panel: Source Breakdown */}
        <DashCard className="xl:col-span-1">
          <h3 className="text-sm font-semibold mb-1">Lead Sources</h3>
          <p className="text-xs text-muted-foreground mb-4">Breakdown by channel</p>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sourceData} layout="vertical" margin={{ left: 0, right: 10, top: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} width={70} />
                <RechartsTooltip
                  contentStyle={{ backgroundColor: "var(--card)", border: "1px solid var(--border)", borderRadius: "12px", fontSize: "12px" }}
                  formatter={(value: number, name: string) => [name === "leads" ? `${value} leads` : `₹${value}Cr`, name === "leads" ? "Count" : "Value"]}
                />
                <Bar dataKey="leads" fill="#7C6AF7" radius={[0, 6, 6, 0]} barSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
            {sourceData.map((s) => (
              <div key={s.name} className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">{s.name}</span>
                <span className="font-medium">₹{s.value}Cr</span>
              </div>
            ))}
          </div>
        </DashCard>
      </div>
    </motion.div>
  );
}
