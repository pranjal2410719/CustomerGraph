"use client";

import { mockDashboardMetrics } from "@/lib/mock-data";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

interface ChartCardProps {
  title: string;
  data: { date: string; value: number; label?: string }[];
  type: "area" | "bar";
  color?: string;
  format?: "currency" | "number" | "percentage";
  height?: number;
}

function formatChartValue(value: number, format: "currency" | "number" | "percentage"): string {
  switch (format) {
    case "currency":
      return `$${value.toLocaleString()}`;
    case "percentage":
      return `${value.toFixed(1)}%`;
    case "number":
      return value.toLocaleString();
  }
}

function ChartTooltip({ active, payload, label, format }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-surface-700 bg-surface-900 p-3 shadow-xl">
      <p className="text-xs text-surface-400">{label}</p>
      <p className="text-sm font-bold text-white">
        {formatChartValue(payload[0].value, format)}
      </p>
    </div>
  );
}

function ChartCard({
  title,
  data,
  type = "area",
  color = "#6366f1",
  format = "number",
  height = 280,
}: ChartCardProps) {
  return (
    <Card className="card-hover">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-surface-300">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div style={{ height }}>
          <ResponsiveContainer width="100%" height="100%">
            {type === "area" ? (
              <AreaChart data={data}>
                <defs>
                  <linearGradient id={`gradient-${title.replace(/\s+/g, "-")}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={color} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={color} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis
                  dataKey="label"
                  tick={{ fontSize: 11, fill: "#64748b" }}
                  tickLine={false}
                  axisLine={false}
                  interval="preserveStartEnd"
                />
                <YAxis
                  tick={{ fontSize: 11, fill: "#64748b" }}
                  tickLine={false}
                  axisLine={false}
                  width={60}
                  tickFormatter={(v) => formatChartValue(v, format)}
                />
                <Tooltip content={<ChartTooltip format={format} />} />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke={color}
                  strokeWidth={2}
                  fill={`url(#gradient-${title.replace(/\s+/g, "-")})`}
                />
              </AreaChart>
            ) : (
              <BarChart data={data}>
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
                  tickFormatter={(v) => formatChartValue(v, format)}
                />
                <Tooltip content={<ChartTooltip format={format} />} />
                <Bar dataKey="value" fill={color} radius={[3, 3, 0, 0]} />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

export function ChartsGrid() {
  const metrics = mockDashboardMetrics;

  const charts = [
    {
      title: "Revenue Trend",
      data: metrics.revenue.trend,
      type: "area" as const,
      color: "#6366f1",
      format: "currency" as const,
    },
    {
      title: "Retention Rate",
      data: metrics.retention.trend,
      type: "area" as const,
      color: "#10b981",
      format: "percentage" as const,
    },
    {
      title: "QR Activity Scans",
      data: metrics.qrScans.trend,
      type: "bar" as const,
      color: "#f59e0b",
      format: "number" as const,
    },
    {
      title: "Loyalty Growth",
      data: metrics.reviews.trend.map((p, i) => ({
        ...p,
        value: metrics.customers.trend[i]?.value || p.value * 3,
      })),
      type: "area" as const,
      color: "#a855f7",
      format: "number" as const,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {charts.map((chart) => (
        <ChartCard key={chart.title} {...chart} />
      ))}
    </div>
  );
}
