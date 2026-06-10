"use client";

import { cn } from "@/lib/utils";
import { Bell, Search, ChevronDown, Menu, X } from "lucide-react";
import * as React from "react";

interface TopbarProps {
  onMenuToggle: () => void;
  isMobileMenuOpen: boolean;
}

export function Topbar({ onMenuToggle, isMobileMenuOpen }: TopbarProps) {
  const [searchFocused, setSearchFocused] = React.useState(false);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-surface-800 bg-surface-950/80 px-4 backdrop-blur-xl lg:px-8">
      {/* Mobile menu toggle */}
      <button
        onClick={onMenuToggle}
        className="flex items-center justify-center rounded-lg p-2 text-surface-400 hover:bg-surface-800 hover:text-surface-200 lg:hidden"
      >
        {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* Search */}
      <div className={cn(
        "relative flex-1 max-w-md transition-all duration-200",
        searchFocused && "lg:max-w-lg",
      )}>
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-500" />
        <input
          type="text"
          placeholder="Search customers, transactions..."
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
          className="w-full rounded-lg border border-surface-700 bg-surface-900 py-2 pl-10 pr-4 text-sm text-surface-100 placeholder-surface-500 outline-none transition-all duration-200 focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/20"
        />
        <div className="absolute right-3 top-1/2 hidden -translate-y-1/2 items-center gap-0.5 rounded bg-surface-800 px-1.5 py-0.5 text-[10px] font-medium text-surface-500 lg:flex">
          ⌘K
        </div>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2">
        {/* Notifications */}
        <button className="relative flex items-center justify-center rounded-lg p-2 text-surface-400 hover:bg-surface-800 hover:text-surface-200 transition-colors">
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-error ring-2 ring-surface-950" />
        </button>

        {/* Location selector */}
        <button className="hidden items-center gap-2 rounded-lg border border-surface-700 px-3 py-1.5 text-sm text-surface-300 hover:bg-surface-800 transition-colors md:flex">
          <span className="h-2 w-2 rounded-full bg-success" />
          <span>Downtown</span>
          <ChevronDown className="h-3.5 w-3.5 text-surface-500" />
        </button>

        {/* Avatar */}
        <button className="flex items-center gap-2 rounded-lg p-1.5 hover:bg-surface-800 transition-colors">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-brand-300 to-brand-500 text-xs font-bold text-white">
            SC
          </div>
        </button>
      </div>
    </header>
  );
}
