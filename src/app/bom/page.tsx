"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  Search,
  Plus,
  Download,
  ChevronRight,
  ChevronDown,
  Settings,
  Package,
  Wrench,
  Cpu,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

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
const products = [
  { id: "P-001", name: "Gantry Crane 20T", type: "Heavy Machinery", rev: "A.2" },
  { id: "P-002", name: "HM-320 Concrete Mixer", type: "Construction", rev: "C.1" },
  { id: "P-003", name: "CR-500 Stone Crusher", type: "Mining", rev: "B.4" },
  { id: "P-004", name: "AP-200 Asphalt Plant", type: "Construction", rev: "A.1" },
  { id: "P-005", name: "WB-150 Wheel Loader", type: "Earthmoving", rev: "D.2" },
  { id: "P-006", name: "BT-400 Batching Plant", type: "Construction", rev: "B.1" },
  { id: "P-007", name: "DM-600 Drum Mix", type: "Construction", rev: "A.5" },
  { id: "P-008", name: "Jaw Crusher 750", type: "Mining", rev: "C.3" },
];

// Tree Data Structure
interface BOMNode {
  id: string;
  name: string;
  type: "Assembly" | "Sub-Assembly" | "Part";
  source: "Fabricated" | "Purchased";
  qty: number;
  unit: string;
  cost: number;
  children?: BOMNode[];
}

const gantryBOM: BOMNode = {
  id: "GC-20T-00",
  name: "Gantry Crane 20T Complete Assembly",
  type: "Assembly",
  source: "Fabricated",
  qty: 1,
  unit: "Set",
  cost: 1450000,
  children: [
    {
      id: "GC-20T-10",
      name: "Main Girder Assembly",
      type: "Sub-Assembly",
      source: "Fabricated",
      qty: 2,
      unit: "Nos",
      cost: 450000,
      children: [
        { id: "P-ISMB-500", name: "I-Beam ISMB 500", type: "Part", source: "Purchased", qty: 24, unit: "Mtr", cost: 120000 },
        { id: "P-PLT-12", name: "MS Plate 12mm", type: "Part", source: "Purchased", qty: 1500, unit: "Kg", cost: 105000 },
        { id: "P-WELD-7018", name: "Welding Electrode E7018", type: "Part", source: "Purchased", qty: 50, unit: "Box", cost: 15000 },
      ]
    },
    {
      id: "GC-20T-20",
      name: "End Carriage Assembly",
      type: "Sub-Assembly",
      source: "Fabricated",
      qty: 2,
      unit: "Nos",
      cost: 280000,
      children: [
        { id: "P-WHL-400", name: "Forged Wheel 400mm", type: "Part", source: "Purchased", qty: 4, unit: "Nos", cost: 80000 },
        { id: "P-MTR-7.5", name: "Geared Motor 7.5kW", type: "Part", source: "Purchased", qty: 2, unit: "Nos", cost: 120000 },
        { id: "P-BRG-6312", name: "Bearing 6312 ZZ", type: "Part", source: "Purchased", qty: 8, unit: "Nos", cost: 24000 },
      ]
    },
    {
      id: "GC-20T-30",
      name: "Hoist Mechanism 20T",
      type: "Sub-Assembly",
      source: "Purchased",
      qty: 1,
      unit: "Set",
      cost: 420000,
    },
    {
      id: "GC-20T-40",
      name: "Electrical Control Panel",
      type: "Sub-Assembly",
      source: "Fabricated",
      qty: 1,
      unit: "Set",
      cost: 180000,
      children: [
        { id: "P-VFD-30", name: "VFD Drive 30kW", type: "Part", source: "Purchased", qty: 1, unit: "Nos", cost: 85000 },
        { id: "P-CNT-100", name: "Contactor 100A", type: "Part", source: "Purchased", qty: 4, unit: "Nos", cost: 12000 },
        { id: "P-CBL-4C", name: "Cable 4C x 16sqmm", type: "Part", source: "Purchased", qty: 120, unit: "Mtr", cost: 36000 },
      ]
    }
  ]
};

function DashCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div variants={itemVariants} className={cn("rounded-2xl border border-border bg-card dark:bg-card/80 dark:glass-card", className)}>
      {children}
    </motion.div>
  );
}

// Recursive Tree Node Component
function TreeNode({ node, level = 0 }: { node: BOMNode; level?: number }) {
  const [expanded, setExpanded] = useState(level < 2);
  const hasChildren = node.children && node.children.length > 0;

  const Icon = node.type === "Assembly" ? Package : node.type === "Sub-Assembly" ? Settings : Wrench;

  return (
    <div className="w-full">
      <div 
        className={cn(
          "flex items-center py-2 px-3 hover:bg-muted/30 border-b border-border/30 transition-colors",
          level === 0 ? "bg-muted/20 rounded-t-lg" : ""
        )}
        style={{ paddingLeft: `${(level * 24) + 12}px` }}
      >
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <button 
            onClick={() => hasChildren && setExpanded(!expanded)}
            className={cn("p-0.5 rounded hover:bg-muted transition-colors", !hasChildren && "invisible")}
          >
            {expanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
          </button>
          
          <Icon className={cn("h-4 w-4", level === 0 ? "text-brand" : "text-muted-foreground")} />
          
          <div className="flex flex-col min-w-0">
            <span className={cn("text-sm truncate", level === 0 ? "font-semibold" : "font-medium")}>
              {node.name}
            </span>
            <span className="text-[10px] text-muted-foreground">{node.id}</span>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <span className={cn(
            "rounded-md px-2 py-0.5 text-[10px] font-medium hidden md:inline-block w-20 text-center",
            node.source === "Fabricated" ? "bg-info/10 text-info" : "bg-warning/10 text-warning"
          )}>
            {node.source}
          </span>
          <div className="w-16 text-right">
            <span className="font-semibold">{node.qty}</span>
            <span className="text-muted-foreground ml-1">{node.unit}</span>
          </div>
          <div className="w-24 text-right hidden sm:block">
            ₹{(node.cost / 100000).toFixed(2)}L
          </div>
        </div>
      </div>

      <AnimatePresence>
        {expanded && hasChildren && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            {node.children!.map((child) => (
              <TreeNode key={child.id} node={child} level={level + 1} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function BOMPage() {
  const [selectedProduct, setSelectedProduct] = useState(products[0]);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="h-[calc(100vh-8rem)] flex flex-col gap-4">
      {/* Header Actions */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Bill of Materials Explorer</h2>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="h-9 gap-1.5">
            <Download className="h-3.5 w-3.5" />
            Export BOM
          </Button>
          <Button size="sm" className="h-9 gap-1.5 bg-brand hover:bg-brand-dark text-white">
            <Plus className="h-3.5 w-3.5" />
            New BOM
          </Button>
        </div>
      </div>

      {/* Main Layout */}
      <div className="flex gap-4 flex-1 min-h-0">
        
        {/* Left Panel: Products List */}
        <DashCard className="w-80 flex flex-col overflow-hidden hidden lg:flex">
          <div className="p-4 border-b border-border">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-9 pl-9 text-sm"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-2 scrollbar-thin">
            {products.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelectedProduct(p)}
                className={cn(
                  "w-full flex flex-col items-start p-3 rounded-lg text-left transition-colors mb-1",
                  selectedProduct.id === p.id ? "bg-brand/10 border border-brand/20" : "hover:bg-muted border border-transparent"
                )}
              >
                <div className="flex justify-between w-full mb-1">
                  <span className={cn("text-sm font-medium", selectedProduct.id === p.id ? "text-brand" : "")}>
                    {p.name}
                  </span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted font-mono">Rev {p.rev}</span>
                </div>
                <div className="flex justify-between w-full text-xs text-muted-foreground">
                  <span>{p.id}</span>
                  <span>{p.type}</span>
                </div>
              </button>
            ))}
          </div>
        </DashCard>

        {/* Right Panel: BOM Tree */}
        <DashCard className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="p-4 border-b border-border bg-muted/10 flex justify-between items-center">
            <div>
              <h3 className="text-base font-semibold">{selectedProduct.name}</h3>
              <p className="text-xs text-muted-foreground mt-0.5">BOM Revision {selectedProduct.rev} • Total Cost: ₹14.5L</p>
            </div>
            <div className="flex gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground px-2 py-1 rounded-md bg-muted">
                <span className="h-2 w-2 rounded-full bg-info"></span> Fabricated
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground px-2 py-1 rounded-md bg-muted">
                <span className="h-2 w-2 rounded-full bg-warning"></span> Purchased
              </span>
            </div>
          </div>

          {/* Tree Header Row */}
          <div className="flex items-center py-2 px-4 border-b border-border bg-muted/30 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <div className="flex-1 pl-6">Item Description</div>
            <div className="flex items-center gap-4">
              <div className="w-20 text-center hidden md:block">Source</div>
              <div className="w-16 text-right">Qty</div>
              <div className="w-24 text-right hidden sm:block">Std Cost</div>
            </div>
          </div>

          {/* Tree Body */}
          <div className="flex-1 overflow-y-auto scrollbar-thin p-4">
            <div className="rounded-lg border border-border overflow-hidden">
              <TreeNode node={gantryBOM} />
            </div>
          </div>
        </DashCard>
        
      </div>
    </motion.div>
  );
}
