"use client";

import { cn } from "@/lib/utils";
import { type DashboardMetrics } from "@/lib/types";
import { ArrowDown, ArrowUp, Activity, Users, QrCode, DollarSign, Star } from "lucide-react";
import * as React from "react";

interface KPICardProps {
  title: string;
  value: string;
  subtitle?: string;
  change: number;
  icon: React.ReactNode;
  trend: "up" | "down";
  color: "brand" | "success" | "warning" | "info" | "purple";
}

const colorMap = {
  brand: {
    bg: "bg-brand-500/10",
    text: "text-brand-400",
    ring: "ring-brand-500/20",
  },
  success: {
    bg: "bg-success/10",
    text: "text-success",
    ring: "ring-success/20",
  },
  warning: {
    bg: "bg-warning/10",
    text: "text-warning",
    ring: "ring-warning/20",
  },
  info: {
    bg: "bg-info/10",
    text: "text-info",
    ring: "ring-info/20",
  },
  purple: {
    bg: "bg-purple-500/10",
    text: "text-purple-400",
    ring: "ring-purple-500/20",
  },
};

function KPICard({ title, value, subtitle, change, icon, trend, color }: KPICardProps) {
  const colors = colorMap[color];

  return (
    <div className="group relative overflow-hidden rounded-xl border border-surface-700/50 bg-surface-900/60 p-6 transition-all duration-300 hover:border-brand-500/30 hover:shadow-lg hover:shadow-brand-500/5">
      {/* Background gradient */}
      <div className={cn(
        "absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-20",
        colors.bg,
      )} />

      <div className="relative">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <p className="text-sm font-medium text-surface-400">{title}</p>
            <p className="text-2xl font-bold tracking-tight text-white">{value}</p>
            {subtitle && (
              <p className="text-xs text-surface-500">{subtitle}</p>
            )}
          </div>
          <div className={cn(
            "flex h-10 w-10 items-center justify-center rounded-lg",
            colors.bg, colors.text,
          )}>
            {icon}
          </div>
        </div>
        <div className="mt-3 flex items-center gap-1.5">
          <span className={cn(
            "inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-xs font-medium",
            trend === "up"
              ? "bg-success/10 text-success"
              : "bg-error/10 text-error",
          )}>
            {trend === "up"
              ? <ArrowUp className="h-3 w-3" />
              : <ArrowDown className="h-3 w-3" />
            }
            {Math.abs(change)}%
          </span>
          <span className="text-xs text-surface-500">vs last month</span>
        </div>
      </div>
    </div>
  );
}

interface KPIGridProps {
  metrics: DashboardMetrics;
}

export function KPIGrid({ metrics }: KPIGridProps) {
  const cards = [
    {
      title: "Total Revenue",
      value: `$${(metrics.revenue.current / 1000).toFixed(1)}K`,
      subtitle: `${metrics.revenue.trend.length} days of data`,
      change: metrics.revenue.change,
      icon: <DollarSign className="h-5 w-5" />,
      trend: metrics.revenue.change >= 0 ? "up" as const : "down" as const,
      color: "brand" as const,
    },
    {
      title: "Total Customers",
      value: metrics.customers.total.toLocaleString(),
      subtitle: `${metrics.customers.new} new this month`,
      change: metrics.customers.change,
      icon: <Users className="h-5 w-5" />,
      trend: metrics.customers.change >= 0 ? "up" as const : "down" as const,
      color: "success" as const,
    },
    {
      title: "Retention Rate",
      value: `${metrics.retention.rate}%`,
      subtitle: `${metrics.retention.change >= 0 ? "+" : ""}${metrics.retention.change}% improvement`,
      change: metrics.retention.change,
      icon: <Activity className="h-5 w-5" />,
      trend: metrics.retention.change >= 0 ? "up" as const : "down" as const,
      color: "info" as const,
    },
    {
      title: "QR Scans",
      value: metrics.qrScans.total.toLocaleString(),
      subtitle: `${metrics.qrScans.unique} unique scanners`,
      change: metrics.qrScans.change,
      icon: <QrCode className="h-5 w-5" />,
      trend: metrics.qrScans.change >= 0 ? "up" as const : "down" as const,
      color: "warning" as const,
    },
    {
      title: "Reviews",
      value: metrics.reviews.total.toLocaleString(),
      subtitle: `Avg. ${metrics.reviews.average} stars`,
      change: metrics.reviews.change,
      icon: <Star className="h-5 w-5" />,
      trend: metrics.reviews.change >= 0 ? "up" as const : "down" as const,
      color: "purple" as const,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {cards.map((card) => (
        <KPICard key={card.title} {...card} />
      ))}
    </div>
  );
}
