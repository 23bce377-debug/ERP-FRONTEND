"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  TrendingUp,
  IndianRupee,
  Clock,
  Plus,
  Search,
  ArrowRight,
  CheckCircle2,
  MoreHorizontal,
  X,
  ChevronRight,
  ChevronLeft,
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
  visible: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] } },
};

// ===== KPI =====
const kpis = [
  { title: "Open Quotes", value: "12", icon: FileText, color: "#7C6AF7", sub: "4 sent this week" },
  { title: "Converted", value: "7", icon: CheckCircle2, color: "#10B981", sub: "58% hit rate" },
  { title: "Pipeline Value", value: "₹68L", icon: IndianRupee, color: "#3B82F6", sub: "+₹12L this month" },
  { title: "Expired", value: "4", icon: Clock, color: "#EF4444", sub: "Needs follow-up" },
];

// ===== STATUS =====
type QuoteStatus = "Awaiting Approval" | "Sent to Customer" | "Negotiation" | "Accepted" | "Expired";

const statusStyles: Record<QuoteStatus, string> = {
  "Awaiting Approval": "bg-warning-muted text-warning",
  "Sent to Customer": "bg-info-muted text-info",
  Negotiation: "bg-[rgba(249,115,22,0.12)] text-[#F97316]",
  Accepted: "bg-success-muted text-success",
  Expired: "bg-danger-muted text-danger",
};

// ===== DATA =====
interface Quote {
  id: string;
  date: string;
  customer: string;
  product: string;
  value: string;
  validUntil: string;
  status: QuoteStatus;
}

const quotes: Quote[] = [
  { id: "QTN-1201", date: "2026-05-01", customer: "Shapoorji Pallonji", product: "BT-400 Batching Plant", value: "₹1.2Cr", validUntil: "2026-05-31", status: "Sent to Customer" },
  { id: "QTN-1202", date: "2026-04-28", customer: "Adani Infrastructure", product: "DM-600 Drum Mix Plant", value: "₹85L", validUntil: "2026-05-28", status: "Negotiation" },
  { id: "QTN-1203", date: "2026-04-25", customer: "Ethiopian Roads Auth.", product: "CR-500 Stone Crusher", value: "₹62L", validUntil: "2026-05-25", status: "Awaiting Approval" },
  { id: "QTN-1204", date: "2026-04-22", customer: "NHAI Contractor", product: "AP-200 Asphalt Plant", value: "₹44L", validUntil: "2026-06-22", status: "Accepted" },
  { id: "QTN-1205", date: "2026-04-18", customer: "Kenya Highways Board", product: "HM-320 Concrete Mixer", value: "₹28L", validUntil: "2026-05-18", status: "Sent to Customer" },
  { id: "QTN-1206", date: "2026-04-12", customer: "Kalpataru Projects", product: "CR-750 Jaw Crusher", value: "₹72L", validUntil: "2026-05-12", status: "Expired" },
  { id: "QTN-1207", date: "2026-04-08", customer: "Dangote Industries", product: "WB-150 Wheel Loader", value: "₹34L", validUntil: "2026-05-08", status: "Expired" },
  { id: "QTN-1208", date: "2026-04-05", customer: "NCC Limited", product: "BT-400 Batching Plant", value: "₹92L", validUntil: "2026-06-05", status: "Accepted" },
  { id: "QTN-1209", date: "2026-05-02", customer: "Afcons Infrastructure", product: "DM-600 Drum Mix Plant", value: "₹1.1Cr", validUntil: "2026-06-02", status: "Awaiting Approval" },
  { id: "QTN-1210", date: "2026-04-30", customer: "Gammon India", product: "AP-200 Asphalt Plant", value: "₹55L", validUntil: "2026-05-30", status: "Negotiation" },
  { id: "QTN-1211", date: "2026-04-15", customer: "JMC Projects", product: "HM-320 Concrete Mixer", value: "₹24L", validUntil: "2026-05-15", status: "Expired" },
  { id: "QTN-1212", date: "2026-05-03", customer: "IRCON International", product: "CR-500 Stone Crusher", value: "₹48L", validUntil: "2026-06-03", status: "Sent to Customer" },
];

function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div variants={itemVariants} className={cn("rounded-2xl border border-border bg-card p-5 dark:bg-card/80 dark:glass-card transition-all duration-200", className)}>
      {children}
    </motion.div>
  );
}

// ===== MULTI-STEP FORM =====
function QuotationForm({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(1);

  return (
    <div className="mt-6 space-y-6">
      {/* Step indicator */}
      <div className="flex items-center gap-2">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center gap-2">
            <div
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold transition-all duration-300",
                step >= s ? "bg-brand text-white" : "bg-muted text-muted-foreground"
              )}
            >
              {s}
            </div>
            <span className={cn("text-xs font-medium hidden sm:block", step >= s ? "text-foreground" : "text-muted-foreground")}>
              {s === 1 ? "Customer" : s === 2 ? "Product & Pricing" : "Terms & Preview"}
            </span>
            {s < 3 && <div className={cn("h-px w-8 transition-colors", step > s ? "bg-brand" : "bg-border")} />}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
            <div className="space-y-2">
              <Label>Customer Name</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select or search customer" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="shapoorji">Shapoorji Pallonji</SelectItem>
                  <SelectItem value="adani">Adani Infrastructure</SelectItem>
                  <SelectItem value="larsen">L&T Construction</SelectItem>
                  <SelectItem value="ncc">NCC Limited</SelectItem>
                  <SelectItem value="afcons">Afcons Infrastructure</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Contact Person</Label>
                <Input placeholder="Name" />
              </div>
              <div className="space-y-2">
                <Label>Phone</Label>
                <Input placeholder="+91 XXXXX XXXXX" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input type="email" placeholder="email@company.com" />
            </div>
            <div className="space-y-2">
              <Label>Delivery Location</Label>
              <Input placeholder="City, State, Country" />
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
            <div className="space-y-2">
              <Label>Product</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select product" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="hm320">HM-320 Concrete Mixer — ₹18.5L</SelectItem>
                  <SelectItem value="cr500">CR-500 Stone Crusher — ₹32L</SelectItem>
                  <SelectItem value="ap200">AP-200 Asphalt Plant — ₹45L</SelectItem>
                  <SelectItem value="bt400">BT-400 Batching Plant — ₹56L</SelectItem>
                  <SelectItem value="dm600">DM-600 Drum Mix Plant — ₹38L</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Quantity</Label>
                <Input type="number" placeholder="1" min={1} />
              </div>
              <div className="space-y-2">
                <Label>Unit Price (₹)</Label>
                <Input type="text" placeholder="₹0.00" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Discount (%)</Label>
                <Input type="number" placeholder="0" min={0} max={100} />
              </div>
              <div className="space-y-2">
                <Label>GST (%)</Label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">0% (Export)</SelectItem>
                    <SelectItem value="5">5%</SelectItem>
                    <SelectItem value="12">12%</SelectItem>
                    <SelectItem value="18">18%</SelectItem>
                    <SelectItem value="28">28%</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Custom Specifications</Label>
              <Textarea placeholder="Special configurations, add-ons, color preferences..." rows={3} />
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Valid Until</Label>
                <Input type="date" />
              </div>
              <div className="space-y-2">
                <Label>Payment Terms</Label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="advance">100% Advance</SelectItem>
                    <SelectItem value="50-50">50/50 Split</SelectItem>
                    <SelectItem value="lc">Letter of Credit</SelectItem>
                    <SelectItem value="30-40-30">30-40-30</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Warranty Period</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select warranty" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="6">6 Months</SelectItem>
                  <SelectItem value="12">12 Months</SelectItem>
                  <SelectItem value="18">18 Months</SelectItem>
                  <SelectItem value="24">24 Months</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Delivery Timeline</Label>
              <Input placeholder="e.g. 45 days from PO confirmation" />
            </div>
            <div className="space-y-2">
              <Label>Terms & Conditions</Label>
              <Textarea placeholder="Additional terms..." rows={3} />
            </div>

            {/* Preview card */}
            <div className="rounded-xl border border-border bg-muted/30 p-4 space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Quote Preview</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <span className="text-muted-foreground">Product</span>
                <span className="font-medium">HM-320 Concrete Mixer</span>
                <span className="text-muted-foreground">Qty</span>
                <span className="font-medium">1</span>
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">₹18,50,000</span>
                <span className="text-muted-foreground">GST (18%)</span>
                <span className="font-medium">₹3,33,000</span>
                <span className="text-muted-foreground font-semibold">Total</span>
                <span className="font-bold text-brand">₹21,83,000</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex gap-3 pt-2">
        {step > 1 && (
          <Button variant="outline" className="gap-1.5" onClick={() => setStep(step - 1)}>
            <ChevronLeft className="h-3.5 w-3.5" /> Back
          </Button>
        )}
        <div className="flex-1" />
        {step < 3 ? (
          <Button className="gap-1.5 bg-brand hover:bg-brand-dark text-white" onClick={() => setStep(step + 1)}>
            Next <ChevronRight className="h-3.5 w-3.5" />
          </Button>
        ) : (
          <Button className="gap-1.5 bg-brand hover:bg-brand-dark text-white" onClick={onClose}>
            <CheckCircle2 className="h-3.5 w-3.5" /> Create Quotation
          </Button>
        )}
      </div>
    </div>
  );
}

// ===== MAIN PAGE =====
export default function QuotationPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);

  const filtered = quotes.filter(
    (q) =>
      q.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.product.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      {/* KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.title}>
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
            </Card>
          );
        })}
      </div>

      {/* Actions Bar */}
      <Card>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search quotations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-9 w-72 pl-9 text-sm"
            />
          </div>
          <Button size="sm" className="h-9 gap-1.5 bg-brand hover:bg-brand-dark text-white" onClick={() => setDrawerOpen(true)}>
            <Plus className="h-3.5 w-3.5" />
            Create Quotation
          </Button>
        </div>
      </Card>

      {/* Quotation Table */}
      <Card className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Quote No</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Date</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Customer</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground hidden md:table-cell">Product</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Value</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground hidden lg:table-cell">Valid Until</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((q) => (
                <tr key={q.id} className="border-b border-border/50 transition-colors duration-150 last:border-0 hover:bg-muted/20">
                  <td className="px-4 py-3 text-sm font-medium">{q.id}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">
                    {new Date(q.date).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })}
                  </td>
                  <td className="px-4 py-3 text-sm font-medium">{q.customer}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground hidden md:table-cell">{q.product}</td>
                  <td className="px-4 py-3 text-sm font-semibold">{q.value}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground hidden lg:table-cell">
                    {new Date(q.validUntil).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
                  </td>
                  <td className="px-4 py-3">
                    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium", statusStyles[q.status])}>
                      {q.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {q.status === "Accepted" ? (
                      <Button size="sm" variant="outline" className="h-7 gap-1 text-xs text-success border-success/30 hover:bg-success-muted">
                        <ArrowRight className="h-3 w-3" /> Convert
                      </Button>
                    ) : (
                      <button className="flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                        <MoreHorizontal className="h-4 w-4" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between border-t border-border px-4 py-3">
          <p className="text-xs text-muted-foreground">
            Showing {filtered.length} of {quotes.length} quotations
          </p>
        </div>
      </Card>

      {/* Multi-step Quotation Drawer */}
      <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
        <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
          <SheetHeader>
            <SheetTitle>Create Quotation</SheetTitle>
            <SheetDescription>Build a detailed quotation for your customer.</SheetDescription>
          </SheetHeader>
          <QuotationForm onClose={() => setDrawerOpen(false)} />
        </SheetContent>
      </Sheet>
    </motion.div>
  );
}
