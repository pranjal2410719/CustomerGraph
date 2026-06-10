"use client";

import { cn } from "@/lib/utils";
import {
  BarChart3,
  CreditCard,
  Home,
  LayoutDashboard,
  MessageSquareText,
  QrCode,
  Settings,
  ShoppingBag,
  Star,
  Users,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";

const navigation = [
  { name: "Home", href: "/", icon: Home },
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Customers", href: "/customers", icon: Users },
  { name: "Transactions", href: "/transactions", icon: CreditCard },
  { name: "QR Center", href: "/qr-center", icon: QrCode },
  { name: "Loyalty", href: "/loyalty", icon: Star },
  { name: "Reviews", href: "/reviews", icon: MessageSquareText },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-full flex-col border-r border-surface-800 bg-surface-950">
      {/* Logo */}
      <div className="flex h-16 shrink-0 items-center gap-3 border-b border-surface-800 px-6">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-400 to-brand-600">
          <ShoppingBag className="h-4 w-4 text-white" />
        </div>
        <div className="flex flex-col">
          <span className="text-base font-bold text-white">CustomerGraph</span>
          <span className="text-[10px] font-medium text-surface-400">Merchant Dashboard</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <div className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-widest text-surface-500">
          Main Menu
        </div>
        <ul className="space-y-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href ||
              (item.href !== "/" && pathname?.startsWith(item.href));

            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                    isActive
                      ? "bg-brand-500/10 text-brand-400 shadow-sm"
                      : "text-surface-400 hover:bg-surface-800/50 hover:text-surface-200",
                  )}
                >
                  <item.icon className={cn(
                    "h-4 w-4 flex-shrink-0",
                    isActive && "text-brand-400",
                  )} />
                  {item.name}
                  {isActive && (
                    <span className="ml-auto h-1.5 w-1.5 rounded-full bg-brand-400" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom section */}
      <div className="border-t border-surface-800 p-4">
        <div className="flex items-center gap-3 rounded-lg bg-surface-900/50 px-3 py-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-brand-300 to-brand-500 text-xs font-bold text-white">
            SC
          </div>
          <div className="flex flex-1 flex-col">
            <span className="text-sm font-medium text-surface-200">Sarah Chen</span>
            <span className="text-[11px] text-surface-500">Growth Plan</span>
          </div>
          <div className="h-2 w-2 rounded-full bg-success" />
        </div>
      </div>
    </aside>
  );
}
