"use client";

import { CustomerDetailDrawer } from "@/components/customers/customer-detail-drawer";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockCustomers } from "@/lib/mock-data";
import { type Customer } from "@/lib/types";
import { formatCurrency, formatRelativeTime } from "@/lib/utils";
import { cn } from "@/lib/utils";
import {
  ArrowUpDown,
  Download,
  Filter,
  Mail,
  MapPin,
  MoreHorizontal,
  Phone,
  Search,
  UserPlus,
} from "lucide-react";
import * as React from "react";

const tierColors = {
  bronze: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  silver: "bg-surface-300/10 text-surface-300 border-surface-300/20",
  gold: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  platinum: "bg-brand-500/10 text-brand-400 border-brand-500/20",
} as const;

const segmentColors = {
  new: "bg-info/10 text-info",
  returning: "bg-surface-600/20 text-surface-300",
  frequent: "bg-success/10 text-success",
  vip: "bg-brand-500/10 text-brand-400",
  at_risk: "bg-warning/10 text-warning",
  churned: "bg-error/10 text-error",
} as const;

export default function CustomersPage() {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedCustomer, setSelectedCustomer] = React.useState<Customer | null>(null);

  const filteredCustomers = mockCustomers.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.phone?.includes(searchQuery),
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Customers</h1>
          <p className="mt-1 text-sm text-surface-400">
            {mockCustomers.length} total customers ·{" "}
            {mockCustomers.filter((c) => c.segment === "vip" || c.segment === "frequent").length} active
          </p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600 transition-colors">
          <UserPlus className="h-4 w-4" />
          Add Customer
        </button>
      </div>

      {/* Search & Filters */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-500" />
          <input
            type="text"
            placeholder="Search by name, email, or phone..."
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

      {/* Customer Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-surface-800">
                  <th className="px-6 py-3 text-left text-xs font-medium text-surface-500 uppercase tracking-wider">
                    <div className="flex items-center gap-1 cursor-pointer hover:text-surface-300">
                      Customer <ArrowUpDown className="h-3 w-3" />
                    </div>
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-surface-500 uppercase tracking-wider">Contact</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-surface-500 uppercase tracking-wider">Visits</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-surface-500 uppercase tracking-wider">Total Spent</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-surface-500 uppercase tracking-wider">Points</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-surface-500 uppercase tracking-wider">Tier</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-surface-500 uppercase tracking-wider">Segment</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-surface-500 uppercase tracking-wider">Last Visit</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-surface-500 uppercase tracking-wider"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-800">
                {filteredCustomers.map((customer, index) => (
                  <tr
                    key={customer.id}
                    className={cn(
                      "group transition-colors hover:bg-surface-800/40",
                      "animate-fade-in",
                    )}
                    style={{ animationDelay: `${index * 30}ms` }}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-300 to-brand-500 text-xs font-bold text-white">
                          {customer.name.split(" ").map(n => n[0]).join("")}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white">{customer.name}</p>
                          {customer.preferredLocation && (
                            <p className="flex items-center gap-1 text-xs text-surface-500">
                              <MapPin className="h-3 w-3" />
                              {customer.preferredLocation}
                            </p>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        {customer.email && (
                          <p className="flex items-center gap-1.5 text-xs text-surface-400">
                            <Mail className="h-3 w-3" />
                            {customer.email}
                          </p>
                        )}
                        {customer.phone && (
                          <p className="flex items-center gap-1.5 text-xs text-surface-500">
                            <Phone className="h-3 w-3" />
                            {customer.phone}
                          </p>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-medium text-white">{customer.totalVisits}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-medium text-white">
                        {formatCurrency(customer.totalSpent)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-medium text-brand-400">
                        {customer.loyaltyPoints.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <Badge
                        variant="outline"
                        size="sm"
                        className={cn("capitalize", tierColors[customer.loyaltyTier])}
                      >
                        {customer.loyaltyTier}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <Badge
                        variant="outline"
                        size="sm"
                        className={cn("capitalize", segmentColors[customer.segment])}
                      >
                        {customer.segment.replace("_", " ")}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-surface-400">
                        {customer.lastVisit ? formatRelativeTime(customer.lastVisit) : "Never"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => setSelectedCustomer(customer)}
                        className="flex items-center justify-center rounded-lg p-1.5 text-surface-500 opacity-0 transition-all hover:bg-surface-700 hover:text-surface-300 group-hover:opacity-100"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Customer Detail Drawer */}
      {selectedCustomer && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
            onClick={() => setSelectedCustomer(null)}
          />
          <CustomerDetailDrawer
            customer={selectedCustomer}
            onClose={() => setSelectedCustomer(null)}
          />
        </>
      )}
    </div>
  );
}
