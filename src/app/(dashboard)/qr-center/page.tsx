"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockQRCodes, mockQRScanEvents } from "@/lib/mock-data";
import { formatDate, formatRelativeTime } from "@/lib/utils";
import { cn } from "@/lib/utils";
import {
  Activity,
  BarChart3,
  CheckCircle2,
  Copy,
  Download,
  QrCode,
  RefreshCw,
  Shield,
  Smartphone,
  XCircle,
} from "lucide-react";
import * as React from "react";

const qrStatusColors = {
  active: "bg-success/10 text-success border-success/20",
  expired: "bg-surface-600/20 text-surface-400 border-surface-600/20",
  scanned: "bg-info/10 text-info border-info/20",
  revoked: "bg-error/10 text-error border-error/20",
} as const;

export default function QRCenterPage() {
  const activeQRs = mockQRCodes.filter((q) => q.status === "active");
  const scannedQRs = mockQRCodes.filter((q) => q.status === "scanned");

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">QR Center</h1>
          <p className="mt-1 text-sm text-surface-400">
            Generate and manage transaction-verified QR codes. Your key to customer identity.
          </p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600 transition-colors">
          <QrCode className="h-4 w-4" />
          Generate QR
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="text-xs font-medium text-surface-400">Total QR Codes</p>
                <p className="text-2xl font-bold text-white">{mockQRCodes.length}</p>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-500/10 text-brand-400">
                <QrCode className="h-4 w-4" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="text-xs font-medium text-surface-400">Active QR Codes</p>
                <p className="text-2xl font-bold text-white">{activeQRs.length}</p>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-success/10 text-success">
                <CheckCircle2 className="h-4 w-4" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="text-xs font-medium text-surface-400">Total Scans</p>
                <p className="text-2xl font-bold text-white">{scannedQRs.length}</p>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-info/10 text-info">
                <Activity className="h-4 w-4" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="text-xs font-medium text-surface-400">Conversion Rate</p>
                <p className="text-2xl font-bold text-white">
                  {Math.round((scannedQRs.length / Math.max(mockQRCodes.length, 1)) * 100)}%
                </p>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-warning/10 text-warning">
                <BarChart3 className="h-4 w-4" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* QR Code Generation Card */}
      <Card className="gradient-border">
        <CardHeader>
          <CardTitle className="text-sm font-medium text-surface-300">Generate QR Code</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-surface-400">Transaction ID</label>
                <input
                  type="text"
                  placeholder="Enter transaction ID or select from recent..."
                  className="w-full rounded-lg border border-surface-700 bg-surface-900 px-3 py-2.5 text-sm text-surface-100 placeholder-surface-500 outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/20"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-surface-400">Expiration</label>
                <select className="w-full rounded-lg border border-surface-700 bg-surface-900 px-3 py-2.5 text-sm text-surface-100 outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/20">
                  <option>24 hours</option>
                  <option>48 hours</option>
                  <option>7 days</option>
                  <option>30 days</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-surface-400">Reward Campaign (Optional)</label>
                <select className="w-full rounded-lg border border-surface-700 bg-surface-900 px-3 py-2.5 text-sm text-surface-100 outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/20">
                  <option>None</option>
                  <option>Welcome Bonus - 50 pts</option>
                  <option>Happy Hour - 2x Points</option>
                  <option>Referral Reward</option>
                </select>
              </div>
              <button className="w-full rounded-lg bg-brand-500 py-2.5 text-sm font-medium text-white hover:bg-brand-600 transition-colors">
                Generate QR Code
              </button>
            </div>
            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-surface-700 bg-surface-900/50 p-8">
              <div className="flex h-40 w-40 items-center justify-center rounded-xl bg-white">
                <div className="text-center">
                  <div className="mb-2 text-2xl font-bold text-surface-900">CG</div>
                  <div className="space-y-0.5">
                    <div className="h-1 w-24 bg-surface-300 mx-auto rounded" />
                    <div className="h-1 w-16 bg-surface-300 mx-auto rounded" />
                    <div className="h-1 w-20 bg-surface-300 mx-auto rounded" />
                  </div>
                </div>
              </div>
              <p className="mt-3 text-xs text-surface-500">QR preview will appear here</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* QR Security Info */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sm font-medium text-surface-300">
            <Shield className="h-4 w-4 text-brand-400" />
            QR Security Features
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Signed JWT Tokens", desc: "Cryptographically signed to prevent tampering" },
              { title: "Replay Protection", desc: "Each QR can only be scanned once" },
              { title: "Expiration Logic", desc: "Auto-expires after configured duration" },
              { title: "Fraud Detection", desc: "Real-time anomaly detection on scans" },
            ].map((item) => (
              <div key={item.title} className="rounded-lg border border-surface-700/50 p-3">
                <p className="text-sm font-medium text-surface-200">{item.title}</p>
                <p className="mt-1 text-xs text-surface-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent QR Codes */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium text-surface-300">Recent QR Codes</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-surface-800">
            {mockQRCodes.slice(0, 10).map((qr, index) => (
              <div
                key={qr.id}
                className={cn(
                  "flex items-center gap-4 px-6 py-4 transition-colors hover:bg-surface-800/40",
                  "animate-fade-in",
                )}
                style={{ animationDelay: `${index * 30}ms` }}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-800">
                  <QrCode className="h-4 w-4 text-surface-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-white">{qr.id}</span>
                    <Badge variant="outline" size="sm" className={cn("capitalize", qrStatusColors[qr.status])}>
                      {qr.status}
                    </Badge>
                    {qr.scanCount > 0 && (
                      <span className="text-xs text-surface-500">{qr.scanCount} scan{qr.scanCount !== 1 ? "s" : ""}</span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-surface-500">
                    Created {formatRelativeTime(qr.createdAt)} · Expires {formatDate(qr.expiresAt)}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <button className="rounded-lg p-2 text-surface-500 hover:bg-surface-700 hover:text-surface-300 transition-colors">
                    <Copy className="h-4 w-4" />
                  </button>
                  <button className="rounded-lg p-2 text-surface-500 hover:bg-surface-700 hover:text-surface-300 transition-colors">
                    <Download className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Scan Events */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sm font-medium text-surface-300">
            <Smartphone className="h-4 w-4 text-info" />
            Recent Scan Events
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-surface-800">
            {mockQRScanEvents.slice(0, 8).map((scan, index) => (
              <div
                key={scan.id}
                className={cn(
                  "flex items-center gap-4 px-6 py-3 transition-colors hover:bg-surface-800/40",
                  "animate-fade-in",
                )}
                style={{ animationDelay: `${index * 30}ms` }}
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-800">
                  <Smartphone className="h-3.5 w-3.5 text-surface-400" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-white">{scan.id}</span>
                    <Badge variant="success" size="sm" className="text-[10px]">
                      Valid
                    </Badge>
                  </div>
                  <p className="mt-0.5 text-xs text-surface-500">
                    {scan.deviceType || "Unknown device"} · Fraud score: {(scan.fraudScore * 100).toFixed(1)}%
                  </p>
                </div>
                <span className="text-xs text-surface-500">{formatRelativeTime(scan.timestamp)}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
