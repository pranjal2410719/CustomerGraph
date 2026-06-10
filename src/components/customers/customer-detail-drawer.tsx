"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockTransactions } from "@/lib/mock-data";
import { type Customer } from "@/lib/types";
import { cn, formatCurrency, formatDate, formatRelativeTime } from "@/lib/utils";
import {
  ArrowLeft,
  Calendar,
  ChevronRight,
  CreditCard,
  Gift,
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
  Star,
  TrendingUp,
} from "lucide-react";
import * as React from "react";

interface CustomerDetailDrawerProps {
  customer: Customer;
  onClose: () => void;
}

const tierColors = {
  bronze: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  silver: "bg-surface-300/10 text-surface-300 border-surface-300/20",
  gold: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  platinum: "bg-brand-500/10 text-brand-400 border-brand-500/20",
} as const;

export function CustomerDetailDrawer({ customer, onClose }: CustomerDetailDrawerProps) {
  const customerTransactions = mockTransactions
    .filter((t) => t.customerId === customer.id)
    .slice(0, 10);

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full max-w-lg border-l border-surface-800 bg-surface-950 shadow-2xl lg:max-w-xl">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-surface-800 px-6 py-4">
        <button
          onClick={onClose}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-surface-400 hover:bg-surface-800 hover:text-surface-200 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div className="flex-1" />
      </div>

      <div className="overflow-y-auto h-[calc(100vh-4rem)]">
        <div className="space-y-6 p-6">
          {/* Customer Profile Header */}
          <div className="flex items-start gap-4">
            <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-300 to-brand-500 text-lg font-bold text-white">
              {customer.name.split(" ").map(n => n[0]).join("")}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-white">{customer.name}</h2>
                <Badge variant="outline" size="sm" className={cn("capitalize", tierColors[customer.loyaltyTier])}>
                  {customer.loyaltyTier}
                </Badge>
              </div>
              <div className="mt-1 space-y-1">
                {customer.email && (
                  <p className="flex items-center gap-1.5 text-sm text-surface-400">
                    <Mail className="h-3.5 w-3.5" /> {customer.email}
                  </p>
                )}
                {customer.phone && (
                  <p className="flex items-center gap-1.5 text-sm text-surface-400">
                    <Phone className="h-3.5 w-3.5" /> {customer.phone}
                  </p>
                )}
                {customer.preferredLocation && (
                  <p className="flex items-center gap-1.5 text-sm text-surface-400">
                    <MapPin className="h-3.5 w-3.5" /> {customer.preferredLocation}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* KPI Row */}
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-lg border border-surface-700/50 bg-surface-900/40 p-3 text-center">
              <p className="text-xs text-surface-400">Visits</p>
              <p className="mt-1 text-xl font-bold text-white">{customer.totalVisits}</p>
            </div>
            <div className="rounded-lg border border-surface-700/50 bg-surface-900/40 p-3 text-center">
              <p className="text-xs text-surface-400">Spent</p>
              <p className="mt-1 text-xl font-bold text-white">{formatCurrency(customer.totalSpent)}</p>
            </div>
            <div className="rounded-lg border border-surface-700/50 bg-surface-900/40 p-3 text-center">
              <p className="text-xs text-surface-400">Points</p>
              <p className="mt-1 text-xl font-bold text-brand-400">{customer.loyaltyPoints.toLocaleString()}</p>
            </div>
          </div>

          {/* Tags */}
          {customer.tags && customer.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {customer.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-surface-800 px-2.5 py-1 text-xs text-surface-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Customer Timeline */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-sm font-medium text-surface-300">
                <Calendar className="h-4 w-4 text-brand-400" />
                Timeline
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-0">
              <div className="relative space-y-0">
                <div className="absolute left-4 top-2 h-[calc(100%-16px)] w-px bg-surface-800" />
                {[
                  { icon: Star, label: "Customer joined", date: customer.firstVisit, color: "bg-brand-500/10 text-brand-400" },
                  ...customerTransactions.slice(0, 5).map((t) => ({
                    icon: CreditCard,
                    label: `Purchase: ${formatCurrency(t.total)}`,
                    date: t.createdAt,
                    color: "bg-surface-700/50 text-surface-300",
                  })),
                  { icon: Gift, label: "Reward redeemed: Free Coffee", date: customerTransactions[0]?.createdAt || customer.lastVisit, color: "bg-success/10 text-success" },
                  { icon: MessageSquareText, label: "Left a review", date: customerTransactions[1]?.createdAt || customer.lastVisit, color: "bg-purple-500/10 text-purple-400" },
                ].filter((item) => item.date).map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i} className="relative flex items-start gap-4 pb-6 pl-10">
                      <div className={cn(
                        "absolute left-2.5 flex h-3 w-3 items-center justify-center rounded-full ring-4 ring-surface-950",
                        item.color.split(" ")[0].replace("bg-", "bg-").includes("brand") ? "bg-brand-500" : "bg-surface-700",
                      )}>
                        <div className="h-1.5 w-1.5 rounded-full bg-surface-950" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm text-surface-200">{item.label}</p>
                        <p className="text-xs text-surface-500">
                          {formatRelativeTime(typeof item.date === "string" ? item.date : new Date(item.date).toISOString())}
                        </p>
                      </div>
                      <Icon className={cn("h-4 w-4 flex-shrink-0", item.color.split(" ")[1] || "text-surface-400")} />
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Recent Transactions */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center justify-between text-sm font-medium text-surface-300">
                <span className="flex items-center gap-2">
                  <CreditCard className="h-4 w-4 text-brand-400" />
                  Recent Transactions
                </span>
                <ChevronRight className="h-4 w-4 text-surface-500" />
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {customerTransactions.slice(0, 5).map((txn) => (
                <div
                  key={txn.id}
                  className="flex items-center justify-between rounded-lg bg-surface-900/40 px-3 py-2"
                >
                  <div>
                    <p className="text-sm text-surface-200">{txn.id}</p>
                    <p className="text-xs text-surface-500">{formatRelativeTime(txn.createdAt)}</p>
                  </div>
                  <span className="text-sm font-medium text-white">{formatCurrency(txn.total)}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* LTV Card */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-sm font-medium text-surface-300">
                <TrendingUp className="h-4 w-4 text-success" />
                Lifetime Value
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-white">{formatCurrency(customer.totalSpent)}</p>
                  <p className="text-xs text-surface-400">Total lifetime spend</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-brand-400">{formatCurrency(customer.averageOrderValue)}</p>
                  <p className="text-xs text-surface-400">Avg. per visit</p>
                </div>
              </div>
              <div className="mt-3 h-2 rounded-full bg-surface-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-400"
                  style={{ width: `${Math.min((customer.totalVisits / 100) * 100, 100)}%` }}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
