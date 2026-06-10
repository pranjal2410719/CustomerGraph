"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockTransactions } from "@/lib/mock-data";
import { formatCurrency, formatRelativeTime } from "@/lib/utils";
import { cn } from "@/lib/utils";
import {
  ArrowUpDown,
  CreditCard,
  Download,
  Filter,
  Plus,
  Search,
} from "lucide-react";
import * as React from "react";

const statusColors = {
  completed: "bg-success/10 text-success border-success/20",
  pending: "bg-warning/10 text-warning border-warning/20",
  refunded: "bg-error/10 text-error border-error/20",
  cancelled: "bg-surface-600/20 text-surface-400 border-surface-600/20",
} as const;

const paymentIcons = {
  cash: "💵",
  card: "💳",
  digital_wallet: "📱",
  other: "🛍️",
} as const;

export default function TransactionsPage() {
  const [searchQuery, setSearchQuery] = React.useState("");

  const filteredTransactions = mockTransactions.filter(
    (t) =>
      t.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.items.some((i) => i.name.toLowerCase().includes(searchQuery.toLowerCase())),
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Transactions</h1>
          <p className="mt-1 text-sm text-surface-400">
            {mockTransactions.length} transactions ·{" "}
            {formatCurrency(mockTransactions.reduce((s, t) => s + t.total, 0))} total volume
          </p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600 transition-colors">
          <Plus className="h-4 w-4" />
          New Transaction
        </button>
      </div>

      {/* Search & Filters */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-500" />
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-surface-700 bg-surface-900 py-2.5 pl-10 pr-4 text-sm text-surface-100 placeholder-surface-500 outline-none transition-all focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/20"
          />
        </div>
        <button className="inline-flex items-center gap-2 rounded-lg border border-surface-700 px-3 py-2.5 text-sm text-surface-400 hover:bg-surface-800 transition-colors">
          <Filter className="h-4 w-4" />
          Filters
        </button>
        <button className="inline-flex items-center gap-2 rounded-lg border border-surface-700 px-3 py-2.5 text-sm text-surface-400 hover:bg-surface-800 transition-colors">
          <Download className="h-4 w-4" />
          Export
        </button>
      </div>

      {/* Transaction List */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium text-surface-300">Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-surface-800">
            {filteredTransactions.map((txn, index) => (
              <div
                key={txn.id}
                className={cn(
                  "flex items-center gap-4 px-6 py-4 transition-colors hover:bg-surface-800/40",
                  "animate-fade-in",
                )}
                style={{ animationDelay: `${index * 20}ms` }}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-800">
                  <CreditCard className="h-4 w-4 text-surface-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-white">{txn.id}</span>
                    <Badge
                      variant="outline"
                      size="sm"
                      className={cn("capitalize", statusColors[txn.status])}
                    >
                      {txn.status}
                    </Badge>
                    <span className="text-xs text-surface-500">
                      {txn.items.length} item{txn.items.length !== 1 ? "s" : ""}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-surface-500">
                    {txn.items.map((i) => i.name).join(", ")}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-white">{formatCurrency(txn.total)}</p>
                  <div className="mt-0.5 flex items-center gap-2 justify-end">
                    <span className="text-xs text-surface-500">{formatRelativeTime(txn.createdAt)}</span>
                    <Badge variant="outline" size="sm" className="text-[10px]">
                      {paymentIcons[txn.paymentMethod]} {txn.paymentMethod}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
