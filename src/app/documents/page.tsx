"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  FileCheck2,
  AlertTriangle,
  UploadCloud,
  Search,
  Filter,
  FolderOpen,
  Folder,
  Download,
  MoreHorizontal,
  ChevronRight,
  ArrowUpDown,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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

// ===== DATA =====
const kpis = [
  { title: "Total Documents", value: "2,846", icon: FileText, color: "#3B82F6", sub: "in system" },
  { title: "Engineering Drawings", value: "488", icon: FolderOpen, color: "#7C6AF7", sub: "approved" },
  { title: "Uploaded This Month", value: "42", icon: UploadCloud, color: "#10B981", sub: "+12% vs last month" },
  { title: "Expiring Soon", value: "7", icon: AlertTriangle, color: "#EF4444", sub: "requires renewal" },
];

const folders = ["All Documents", "Engineering Drawings", "Quality Certificates", "Export Docs", "HR Policies", "Commercial"];

interface DocumentItem {
  id: string;
  name: string;
  category: string;
  related: string;
  uploaded: string;
  valid: string;
  status: "Active" | "Expiring" | "Expired";
  daysLeft?: number;
}

const docs: DocumentItem[] = [
  { id: "DOC-991", name: "ISO 9001:2015 Certificate", category: "Quality Certificates", related: "Company Wide", uploaded: "10 Jan 2024", valid: "15 May 2026", status: "Expiring", daysLeft: 11 },
  { id: "DOC-821", name: "Gantry Crane 20T Gen Arr.", category: "Engineering Drawings", related: "PRD-20T-EOT", uploaded: "05 Apr 2026", valid: "N/A", status: "Active" },
  { id: "DOC-505", name: "Pollution Control Board NOC", category: "Commercial", related: "Plant 1", uploaded: "22 Mar 2023", valid: "01 May 2026", status: "Expired", daysLeft: 0 },
  { id: "DOC-442", name: "Bill of Lading #BL4412", category: "Export Docs", related: "EXP-Oman-04", uploaded: "02 May 2026", valid: "N/A", status: "Active" },
  { id: "DOC-112", name: "Employee Handbook v3", category: "HR Policies", related: "HR Dept", uploaded: "15 Jan 2026", valid: "N/A", status: "Active" },
];

const statusStyles: Record<string, string> = {
  Active: "bg-success-muted text-success",
  Expiring: "bg-warning-muted text-warning",
  Expired: "bg-danger-muted text-danger",
};

function DashCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div variants={itemVariants} className={cn("rounded-2xl border border-border bg-card p-5 dark:bg-card/80 dark:glass-card", className)}>
      {children}
    </motion.div>
  );
}

export default function DocumentsPage() {
  const [activeFolder, setActiveFolder] = useState("All Documents");
  const [search, setSearch] = useState("");
  const [showUploadModal, setShowUploadModal] = useState(false);

  const filteredDocs = docs.filter(d => 
    (activeFolder === "All Documents" || d.category === activeFolder) &&
    (d.name.toLowerCase().includes(search.toLowerCase()) || d.id.toLowerCase().includes(search.toLowerCase()))
  );

  const { items: sortedDocs, requestSort, sortConfig } = useSortableData(filteredDocs, { key: "id", direction: "desc" });

  const SortIcon = ({ columnKey }: { columnKey: keyof DocumentItem }) => {
    if (sortConfig?.key === columnKey) {
      return <ArrowUpDown className={cn("ml-1 h-3 w-3", sortConfig.direction === "asc" ? "text-brand" : "text-brand rotate-180")} />;
    }
    return <ArrowUpDown className="ml-1 h-3 w-3 opacity-20 group-hover:opacity-100" />;
  };

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      {/* KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <DashCard key={kpi.title} className={cn("p-5", kpi.title === "Expiring Soon" && "border-danger/30 bg-danger/5")}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-muted-foreground">{kpi.title}</p>
                  <p className={cn("mt-1 text-2xl font-semibold tracking-tight", kpi.title === "Expiring Soon" && "text-danger")}>{kpi.value}</p>
                  <p className={cn("mt-0.5 text-[11px]", kpi.title === "Expiring Soon" ? "text-danger/80" : "text-muted-foreground")}>{kpi.sub}</p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ backgroundColor: `${kpi.color}15` }}>
                  <Icon className="h-5 w-5" style={{ color: kpi.color }} />
                </div>
              </div>
            </DashCard>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Left Sidebar Folder Tree */}
        <DashCard className="lg:col-span-1 p-0 overflow-hidden flex flex-col max-h-[600px]">
          <div className="p-4 border-b border-border bg-muted/10">
            <h3 className="font-semibold text-sm">Directory</h3>
          </div>
          <div className="p-2 space-y-1 overflow-y-auto">
            {folders.map(folder => (
              <button
                key={folder}
                onClick={() => setActiveFolder(folder)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-left",
                  activeFolder === folder ? "bg-brand/10 text-brand" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {activeFolder === folder ? <FolderOpen className="h-4 w-4" /> : <Folder className="h-4 w-4" />}
                {folder}
              </button>
            ))}
          </div>
        </DashCard>

        {/* Right Content Table */}
        <DashCard className="lg:col-span-3 p-0 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-border flex justify-between items-center bg-muted/10 flex-wrap gap-4">
            <h3 className="font-semibold">{activeFolder}</h3>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input 
                  placeholder="Search doc name or ID..." 
                  className="h-9 w-64 pl-9 text-sm" 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <Button size="sm" className="h-9 gap-1.5 bg-brand hover:bg-brand-dark text-white" onClick={() => setShowUploadModal(true)}>
                <UploadCloud className="h-3.5 w-3.5" /> Upload File
              </Button>
            </div>
          </div>
          
          <div className="overflow-x-auto flex-1">
            {sortedDocs.length === 0 ? (
              <EmptyState 
                title="No documents found" 
                description={`We couldn't find any documents matching your search in "${activeFolder}".`}
                onAction={() => setSearch("")}
              />
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground cursor-pointer group" onClick={() => requestSort("id")}>
                      <div className="flex items-center">Doc ID <SortIcon columnKey="id" /></div>
                    </th>
                    <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground cursor-pointer group" onClick={() => requestSort("name")}>
                      <div className="flex items-center">Document Name <SortIcon columnKey="name" /></div>
                    </th>
                    <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground cursor-pointer group" onClick={() => requestSort("category")}>
                      <div className="flex items-center">Category <SortIcon columnKey="category" /></div>
                    </th>
                    <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Related To</th>
                    <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground cursor-pointer group" onClick={() => requestSort("uploaded")}>
                      <div className="flex items-center">Uploaded <SortIcon columnKey="uploaded" /></div>
                    </th>
                    <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground cursor-pointer group" onClick={() => requestSort("valid")}>
                      <div className="flex items-center">Valid Until <SortIcon columnKey="valid" /></div>
                    </th>
                    <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground cursor-pointer group" onClick={() => requestSort("status")}>
                      <div className="flex items-center">Status <SortIcon columnKey="status" /></div>
                    </th>
                    <th className="px-4 py-3"></th>
                  </tr>
                </thead>
                <tbody>
                  {sortedDocs.map((doc) => (
                    <tr key={doc.id} className={cn("border-b border-border/50 hover:bg-muted/20 transition-colors", doc.status === "Expired" && "bg-danger/5")}>
                      <td className="px-4 py-3 text-[11px] font-mono text-muted-foreground">{doc.id}</td>
                      <td className="px-4 py-3 text-sm font-medium">
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-brand" />
                          {doc.name}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs text-muted-foreground">{doc.category}</td>
                      <td className="px-4 py-3 text-xs text-muted-foreground">{doc.related}</td>
                      <td className="px-4 py-3 text-xs text-muted-foreground">{doc.uploaded}</td>
                      <td className="px-4 py-3 text-xs font-medium">
                        {doc.valid}
                        {doc.status === "Expiring" && (
                          <span className="block text-[10px] text-warning flex items-center gap-1 mt-0.5">
                            <AlertTriangle className="h-3 w-3" /> Expires in {doc.daysLeft} days
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium", statusStyles[doc.status])}>
                          {doc.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted">
                          <Download className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </DashCard>
      </div>

      {/* Upload Modal */}
      <AnimatePresence>
        {showUploadModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-0">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
              onClick={() => setShowUploadModal(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg rounded-2xl border border-border bg-card shadow-2xl z-10 overflow-hidden"
            >
              <div className="p-4 border-b border-border flex justify-between items-center bg-muted/10">
                <h3 className="font-semibold text-lg">Upload Document</h3>
                <Button variant="ghost" size="icon" onClick={() => setShowUploadModal(false)} className="h-8 w-8"><X className="h-4 w-4" /></Button>
              </div>
              <div className="p-6 space-y-6">
                
                {/* Drag and Drop Zone */}
                <div className="border-2 border-dashed border-brand/50 rounded-xl p-8 flex flex-col items-center justify-center bg-brand/5 hover:bg-brand/10 transition-colors cursor-pointer group">
                  <div className="h-12 w-12 rounded-full bg-brand/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <UploadCloud className="h-6 w-6 text-brand" />
                  </div>
                  <h4 className="font-semibold mb-1">Click to upload or drag and drop</h4>
                  <p className="text-xs text-muted-foreground">PDF, DOCX, XLSX or Images (max. 50MB)</p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-muted-foreground">Document Name</label>
                    <Input placeholder="Enter document name" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-muted-foreground">Category</label>
                      <select className="w-full h-10 px-3 rounded-md border border-border bg-background text-sm focus:outline-none focus:ring-1 focus:ring-brand">
                        <option>Select Category...</option>
                        <option>Engineering Drawings</option>
                        <option>Commercial</option>
                        <option>Quality Certificates</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-muted-foreground">Valid Until (Optional)</label>
                      <Input type="date" />
                    </div>
                  </div>
                </div>

              </div>
              <div className="p-4 border-t border-border bg-muted/10 flex gap-3 justify-end">
                <Button variant="outline" onClick={() => setShowUploadModal(false)}>Cancel</Button>
                <Button className="bg-brand hover:bg-brand-dark text-white">Upload File</Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </motion.div>
  );
}
