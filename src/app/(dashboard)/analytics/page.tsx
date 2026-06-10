"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockCustomerAnalytics, mockRevenueAnalytics } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";
import { cn } from "@/lib/utils";
import {
  ArrowUp,
  BarChart3,
  DollarSign,
  Repeat,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart as RechartsPieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const SEGMENT_COLORS: Record<string, string> = {
  new: "#3b82f6",
  returning: "#64748b",
  frequent: "#10b981",
  vip: "#6366f1",
  at_risk: "#f59e0b",
  churned: "#ef4444",
};

const CHANNEL_COLORS: Record<string, string> = {
  qr_scan: "#6366f1",
  manual: "#10b981",
  import: "#f59e0b",
  walk_in: "#3b82f6",
};

function CustomTooltip({ active, payload, label, format = "number" as const }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-surface-700 bg-surface-900 p-3 shadow-xl">
      <p className="text-xs text-surface-400">{label}</p>
      <p className="text-sm font-bold text-white">
        {format === "currency" ? formatCurrency(payload[0].value) : payload[0].value.toLocaleString()}
      </p>
    </div>
  );
}

export default function AnalyticsPage() {
  const segmentData = Object.entries(mockCustomerAnalytics.segmentDistribution).map(
    ([name, value]) => ({
      name: name.replace("_", " "),
      value,
      color: SEGMENT_COLORS[name],
    }),
  );

  const channelData = Object.entries(mockCustomerAnalytics.acquisitionChannels).map(
    ([name, value]) => ({
      name: name.replace("_", " "),
      value,
      color: CHANNEL_COLORS[name],
    }),
  );

  const totalSegments = segmentData.reduce((s, d) => s + d.value, 0);

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Analytics</h1>
          <p className="mt-1 text-sm text-surface-400">
            Deep insights into retention, lifetime value, and customer segments.
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="text-xs font-medium text-surface-400">Retention Rate</p>
                <p className="text-2xl font-bold text-white">{mockCustomerAnalytics.retentionRate}%</p>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-success/10 text-success">
                <Repeat className="h-4 w-4" />
              </div>
            </div>
            <div className="mt-2 flex items-center gap-1 text-xs">
              <ArrowUp className="h-3 w-3 text-success" />
              <span className="text-success">+3.1%</span>
              <span className="text-surface-500">vs last month</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="text-xs font-medium text-surface-400">Avg. LTV</p>
                <p className="text-2xl font-bold text-white">
                  {formatCurrency(mockCustomerAnalytics.averageLifetimeValue)}
                </p>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-500/10 text-brand-400">
                <DollarSign className="h-4 w-4" />
              </div>
            </div>
            <div className="mt-2 flex items-center gap-1 text-xs">
              <ArrowUp className="h-3 w-3 text-success" />
              <span className="text-success">+12.5%</span>
              <span className="text-surface-500">vs last quarter</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="text-xs font-medium text-surface-400">Avg. Visits/Customer</p>
                <p className="text-2xl font-bold text-white">
                  {mockCustomerAnalytics.averageVisitsPerCustomer.toFixed(1)}
                </p>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-info/10 text-info">
                <TrendingUp className="h-4 w-4" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="text-xs font-medium text-surface-400">Active Customers</p>
                <p className="text-2xl font-bold text-white">
                  {mockCustomerAnalytics.activeCustomers}
                </p>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-warning/10 text-warning">
                <Users className="h-4 w-4" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Revenue Trend */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-surface-300">Revenue Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockRevenueAnalytics.revenueByDay}>
                  <defs>
                    <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis
                    dataKey="label"
                    tick={{ fontSize: 11, fill: "#64748b" }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: "#64748b" }}
                    tickLine={false}
                    axisLine={false}
                    width={60}
                    tickFormatter={(v) => `$${v}`}
                  />
                  <Tooltip content={<CustomTooltip format="currency" />} />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#6366f1"
                    strokeWidth={2}
                    fill="url(#revenueGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Revenue by Hour */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-surface-300">Revenue by Hour</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={mockRevenueAnalytics.revenueByHour}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis
                    dataKey="date"
                    tick={{ fontSize: 11, fill: "#64748b" }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: "#64748b" }}
                    tickLine={false}
                    axisLine={false}
                    width={60}
                    tickFormatter={(v) => `$${v}`}
                  />
                  <Tooltip content={<CustomTooltip format="currency" />} />
                  <Bar dataKey="value" fill="#10b981" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Customer Segments */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-surface-300">Customer Segments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsPieChart>
                    <Pie
                      data={segmentData}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={90}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {segmentData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </RechartsPieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2">
                {segmentData.map((segment) => (
                  <div key={segment.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: segment.color }}
                      />
                      <span className="text-xs text-surface-300 capitalize">{segment.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-white">{segment.value}</span>
                      <span className="text-[10px] text-surface-500">
                        ({((segment.value / totalSegments) * 100).toFixed(0)}%)
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Acquisition Channels */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-surface-300">Acquisition Channels</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsPieChart>
                    <Pie
                      data={channelData}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={90}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {channelData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </RechartsPieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2">
                {channelData.map((channel) => (
                  <div key={channel.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: channel.color }}
                      />
                      <span className="text-xs text-surface-300 capitalize">{channel.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-white">{channel.value}</span>
                      <span className="text-[10px] text-surface-500">
                        ({((channel.value / mockCustomerAnalytics.totalCustomers) * 100).toFixed(0)}%)
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Revenue by Location */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium text-surface-300">Revenue by Location</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockRevenueAnalytics.revenueByLocation.map((loc) => (
              <div key={loc.locationId} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-surface-200">{loc.locationName}</span>
                  <span className="font-medium text-white">{formatCurrency(loc.revenue)}</span>
                </div>
                <div className="h-2 rounded-full bg-surface-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-400 transition-all"
                    style={{
                      width: `${(loc.revenue / mockRevenueAnalytics.totalRevenue) * 100}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
