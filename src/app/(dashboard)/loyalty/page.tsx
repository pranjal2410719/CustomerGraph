"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockCampaigns, mockRewards } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import {
  Gift,
  Megaphone,
  Plus,
  Star,
  Trophy,
  Users,
} from "lucide-react";
import * as React from "react";

export default function LoyaltyPage() {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Loyalty Center</h1>
          <p className="mt-1 text-sm text-surface-400">
            Manage rewards, points rules, and loyalty campaigns.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="inline-flex items-center gap-2 rounded-lg border border-surface-700 px-4 py-2 text-sm text-surface-400 hover:bg-surface-800 transition-colors">
            <Megaphone className="h-4 w-4" />
            New Campaign
          </button>
          <button className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600 transition-colors">
            <Plus className="h-4 w-4" />
            Add Reward
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="text-xs font-medium text-surface-400">Active Members</p>
                <p className="text-2xl font-bold text-white">328</p>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-500/10 text-brand-400">
                <Users className="h-4 w-4" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="text-xs font-medium text-surface-400">Rewards Available</p>
                <p className="text-2xl font-bold text-white">{mockRewards.filter(r => r.isActive).length}</p>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-warning/10 text-warning">
                <Gift className="h-4 w-4" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="text-xs font-medium text-surface-400">Active Campaigns</p>
                <p className="text-2xl font-bold text-white">{mockCampaigns.filter(c => c.isActive).length}</p>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-success/10 text-success">
                <Megaphone className="h-4 w-4" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="text-xs font-medium text-surface-400">Total Points Issued</p>
                <p className="text-2xl font-bold text-white">45.2K</p>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-500/10 text-purple-400">
                <Star className="h-4 w-4" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Rewards Catalog */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sm font-medium text-surface-300">
            <Gift className="h-4 w-4 text-warning" />
            Rewards Catalog
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {mockRewards.map((reward) => (
              <div
                key={reward.id}
                className="group relative rounded-lg border border-surface-700/50 bg-surface-900/40 p-4 transition-all duration-200 hover:border-brand-500/30 hover:shadow-md"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-500/10">
                    <Trophy className="h-5 w-5 text-brand-400" />
                  </div>
                  <Badge variant="outline" size="sm" className="text-[10px]">
                    {reward.type.replace("_", " ")}
                  </Badge>
                </div>
                <div className="mt-3 space-y-1.5">
                  <h3 className="text-sm font-semibold text-white">{reward.name}</h3>
                  <p className="text-xs text-surface-400">{reward.description}</p>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-sm font-bold text-brand-400">{reward.pointsCost} pts</span>
                    <span className="text-xs text-surface-500">
                      {reward.currentRedemptions}/{reward.maxRedemptions || "∞"} redeemed
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Active Campaigns */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sm font-medium text-surface-300">
            <Megaphone className="h-4 w-4 text-success" />
            Active Campaigns
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {mockCampaigns.map((campaign) => (
            <div
              key={campaign.id}
              className="rounded-lg border border-surface-700/50 bg-surface-900/40 p-4"
            >
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold text-white">{campaign.name}</h3>
                    {campaign.isActive && (
                      <Badge variant="success" size="sm" pulse>
                        Active
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-surface-400">{campaign.description}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-surface-500">
                    {campaign.pointsMultiplier}x points
                  </span>
                  <button className="rounded-lg px-3 py-1.5 text-xs font-medium text-brand-400 hover:bg-brand-500/10 transition-colors">
                    Edit
                  </button>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
