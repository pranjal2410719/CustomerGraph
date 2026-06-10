"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockReviews } from "@/lib/mock-data";
import { formatRelativeTime } from "@/lib/utils";
import { cn } from "@/lib/utils";
import {
  CheckCircle2,
  MessageSquareText,
  Star,
  ThumbsUp,
} from "lucide-react";
import * as React from "react";

const reviewStatusColors = {
  pending: "bg-warning/10 text-warning border-warning/20",
  approved: "bg-success/10 text-success border-success/20",
  rejected: "bg-error/10 text-error border-error/20",
  flagged: "bg-error/10 text-error border-error/20",
} as const;

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={cn(
            "h-3.5 w-3.5",
            star <= rating ? "fill-yellow-400 text-yellow-400" : "fill-surface-700 text-surface-700",
          )}
        />
      ))}
    </div>
  );
}

export default function ReviewsPage() {
  const [filter, setFilter] = React.useState<"all" | "pending" | "approved">("all");

  const filteredReviews = mockReviews.filter((r) => {
    if (filter === "pending") return r.status === "pending";
    if (filter === "approved") return r.status === "approved";
    return true;
  });

  const averageRating =
    mockReviews.reduce((s, r) => s + r.rating, 0) / mockReviews.length;

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Reviews</h1>
          <p className="mt-1 text-sm text-surface-400">
            Collect and manage verified customer reviews.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-surface-400">
            Avg. {averageRating.toFixed(1)} stars
          </span>
          <StarRating rating={Math.round(averageRating)} />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="text-xs font-medium text-surface-400">Total Reviews</p>
                <p className="text-2xl font-bold text-white">{mockReviews.length}</p>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-500/10 text-brand-400">
                <MessageSquareText className="h-4 w-4" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="text-xs font-medium text-surface-400">Average Rating</p>
                <p className="text-2xl font-bold text-white">{averageRating.toFixed(1)}</p>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-warning/10 text-warning">
                <Star className="h-4 w-4" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="text-xs font-medium text-surface-400">Verified</p>
                <p className="text-2xl font-bold text-white">
                  {mockReviews.filter((r) => r.isVerified).length}
                </p>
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
                <p className="text-xs font-medium text-surface-400">Pending Response</p>
                <p className="text-2xl font-bold text-white">
                  {mockReviews.filter((r) => r.status === "pending" && !r.response).length}
                </p>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-warning/10 text-warning">
                <ThumbsUp className="h-4 w-4" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2">
        {(["all", "pending", "approved"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={cn(
              "rounded-lg px-4 py-2 text-sm font-medium transition-colors",
              filter === tab
                ? "bg-surface-800 text-white"
                : "text-surface-400 hover:bg-surface-800/50 hover:text-surface-200",
            )}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
            <span className="ml-2 text-xs text-surface-500">
              {tab === "all"
                ? mockReviews.length
                : mockReviews.filter((r) => r.status === tab).length}
            </span>
          </button>
        ))}
      </div>

      {/* Reviews List */}
      <div className="space-y-3">
        {filteredReviews.map((review, index) => (
          <Card
            key={review.id}
            className={cn(
              "card-hover animate-fade-in",
            )}
            style={{ animationDelay: `${index * 40}ms` }}
          >
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-300 to-brand-500 text-xs font-bold text-white">
                    {review.customer?.name?.split(" ").map(n => n[0]).join("") || "??"}
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-white">
                        {review.customer?.name || "Anonymous"}
                      </span>
                      <StarRating rating={review.rating} />
                      <Badge
                        variant="outline"
                        size="sm"
                        className={cn("capitalize", reviewStatusColors[review.status])}
                      >
                        {review.status}
                      </Badge>
                      {review.isVerified && (
                        <Badge variant="success" size="sm">
                          Verified Purchase
                        </Badge>
                      )}
                    </div>
                    {review.title && (
                      <p className="text-sm font-medium text-surface-300">{review.title}</p>
                    )}
                    <p className="text-sm text-surface-400">{review.content}</p>
                    {review.response && (
                      <div className="mt-2 rounded-lg bg-surface-800/50 p-3">
                        <p className="text-xs font-medium text-surface-300">Your Response</p>
                        <p className="mt-0.5 text-sm text-surface-400">{review.response}</p>
                      </div>
                    )}
                    <p className="text-xs text-surface-500">
                      {formatRelativeTime(review.createdAt)}
                      {review.transactionId && ` · Transaction: ${review.transactionId}`}
                    </p>
                  </div>
                </div>
                {!review.response && (
                  <button className="rounded-lg border border-surface-700 px-3 py-1.5 text-xs font-medium text-surface-300 hover:bg-surface-800 transition-colors">
                    Respond
                  </button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
