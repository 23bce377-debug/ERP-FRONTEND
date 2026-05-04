"use client";

import { motion } from "framer-motion";
import { Sidebar, SidebarProvider, useSidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { TooltipProvider } from "@/components/ui/tooltip";

import { cn } from "@/lib/utils";
import { CommandMenu } from "./CommandMenu";

function LayoutContent({ children }: { children: React.ReactNode }) {
  const { collapsed } = useSidebar();

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <Topbar />
      <CommandMenu />

      <motion.main
        initial={false}
        className={cn(
          "pt-16 pb-16 md:pb-0 transition-all duration-300 ease-in-out",
          collapsed ? "md:pl-[64px]" : "md:pl-[240px]"
        )}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          className="p-6"
        >
          {children}
        </motion.div>
      </motion.main>
    </div>
  );
}

export function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <TooltipProvider delayDuration={0}>
      <SidebarProvider>
        <LayoutContent>{children}</LayoutContent>
      </SidebarProvider>
    </TooltipProvider>
  );
}
