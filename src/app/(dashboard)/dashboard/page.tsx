import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { ChartsGrid } from "@/components/dashboard/charts-grid";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarDays, TrendingUp, Users, DollarSign, Star, Gift } from "lucide-react";

interface LiveMetrics {
  revenue: { total: number };
  customers: { total: number };
  transactions: { total: number };
  reviews: { total: number; averageRating: number };
  loyalty: { totalPointsIssued: number };
  retention: { retentionPct: number; repeatCustomers: number };
}

async function getLiveMetrics(): Promise<LiveMetrics | null> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
    const res = await fetch(`${baseUrl}/api/dashboard`, {
      next: { revalidate: 30 },
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json.success ? (json.data as LiveMetrics) : null;
  } catch {
    return null;
  }
}

function StatCard({
  label,
  value,
  sub,
  icon: Icon,
  accent,
}: {
  label: string;
  value: string;
  sub?: string;
  icon: React.ElementType;
  accent: string;
}) {
  return (
    <div className="rounded-xl border border-surface-800 bg-surface-900/60 p-5 backdrop-blur-sm">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-widest text-surface-500">
          {label}
        </span>
        <span className={`rounded-lg p-2 ${accent}`}>
          <Icon className="h-4 w-4" />
        </span>
      </div>
      <p className="text-2xl font-bold text-white">{value}</p>
      {sub && <p className="mt-1 text-xs text-surface-500">{sub}</p>}
    </div>
  );
}

export default async function DashboardPage() {
  const metrics = await getLiveMetrics();

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-surface-400">
            Your business at a glance — revenue, engagement, and customer
            metrics.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 rounded-lg border border-surface-700 px-3 py-1.5 text-xs text-surface-400">
            <CalendarDays className="h-3.5 w-3.5" />
            All time
          </span>
          {metrics && (
            <span className="flex items-center gap-1.5 rounded-lg bg-brand-500/10 px-3 py-1.5 text-xs font-medium text-brand-400">
              <TrendingUp className="h-3.5 w-3.5" />
              {metrics.retention.retentionPct}% retention
            </span>
          )}
        </div>
      </div>

      {/* KPI Cards — real Aurora data */}
      {metrics ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          <StatCard
            label="Total Revenue"
            value={`₹${metrics.revenue.total.toLocaleString()}`}
            icon={DollarSign}
            accent="bg-emerald-500/10 text-emerald-400"
          />
          <StatCard
            label="Customers"
            value={metrics.customers.total.toLocaleString()}
            icon={Users}
            accent="bg-violet-500/10 text-violet-400"
          />
          <StatCard
            label="Transactions"
            value={metrics.transactions.total.toLocaleString()}
            icon={TrendingUp}
            accent="bg-blue-500/10 text-blue-400"
          />
          <StatCard
            label="Avg Rating"
            value={metrics.reviews.averageRating.toFixed(1)}
            sub={`${metrics.reviews.total} reviews`}
            icon={Star}
            accent="bg-amber-500/10 text-amber-400"
          />
          <StatCard
            label="Points Issued"
            value={metrics.loyalty.totalPointsIssued.toLocaleString()}
            icon={Gift}
            accent="bg-pink-500/10 text-pink-400"
          />
          <StatCard
            label="Retention"
            value={`${metrics.retention.retentionPct}%`}
            sub={`${metrics.retention.repeatCustomers} repeat customers`}
            icon={Users}
            accent="bg-cyan-500/10 text-cyan-400"
          />
        </div>
      ) : (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-300">
          ⚠️ Could not load live metrics. Check your{" "}
          <code className="font-mono text-amber-200">DATABASE_URL</code>{" "}
          environment variable.
        </div>
      )}

      {/* Charts Section */}
      <ChartsGrid />

      {/* Activity Feed */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium text-surface-300">
            Recent Activity
          </CardTitle>
          <p className="text-xs text-surface-500">
            Live feed of customer interactions across your locations.
          </p>
        </CardHeader>
        <CardContent>
          <ActivityFeed />
        </CardContent>
      </Card>
    </div>
  );
}
