"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2,
  Bell,
  Link as LinkIcon,
  Factory,
  Save,
  CheckCircle2,
  AlertCircle,
  Plus,
  RefreshCw,
  Mail,
  Smartphone,
  MessageCircle,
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

const tabs = [
  { id: "company", label: "Company Info", icon: Building2 },
  { id: "units", label: "Manufacturing Units", icon: Factory },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "integrations", label: "Integrations", icon: LinkIcon },
];

const manufacturingUnits = [
  { id: "U1", name: "Plant 1 - Heavy Fabrication", location: "Sukher Ind. Area, Udaipur", area: "45,000 sq ft", status: "Active" },
  { id: "U2", name: "Plant 2 - Machining", location: "Madri Ind. Area, Udaipur", area: "20,000 sq ft", status: "Active" },
  { id: "U3", name: "Plant 3 - Assembly & Testing", location: "Gudli Ind. Area, Udaipur", area: "60,000 sq ft", status: "Active" },
  { id: "U4", name: "Plant 4 - Electronics", location: "Kaladwas, Udaipur", area: "15,000 sq ft", status: "Under Maintenance" },
  { id: "U5", name: "Warehouse Alpha", location: "Sukher Ind. Area, Udaipur", area: "30,000 sq ft", status: "Active" },
];

const integrations = [
  { name: "IndiaMart", desc: "B2B Lead Generation", status: "Connected", icon: LinkIcon, color: "#10B981" },
  { name: "GST Portal", desc: "Automated GSTR Filing", status: "Connected", icon: LinkIcon, color: "#10B981" },
  { name: "WhatsApp Business", desc: "Customer Notifications", status: "Connected", icon: MessageCircle, color: "#10B981" },
  { name: "ICEGATE", desc: "Customs & Export Tracking", status: "Pending Setup", icon: Globe, color: "#F59E0B" },
  { name: "HDFC NetBanking", desc: "Automated Reconciliations", status: "Pending Setup", icon: Building2, color: "#F59E0B" },
  { name: "ZKTeco Biometric", desc: "Attendance Sync", status: "Not Connected", icon: Users, color: "#EF4444" },
];

// Reusing some generic lucide icons for integration array above since we don't have custom brand icons
import { Globe, Users } from "lucide-react";

const notificationEvents = [
  { event: "New Sales Order", email: true, sms: false, whatsapp: true },
  { event: "PO Approval Required", email: true, sms: true, whatsapp: false },
  { event: "Inventory Low Stock", email: true, sms: false, whatsapp: false },
  { event: "Machine Breakdown", email: true, sms: true, whatsapp: true },
  { event: "Payment Received", email: true, sms: false, whatsapp: true },
];

function DashCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div variants={itemVariants} className={cn("rounded-2xl border border-border bg-card p-6 dark:bg-card/80 dark:glass-card", className)}>
      {children}
    </motion.div>
  );
}

// Custom Animated Toggle Switch
function Toggle({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <button
      onClick={onChange}
      className={cn(
        "relative inline-flex h-5 w-9 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none",
        checked ? "bg-brand" : "bg-muted"
      )}
    >
      <span
        className={cn(
          "pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
          checked ? "translate-x-4" : "translate-x-0"
        )}
      />
    </button>
  );
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("company");
  const [notifState, setNotifState] = useState(notificationEvents);

  const toggleNotif = (index: number, type: 'email'|'sms'|'whatsapp') => {
    const newState = [...notifState];
    newState[index][type] = !newState[index][type];
    setNotifState(newState);
  };

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6 flex flex-col lg:flex-row gap-6">
      
      {/* Settings Sidebar */}
      <div className="w-full lg:w-64 shrink-0 space-y-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
                activeTab === tab.id
                  ? "bg-brand/10 text-brand shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
              {activeTab === tab.id && (
                <motion.div layoutId="active-tab-indicator" className="absolute left-0 w-1 h-6 bg-brand rounded-r-full" />
              )}
            </button>
          );
        })}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0">
        <AnimatePresence mode="wait">
          
          {/* COMPANY INFO */}
          {activeTab === "company" && (
            <motion.div key="company" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
              <DashCard>
                <div className="mb-6 flex justify-between items-center border-b border-border pb-4">
                  <div>
                    <h3 className="text-lg font-semibold">Company Profile</h3>
                    <p className="text-sm text-muted-foreground">Manage your registered company details.</p>
                  </div>
                  <Button className="gap-2 bg-brand hover:bg-brand-dark text-white"><Save className="h-4 w-4" /> Save Changes</Button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-muted-foreground">Legal Company Name</label>
                    <Input defaultValue="Rosava Heavy Machinery Pvt Ltd" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-muted-foreground">GSTIN</label>
                    <Input defaultValue="08AABCR1234F1ZP" className="font-mono" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-muted-foreground">PAN Number</label>
                    <Input defaultValue="AABCR1234F" className="font-mono" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-muted-foreground">IEC Code (Export)</label>
                    <Input defaultValue="0812345678" className="font-mono" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-muted-foreground">Registered Email</label>
                    <Input defaultValue="admin@rosavagroup.com" type="email" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-muted-foreground">Support Phone</label>
                    <Input defaultValue="+91 294 244 1234" />
                  </div>
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-semibold text-muted-foreground">Registered Office Address</label>
                    <Input defaultValue="F-140, Sukher Industrial Area, Udaipur, Rajasthan - 313004" />
                  </div>
                </div>
              </DashCard>
            </motion.div>
          )}

          {/* MANUFACTURING UNITS */}
          {activeTab === "units" && (
            <motion.div key="units" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
              <DashCard className="p-0 overflow-hidden">
                <div className="p-6 border-b border-border flex justify-between items-center bg-muted/5">
                  <div>
                    <h3 className="text-lg font-semibold">Manufacturing Units</h3>
                    <p className="text-sm text-muted-foreground">Manage your physical plant locations.</p>
                  </div>
                  <Button className="gap-2 bg-brand hover:bg-brand-dark text-white"><Plus className="h-4 w-4" /> Add Unit</Button>
                </div>
                
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border bg-muted/20">
                      <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Unit Details</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Location</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Area</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {manufacturingUnits.map((u) => (
                      <tr key={u.id} className="border-b border-border/50 hover:bg-muted/10 transition-colors">
                        <td className="px-6 py-4">
                          <p className="font-semibold text-sm">{u.name}</p>
                          <p className="text-[10px] text-muted-foreground">{u.id}</p>
                        </td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">{u.location}</td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">{u.area}</td>
                        <td className="px-6 py-4">
                          <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium", u.status === "Active" ? "bg-success-muted text-success" : "bg-warning-muted text-warning")}>
                            {u.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </DashCard>
            </motion.div>
          )}

          {/* NOTIFICATIONS */}
          {activeTab === "notifications" && (
            <motion.div key="notifications" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
              <DashCard>
                <div className="mb-6 border-b border-border pb-4">
                  <h3 className="text-lg font-semibold">Alerts & Notifications Matrix</h3>
                  <p className="text-sm text-muted-foreground">Configure how and when the system alerts your teams.</p>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border/50">
                        <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">System Event</th>
                        <th className="px-4 py-3 text-center text-sm font-medium text-muted-foreground"><div className="flex items-center justify-center gap-2"><Mail className="h-4 w-4" /> Email</div></th>
                        <th className="px-4 py-3 text-center text-sm font-medium text-muted-foreground"><div className="flex items-center justify-center gap-2"><Smartphone className="h-4 w-4" /> SMS</div></th>
                        <th className="px-4 py-3 text-center text-sm font-medium text-muted-foreground"><div className="flex items-center justify-center gap-2"><MessageCircle className="h-4 w-4" /> WhatsApp</div></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/30">
                      {notifState.map((n, i) => (
                        <tr key={n.event} className="hover:bg-muted/5 transition-colors">
                          <td className="px-4 py-4 text-sm font-medium">{n.event}</td>
                          <td className="px-4 py-4 text-center"><Toggle checked={n.email} onChange={() => toggleNotif(i, 'email')} /></td>
                          <td className="px-4 py-4 text-center"><Toggle checked={n.sms} onChange={() => toggleNotif(i, 'sms')} /></td>
                          <td className="px-4 py-4 text-center"><Toggle checked={n.whatsapp} onChange={() => toggleNotif(i, 'whatsapp')} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </DashCard>
            </motion.div>
          )}

          {/* INTEGRATIONS */}
          {activeTab === "integrations" && (
            <motion.div key="integrations" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
              <DashCard>
                <div className="mb-6 border-b border-border pb-4 flex justify-between items-center">
                  <div>
                    <h3 className="text-lg font-semibold">Third-Party Integrations</h3>
                    <p className="text-sm text-muted-foreground">Connect Rosava ERP with external portals and banks.</p>
                  </div>
                  <Button variant="outline" className="gap-2"><RefreshCw className="h-4 w-4" /> Sync All</Button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {integrations.map((integration) => {
                    const Icon = integration.icon;
                    return (
                      <div key={integration.name} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border border-border/50 bg-muted/5 hover:bg-muted/10 transition-colors gap-4">
                        <div className="flex items-center gap-4">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-card border border-border shadow-sm">
                            <Icon className="h-5 w-5" style={{ color: integration.color }} />
                          </div>
                          <div>
                            <p className="font-semibold text-sm">{integration.name}</p>
                            <p className="text-xs text-muted-foreground">{integration.desc}</p>
                          </div>
                        </div>
                        <div className="flex flex-col sm:items-end gap-2 shrink-0">
                          <span className={cn(
                            "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-medium border w-fit",
                            integration.status === "Connected" ? "bg-success/10 text-success border-success/20" :
                            integration.status === "Pending Setup" ? "bg-warning/10 text-warning border-warning/20" :
                            "bg-danger/10 text-danger border-danger/20"
                          )}>
                            {integration.status === "Connected" && <CheckCircle2 className="h-3 w-3" />}
                            {integration.status === "Pending Setup" && <AlertCircle className="h-3 w-3" />}
                            {integration.status}
                          </span>
                          <Button variant={integration.status === "Connected" ? "outline" : "default"} size="sm" className="h-7 text-xs w-full sm:w-auto">
                            {integration.status === "Connected" ? "Configure" : "Connect"}
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </DashCard>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </motion.div>
  );
}
