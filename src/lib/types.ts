// ============================================================================
// CustomerGraph - Core Type Definitions
// ============================================================================

// ─── Merchant & Business ───────────────────────────────────────────────────

export interface Merchant {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  businessName: string;
  businessType: BusinessType;
  logo?: string;
  website?: string;
  joinedAt: string;
  subscriptionTier: SubscriptionTier;
  locations: Location[];
  teamMembers: TeamMember[];
  settings: MerchantSettings;
}

export type BusinessType =
  | "restaurant"
  | "cafe"
  | "retail"
  | "salon"
  | "bakery"
  | "gym"
  | "bar"
  | "other";

export type SubscriptionTier = "free" | "starter" | "growth" | "enterprise";

export interface Location {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  phone?: string;
  isActive: boolean;
  openTime?: string;
  closeTime?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: TeamRole;
  avatar?: string;
  joinedAt: string;
}

export type TeamRole = "owner" | "admin" | "manager" | "staff";

export interface MerchantSettings {
  timezone: string;
  currency: string;
  dateFormat: string;
  darkMode: boolean;
  emailNotifications: boolean;
  smsNotifications: boolean;
  defaultRewardPoints: number;
}

// ─── Customer ──────────────────────────────────────────────────────────────

export interface Customer {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  avatar?: string;
  totalVisits: number;
  totalSpent: number;
  averageOrderValue: number;
  loyaltyPoints: number;
  loyaltyTier: LoyaltyTier;
  lastVisit: string;
  firstVisit: string;
  preferredLocation?: string;
  tags?: string[];
  notes?: string;
  source: CustomerSource;
  isVerified: boolean;
  reviewCount: number;
  segment: CustomerSegment;
}

export type LoyaltyTier = "bronze" | "silver" | "gold" | "platinum";
export type CustomerSource = "qr_scan" | "manual" | "import" | "walk_in";
export type CustomerSegment = "new" | "returning" | "frequent" | "vip" | "at_risk" | "churned";

// ─── Transaction ───────────────────────────────────────────────────────────

export interface Transaction {
  id: string;
  merchantId: string;
  customerId?: string;
  locationId: string;
  amount: number;
  tip?: number;
  tax?: number;
  total: number;
  items: TransactionItem[];
  paymentMethod: PaymentMethod;
  status: TransactionStatus;
  qrCodeId?: string;
  qrScanned: boolean;
  createdAt: string;
  customer?: Customer;
}

export interface TransactionItem {
  id: string;
  name: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  category?: string;
}

export type PaymentMethod = "cash" | "card" | "digital_wallet" | "other";
export type TransactionStatus = "completed" | "refunded" | "pending" | "cancelled";

// ─── QR Code System ────────────────────────────────────────────────────────

export interface QRCode {
  id: string;
  merchantId: string;
  transactionId: string;
  customerId?: string;
  token: string;
  status: QRStatus;
  createdAt: string;
  expiresAt: string;
  scannedAt?: string;
  scanCount: number;
  rewardClaimed: boolean;
  rewardId?: string;
  metadata?: Record<string, string>;
}

export type QRStatus = "active" | "expired" | "scanned" | "revoked";

export interface QRScanEvent {
  id: string;
  qrCodeId: string;
  merchantId: string;
  customerId?: string;
  deviceType?: string;
  ipAddress?: string;
  location?: GeoLocation;
  timestamp: string;
  isValid: boolean;
  fraudScore: number;
}

export interface GeoLocation {
  latitude: number;
  longitude: number;
}

// ─── Loyalty & Rewards ─────────────────────────────────────────────────────

export interface Reward {
  id: string;
  merchantId: string;
  name: string;
  description: string;
  pointsCost: number;
  type: RewardType;
  value?: number;
  isActive: boolean;
  image?: string;
  maxRedemptions?: number;
  currentRedemptions: number;
  createdAt: string;
}

export type RewardType = "discount" | "free_item" | "cashback" | "vip_access" | "custom";

export interface LoyaltyCampaign {
  id: string;
  merchantId: string;
  name: string;
  description: string;
  type: CampaignType;
  pointsMultiplier: number;
  startDate: string;
  endDate?: string;
  isActive: boolean;
  conditions?: CampaignCondition[];
}

export type CampaignType = "bonus_points" | "double_points" | "limited_reward" | "referral";

export interface CampaignCondition {
  field: string;
  operator: "gte" | "lte" | "eq" | "between";
  value: number | string;
  value2?: number | string;
}

export interface LoyaltyRedemption {
  id: string;
  customerId: string;
  rewardId: string;
  merchantId: string;
  pointsSpent: number;
  createdAt: string;
  status: RedemptionStatus;
}

export type RedemptionStatus = "pending" | "completed" | "cancelled";

// ─── Reviews ───────────────────────────────────────────────────────────────

export interface Review {
  id: string;
  merchantId: string;
  customerId: string;
  locationId?: string;
  transactionId?: string;
  rating: number;
  title?: string;
  content: string;
  response?: string;
  status: ReviewStatus;
  isVerified: boolean;
  createdAt: string;
  respondedAt?: string;
  customer?: Customer;
}

export type ReviewStatus = "pending" | "approved" | "rejected" | "flagged";

// ─── Analytics ─────────────────────────────────────────────────────────────

export interface DashboardMetrics {
  revenue: {
    current: number;
    previous: number;
    change: number;
    trend: TimeSeriesPoint[];
  };
  customers: {
    total: number;
    new: number;
    returning: number;
    change: number;
    trend: TimeSeriesPoint[];
  };
  retention: {
    rate: number;
    change: number;
    trend: TimeSeriesPoint[];
  };
  qrScans: {
    total: number;
    unique: number;
    change: number;
    trend: TimeSeriesPoint[];
  };
  reviews: {
    total: number;
    average: number;
    change: number;
    trend: TimeSeriesPoint[];
  };
}

export interface TimeSeriesPoint {
  date: string;
  value: number;
  label?: string;
}

export interface CustomerAnalytics {
  totalCustomers: number;
  activeCustomers: number;
  newCustomers: number;
  churnedCustomers: number;
  retentionRate: number;
  averageLifetimeValue: number;
  averageVisitsPerCustomer: number;
  topCustomers: Customer[];
  segmentDistribution: Record<CustomerSegment, number>;
  acquisitionChannels: Record<CustomerSource, number>;
}

export interface RevenueAnalytics {
  totalRevenue: number;
  averageTransactionValue: number;
  revenuePerCustomer: number;
  monthlyRecurringRevenue: number;
  revenueByLocation: { locationId: string; locationName: string; revenue: number }[];
  revenueByDay: TimeSeriesPoint[];
  revenueByHour: TimeSeriesPoint[];
}

// ─── Activity Feed ─────────────────────────────────────────────────────────

export interface ActivityEvent {
  id: string;
  type: ActivityType;
  description: string;
  customerName?: string;
  customerId?: string;
  amount?: number;
  points?: number;
  timestamp: string;
  metadata?: Record<string, string>;
}

export type ActivityType =
  | "qr_scanned"
  | "review_submitted"
  | "reward_redeemed"
  | "customer_identified"
  | "loyalty_points_earned"
  | "transaction_completed";

// ─── API Types ─────────────────────────────────────────────────────────────

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  meta?: PaginationMeta;
}

export interface PaginationMeta {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, string[]>;
}
