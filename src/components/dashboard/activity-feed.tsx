"use client";

import { mockActivityFeed } from "@/lib/mock-data";
import { formatRelativeTime } from "@/lib/utils";
import { cn } from "@/lib/utils";
import {
  CreditCard,
  MessageSquareText,
  QrCode,
  Star,
  UserPlus,
  Gift,
} from "lucide-react";
import * as React from "react";

const activityIcons = {
  qr_scanned: QrCode,
  review_submitted: MessageSquareText,
  reward_redeemed: Gift,
  customer_identified: UserPlus,
  loyalty_points_earned: Star,
  transaction_completed: CreditCard,
};

const activityColors = {
  qr_scanned: "bg-warning/10 text-warning",
  review_submitted: "bg-purple-500/10 text-purple-400",
  reward_redeemed: "bg-success/10 text-success",
  customer_identified: "bg-info/10 text-info",
  loyalty_points_earned: "bg-brand-500/10 text-brand-400",
  transaction_completed: "bg-surface-700/50 text-surface-300",
};

export function ActivityFeed() {
  return (
    <div className="space-y-1">
      {mockActivityFeed.map((event, index) => {
        const Icon = activityIcons[event.type];
        const colors = activityColors[event.type];

        return (
          <div
            key={event.id}
            className={cn(
              "group flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-surface-800/50",
              "animate-fade-in",
            )}
            style={{ animationDelay: `${index * 30}ms` }}
          >
            <div className={cn("flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg", colors)}>
              <Icon className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm text-surface-200">
                <span className="font-medium text-surface-100">{event.customerName}</span>{" "}
                {event.description}
              </p>
              <div className="mt-0.5 flex items-center gap-2">
                <span className="text-xs text-surface-500">
                  {formatRelativeTime(event.timestamp)}
                </span>
                {event.amount && (
                  <>
                    <span className="text-xs text-surface-600">·</span>
                    <span className="text-xs font-medium text-success">
                      +${event.amount.toFixed(2)}
                    </span>
                  </>
                )}
                {event.points && (
                  <>
                    <span className="text-xs text-surface-600">·</span>
                    <span className="text-xs font-medium text-brand-400">
                      +{event.points} pts
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
