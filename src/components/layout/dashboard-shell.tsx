"use client";

import { cn } from "@/lib/utils";
import * as React from "react";
import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";

interface DashboardShellProps {
  children: React.ReactNode;
}

export function DashboardShell({ children }: DashboardShellProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  return (
    <div className="relative min-h-screen bg-surface-950">
      {/* Sidebar - desktop: fixed, mobile: overlay */}
      <div className={cn(
        "fixed inset-0 z-50 bg-black/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden",
        isMobileMenuOpen ? "opacity-100" : "pointer-events-none opacity-0",
      )}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 -translate-x-full transition-transform duration-300 lg:translate-x-0",
        isMobileMenuOpen && "translate-x-0",
      )}>
        <Sidebar />
      </aside>

      {/* Main content area */}
      <div className="lg:pl-64">
        <Topbar
          onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          isMobileMenuOpen={isMobileMenuOpen}
        />
        <main className="min-h-[calc(100vh-4rem)] p-4 lg:p-8">
          <div className="animate-fade-in">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
