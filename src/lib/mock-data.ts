import {
  type Merchant,
  type Customer,
  type Transaction,
  type TransactionItem,
  type QRCode,
  type Reward,
  type Review,
  type ActivityEvent,
  type DashboardMetrics,
  type LoyaltyCampaign,
  type QRScanEvent,
  type TimeSeriesPoint,
  type CustomerAnalytics,
  type RevenueAnalytics,
} from "./types";
import { generateId } from "./utils";

// ─── Merchant ──────────────────────────────────────────────────────────────

export const mockMerchant: Merchant = {
  id: "merch_001",
  name: "Sarah Chen",
  email: "sarah@brewlab.com",
  phone: "+1 (555) 234-5678",
  businessName: "BrewLab Coffee Co.",
  businessType: "cafe",
  joinedAt: "2024-09-15T08:00:00Z",
  subscriptionTier: "growth",
  locations: [
    {
      id: "loc_001",
      name: "BrewLab Downtown",
      address: "245 Market Street",
      city: "San Francisco",
      state: "CA",
      zip: "94105",
      phone: "+1 (555) 234-0001",
      isActive: true,
      openTime: "06:00",
      closeTime: "20:00",
    },
    {
      id: "loc_002",
      name: "BrewLab Mission",
      address: "890 Valencia Street",
      city: "San Francisco",
      state: "CA",
      zip: "94110",
      phone: "+1 (555) 234-0002",
      isActive: true,
      openTime: "07:00",
      closeTime: "19:00",
    },
  ],
  teamMembers: [
    { id: "team_001", name: "Sarah Chen", email: "sarah@brewlab.com", role: "owner", joinedAt: "2024-09-15" },
    { id: "team_002", name: "Mike Johnson", email: "mike@brewlab.com", role: "manager", joinedAt: "2024-10-01" },
    { id: "team_003", name: "Lisa Park", email: "lisa@brewlab.com", role: "staff", joinedAt: "2024-11-15" },
  ],
  settings: {
    timezone: "America/Los_Angeles",
    currency: "USD",
    dateFormat: "MM/DD/YYYY",
    darkMode: true,
    emailNotifications: true,
    smsNotifications: true,
    defaultRewardPoints: 10,
  },
};

// ─── Customers ─────────────────────────────────────────────────────────────

export const mockCustomers: Customer[] = [
  {
    id: "cust_001",
    name: "Alex Thompson",
    email: "alex.t@email.com",
    phone: "+1 (555) 111-2233",
    totalVisits: 47,
    totalSpent: 1845.50,
    averageOrderValue: 39.27,
    loyaltyPoints: 2350,
    loyaltyTier: "gold",
    lastVisit: "2026-06-10T09:15:00Z",
    firstVisit: "2024-10-03T08:30:00Z",
    preferredLocation: "BrewLab Downtown",
    tags: ["regular", "coffee lover", "morning rush"],
    source: "qr_scan",
    isVerified: true,
    reviewCount: 12,
    segment: "vip",
  },
  {
    id: "cust_002",
    name: "Maria Garcia",
    email: "maria.g@email.com",
    phone: "+1 (555) 222-3344",
    totalVisits: 23,
    totalSpent: 876.30,
    averageOrderValue: 38.10,
    loyaltyPoints: 1150,
    loyaltyTier: "silver",
    lastVisit: "2026-06-09T14:30:00Z",
    firstVisit: "2025-01-15T10:00:00Z",
    preferredLocation: "BrewLab Mission",
    tags: ["pastry lover", "afternoon"],
    source: "qr_scan",
    isVerified: true,
    reviewCount: 5,
    segment: "frequent",
  },
  {
    id: "cust_003",
    name: "James Wilson",
    email: "james.w@email.com",
    totalVisits: 8,
    totalSpent: 245.60,
    averageOrderValue: 30.70,
    loyaltyPoints: 410,
    loyaltyTier: "bronze",
    lastVisit: "2026-05-28T11:45:00Z",
    firstVisit: "2026-02-10T09:00:00Z",
    source: "qr_scan",
    isVerified: true,
    reviewCount: 2,
    segment: "returning",
  },
  {
    id: "cust_004",
    name: "Priya Patel",
    email: "priya.p@email.com",
    phone: "+1 (555) 333-4455",
    totalVisits: 62,
    totalSpent: 2890.00,
    averageOrderValue: 46.61,
    loyaltyPoints: 3100,
    loyaltyTier: "platinum",
    lastVisit: "2026-06-10T07:30:00Z",
    firstVisit: "2024-09-20T08:00:00Z",
    preferredLocation: "BrewLab Downtown",
    tags: ["early bird", "loyalty champion", "recommends friends"],
    source: "qr_scan",
    isVerified: true,
    reviewCount: 18,
    segment: "vip",
  },
  {
    id: "cust_005",
    name: "David Kim",
    email: "david.k@email.com",
    phone: "+1 (555) 444-5566",
    totalVisits: 3,
    totalSpent: 67.50,
    averageOrderValue: 22.50,
    loyaltyPoints: 150,
    loyaltyTier: "bronze",
    lastVisit: "2026-05-15T16:00:00Z",
    firstVisit: "2026-05-01T12:00:00Z",
    source: "walk_in",
    isVerified: false,
    reviewCount: 0,
    segment: "new",
  },
  {
    id: "cust_006",
    name: "Emma Rodriguez",
    email: "emma.r@email.com",
    totalVisits: 1,
    totalSpent: 18.50,
    averageOrderValue: 18.50,
    loyaltyPoints: 50,
    loyaltyTier: "bronze",
    lastVisit: "2026-06-08T10:30:00Z",
    firstVisit: "2026-06-08T10:30:00Z",
    source: "qr_scan",
    isVerified: true,
    reviewCount: 0,
    segment: "new",
  },
  {
    id: "cust_007",
    name: "Ryan O'Brien",
    email: "ryan.o@email.com",
    phone: "+1 (555) 555-6677",
    totalVisits: 15,
    totalSpent: 520.00,
    averageOrderValue: 34.67,
    loyaltyPoints: 780,
    loyaltyTier: "silver",
    lastVisit: "2026-05-20T13:00:00Z",
    firstVisit: "2025-06-01T10:00:00Z",
    source: "manual",
    isVerified: true,
    reviewCount: 3,
    segment: "at_risk",
  },
  {
    id: "cust_008",
    name: "Sophie Martin",
    email: "sophie.m@email.com",
    phone: "+1 (555) 666-7788",
    totalVisits: 35,
    totalSpent: 1240.00,
    averageOrderValue: 35.43,
    loyaltyPoints: 1750,
    loyaltyTier: "gold",
    lastVisit: "2026-06-07T15:00:00Z",
    firstVisit: "2025-03-10T09:00:00Z",
    preferredLocation: "BrewLab Mission",
    tags: ["weekend visitor", "tea drinker"],
    source: "qr_scan",
    isVerified: true,
    reviewCount: 8,
    segment: "frequent",
  },
  {
    id: "cust_009",
    name: "Carlos Mendez",
    email: "carlos.m@email.com",
    totalVisits: 0,
    totalSpent: 0,
    averageOrderValue: 0,
    loyaltyPoints: 0,
    loyaltyTier: "bronze",
    lastVisit: "",
    firstVisit: "",
    source: "import",
    isVerified: false,
    reviewCount: 0,
    segment: "new",
  },
  {
    id: "cust_010",
    name: "Aisha Johnson",
    email: "aisha.j@email.com",
    phone: "+1 (555) 777-8899",
    totalVisits: 28,
    totalSpent: 980.75,
    averageOrderValue: 35.03,
    loyaltyPoints: 1400,
    loyaltyTier: "silver",
    lastVisit: "2026-06-10T12:00:00Z",
    firstVisit: "2025-08-05T08:30:00Z",
    preferredLocation: "BrewLab Downtown",
    tags: ["lunch regular", "sandwich lover"],
    source: "qr_scan",
    isVerified: true,
    reviewCount: 7,
    segment: "frequent",
  },
  {
    id: "cust_011",
    name: "Tom Chen",
    email: "tom.c@email.com",
    phone: "+1 (555) 888-9900",
    totalVisits: 5,
    totalSpent: 145.00,
    averageOrderValue: 29.00,
    loyaltyPoints: 250,
    loyaltyTier: "bronze",
    lastVisit: "2026-05-25T09:00:00Z",
    firstVisit: "2026-04-10T11:00:00Z",
    source: "qr_scan",
    isVerified: true,
    reviewCount: 1,
    segment: "at_risk",
  },
  {
    id: "cust_012",
    name: "Olivia Taylor",
    email: "olivia.t@email.com",
    phone: "+1 (555) 999-0011",
    totalVisits: 18,
    totalSpent: 675.00,
    averageOrderValue: 37.50,
    loyaltyPoints: 900,
    loyaltyTier: "silver",
    lastVisit: "2026-06-02T10:15:00Z",
    firstVisit: "2025-11-20T09:00:00Z",
    source: "walk_in",
    isVerified: false,
    reviewCount: 2,
    segment: "returning",
  },
];

// ─── Transactions ──────────────────────────────────────────────────────────

const generateMockTransactions = (): Transaction[] => {
  const items = [
    { name: "Cappuccino", price: 5.50, category: "Coffee" },
    { name: "Latte", price: 5.00, category: "Coffee" },
    { name: "Cold Brew", price: 6.00, category: "Coffee" },
    { name: "Blueberry Muffin", price: 4.50, category: "Pastry" },
    { name: "Croissant", price: 4.00, category: "Pastry" },
    { name: "Avocado Toast", price: 12.00, category: "Food" },
    { name: "Matcha Latte", price: 6.50, category: "Tea" },
    { name: "Chai Tea", price: 5.00, category: "Tea" },
    { name: "Espresso Shot", price: 3.00, category: "Coffee" },
    { name: "Bagel with Cream Cheese", price: 5.50, category: "Food" },
    { name: "Iced Mocha", price: 6.50, category: "Coffee" },
    { name: "Scone", price: 3.75, category: "Pastry" },
  ];

  const customers = mockCustomers.filter(c => c.totalVisits > 0);
  const transactions: Transaction[] = [];

  for (let i = 0; i < 50; i++) {
    const customer = customers[Math.floor(Math.random() * customers.length)];
    const numItems = Math.floor(Math.random() * 3) + 1;
    const transactionItems: TransactionItem[] = [];

    for (let j = 0; j < numItems; j++) {
      const item = items[Math.floor(Math.random() * items.length)];
      transactionItems.push({
        id: generateId(),
        name: item.name,
        quantity: 1,
        unitPrice: item.price,
        totalPrice: item.price,
        category: item.category,
      });
    }

    const subtotal = transactionItems.reduce((sum, item) => sum + item.totalPrice, 0);
    const tax = Math.round(subtotal * 0.08875 * 100) / 100;
    const total = Math.round((subtotal + tax) * 100) / 100;

    const date = new Date("2026-06-10T08:00:00Z");
    date.setHours(date.getHours() - i * 3);
    date.setMinutes(Math.floor(Math.random() * 60));

    transactions.push({
      id: `txn_${String(i + 1).padStart(3, "0")}`,
      merchantId: mockMerchant.id,
      customerId: customer.id,
      locationId: Math.random() > 0.5 ? "loc_001" : "loc_002",
      amount: subtotal,
      tax,
      total,
      items: transactionItems as any,
      paymentMethod: ["cash", "card", "digital_wallet"][Math.floor(Math.random() * 3)] as any,
      status: "completed",
      qrCodeId: `qr_${String(i + 1).padStart(3, "0")}`,
      qrScanned: Math.random() > 0.3,
      createdAt: date.toISOString(),
    });
  }

  return transactions.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
};

export const mockTransactions = generateMockTransactions();

// ─── QR Codes ──────────────────────────────────────────────────────────────

const generateMockQRCodes = (): QRCode[] => {
  return mockTransactions.slice(0, 30).map((txn, i) => {
    const createdAt = new Date(txn.createdAt);
    const expiresAt = new Date(createdAt.getTime() + 7 * 24 * 60 * 60 * 1000);
    const scanned = Math.random() > 0.3;

    return {
      id: `qr_${String(i + 1).padStart(3, "0")}`,
      merchantId: mockMerchant.id,
      transactionId: txn.id,
      customerId: scanned ? txn.customerId : undefined,
      token: `cg_${generateId()}_${Math.random().toString(36).substring(2, 10)}`,
      status: scanned ? "scanned" : i < 15 ? "active" : "expired",
      createdAt: createdAt.toISOString(),
      expiresAt: expiresAt.toISOString(),
      scannedAt: scanned ? new Date(createdAt.getTime() + Math.random() * 3600000).toISOString() : undefined,
      scanCount: scanned ? Math.floor(Math.random() * 2) + 1 : 0,
      rewardClaimed: scanned ? Math.random() > 0.5 : false,
    } as QRCode;
  });
};

export const mockQRCodes = generateMockQRCodes();

// ─── QR Scan Events ────────────────────────────────────────────────────────

export const mockQRScanEvents: QRScanEvent[] = mockQRCodes.filter(q => q.status === "scanned").map((qr, i) => ({
  id: `scan_${String(i + 1).padStart(3, "0")}`,
  qrCodeId: qr.id,
  merchantId: mockMerchant.id,
  customerId: qr.customerId,
  deviceType: ["iPhone", "Android", "Pixel"][Math.floor(Math.random() * 3)],
  ipAddress: `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
  timestamp: qr.scannedAt || qr.createdAt,
  isValid: true,
  fraudScore: Math.random() * 0.1,
}));

// ─── Rewards ───────────────────────────────────────────────────────────────

export const mockRewards: Reward[] = [
  {
    id: "rew_001",
    merchantId: mockMerchant.id,
    name: "Free Coffee",
    description: "Redeem for any regular-sized coffee drink of your choice.",
    pointsCost: 100,
    type: "free_item",
    value: 5.50,
    isActive: true,
    maxRedemptions: 500,
    currentRedemptions: 234,
    createdAt: "2024-10-01T00:00:00Z",
  },
  {
    id: "rew_002",
    merchantId: mockMerchant.id,
    name: "15% Off Your Order",
    description: "Save 15% on your entire purchase.",
    pointsCost: 250,
    type: "discount",
    value: 0.15,
    isActive: true,
    maxRedemptions: 300,
    currentRedemptions: 89,
    createdAt: "2024-10-01T00:00:00Z",
  },
  {
    id: "rew_003",
    merchantId: mockMerchant.id,
    name: "Pastry + Coffee Combo",
    description: "Get any pastry with a coffee for just $5.",
    pointsCost: 150,
    type: "free_item",
    value: 7.50,
    isActive: true,
    maxRedemptions: 200,
    currentRedemptions: 156,
    createdAt: "2024-11-01T00:00:00Z",
  },
  {
    id: "rew_004",
    merchantId: mockMerchant.id,
    name: "VIP Morning Access",
    description: "Exclusive early access (6 AM) before regular opening hours.",
    pointsCost: 500,
    type: "vip_access",
    isActive: true,
    maxRedemptions: 50,
    currentRedemptions: 23,
    createdAt: "2025-01-01T00:00:00Z",
  },
  {
    id: "rew_005",
    merchantId: mockMerchant.id,
    name: "$10 Cashback",
    description: "Get $10 credited to your account for your next purchase.",
    pointsCost: 400,
    type: "cashback",
    value: 10,
    isActive: true,
    maxRedemptions: 100,
    currentRedemptions: 45,
    createdAt: "2025-02-01T00:00:00Z",
  },
  {
    id: "rew_006",
    merchantId: mockMerchant.id,
    name: "Free Bag of Beans",
    description: "Take home a 12oz bag of our house-roasted coffee beans.",
    pointsCost: 350,
    type: "free_item",
    value: 18.00,
    isActive: true,
    maxRedemptions: 75,
    currentRedemptions: 31,
    createdAt: "2025-03-01T00:00:00Z",
  },
];

// ─── Loyalty Campaigns ─────────────────────────────────────────────────────

export const mockCampaigns: LoyaltyCampaign[] = [
  {
    id: "camp_001",
    merchantId: mockMerchant.id,
    name: "Happy Hour Bonus",
    description: "Double points on all orders between 2-4 PM",
    type: "double_points",
    pointsMultiplier: 2,
    startDate: "2026-06-01T00:00:00Z",
    endDate: "2026-07-01T00:00:00Z",
    isActive: true,
    conditions: [{ field: "hour", operator: "between", value: "14", value2: "16" }],
  },
  {
    id: "camp_002",
    merchantId: mockMerchant.id,
    name: "New Customer Welcome",
    description: "New customers earn 50 bonus points on their first visit",
    type: "bonus_points",
    pointsMultiplier: 5,
    startDate: "2026-01-01T00:00:00Z",
    isActive: true,
    conditions: [{ field: "visits", operator: "lte", value: "1" }],
  },
  {
    id: "camp_003",
    merchantId: mockMerchant.id,
    name: "Refer a Friend",
    description: "Earn 100 points when a friend visits for the first time",
    type: "referral",
    pointsMultiplier: 1,
    startDate: "2026-03-01T00:00:00Z",
    isActive: true,
  },
];

// ─── Reviews ───────────────────────────────────────────────────────────────

export const mockReviews: Review[] = [
  {
    id: "rev_001",
    merchantId: mockMerchant.id,
    customerId: "cust_001",
    locationId: "loc_001",
    transactionId: "txn_001",
    rating: 5,
    title: "Best coffee in downtown!",
    content: "The cappuccino was absolutely perfect. Great atmosphere and friendly staff. Highly recommend the Blueberry Muffin too!",
    status: "approved",
    isVerified: true,
    createdAt: "2026-06-10T10:30:00Z",
    respondedAt: "2026-06-10T11:00:00Z",
    response: "Thank you, Alex! We're thrilled you enjoyed your visit. See you again soon!",
  },
  {
    id: "rev_002",
    merchantId: mockMerchant.id,
    customerId: "cust_004",
    locationId: "loc_002",
    rating: 5,
    title: "My favorite spot in Mission",
    content: "Consistently excellent coffee and the staff remembers my order. That personal touch keeps me coming back!",
    status: "approved",
    isVerified: true,
    createdAt: "2026-06-09T14:00:00Z",
  },
  {
    id: "rev_003",
    merchantId: mockMerchant.id,
    customerId: "cust_002",
    rating: 4,
    title: "Great pastries",
    content: "The croissants are amazing - flaky and buttery. Just wish they had more savory options.",
    status: "approved",
    isVerified: true,
    createdAt: "2026-06-08T09:15:00Z",
    response: "Thanks Maria! We're working on expanding our savory menu. Stay tuned!",
    respondedAt: "2026-06-08T10:00:00Z",
  },
  {
    id: "rev_004",
    merchantId: mockMerchant.id,
    customerId: "cust_008",
    locationId: "loc_002",
    rating: 5,
    title: "Perfect weekend spot",
    content: "Love coming here on weekends. The Matcha Latte is the best in the city!",
    status: "approved",
    isVerified: true,
    createdAt: "2026-06-07T16:30:00Z",
  },
  {
    id: "rev_005",
    merchantId: mockMerchant.id,
    customerId: "cust_010",
    rating: 3,
    title: "Good but slow service",
    content: "Coffee is good but the wait times during lunch rush can be frustrating. Needs more staff during peak hours.",
    status: "approved",
    isVerified: true,
    createdAt: "2026-06-06T12:45:00Z",
    response: "Hi Aisha, thank you for the honest feedback. We've added more staff during lunch hours. Hope you give us another chance!",
    respondedAt: "2026-06-06T14:00:00Z",
  },
  {
    id: "rev_006",
    merchantId: mockMerchant.id,
    customerId: "cust_003",
    rating: 5,
    content: "Discovered this place through their QR loyalty program. Already hooked!",
    status: "pending",
    isVerified: true,
    createdAt: "2026-06-05T11:00:00Z",
  },
  {
    id: "rev_007",
    merchantId: mockMerchant.id,
    customerId: "cust_007",
    rating: 2,
    title: "Disappointed",
    content: "Not up to the usual standard today. Coffee was lukewarm and the service felt rushed.",
    status: "pending",
    isVerified: true,
    createdAt: "2026-06-04T08:30:00Z",
  },
];

// ─── Activity Feed ─────────────────────────────────────────────────────────

export const mockActivityFeed: ActivityEvent[] = [
  {
    id: "act_001",
    type: "qr_scanned",
    description: "scanned receipt QR at Downtown location",
    customerName: "Alex Thompson",
    customerId: "cust_001",
    timestamp: "2026-06-10T09:15:00Z",
  },
  {
    id: "act_002",
    type: "review_submitted",
    description: "left a 5-star review",
    customerName: "Alex Thompson",
    customerId: "cust_001",
    timestamp: "2026-06-10T10:30:00Z",
  },
  {
    id: "act_003",
    type: "customer_identified",
    description: "new customer identified via QR scan",
    customerName: "Emma Rodriguez",
    customerId: "cust_006",
    timestamp: "2026-06-08T10:30:00Z",
  },
  {
    id: "act_004",
    type: "reward_redeemed",
    description: "redeemed Free Coffee reward",
    customerName: "Priya Patel",
    customerId: "cust_004",
    points: 100,
    timestamp: "2026-06-08T08:15:00Z",
  },
  {
    id: "act_005",
    type: "transaction_completed",
    description: "completed purchase of $18.50",
    customerName: "Emma Rodriguez",
    customerId: "cust_006",
    amount: 18.50,
    timestamp: "2026-06-08T10:30:00Z",
  },
  {
    id: "act_006",
    type: "loyalty_points_earned",
    description: "earned 50 points from Happy Hour Bonus campaign",
    customerName: "Sophie Martin",
    customerId: "cust_008",
    points: 50,
    timestamp: "2026-06-07T15:00:00Z",
  },
  {
    id: "act_007",
    type: "review_submitted",
    description: "left a 5-star review",
    customerName: "Sophie Martin",
    customerId: "cust_008",
    timestamp: "2026-06-07T16:30:00Z",
  },
  {
    id: "act_008",
    type: "qr_scanned",
    description: "scanned receipt QR at Mission location",
    customerName: "Maria Garcia",
    customerId: "cust_002",
    timestamp: "2026-06-09T14:30:00Z",
  },
  {
    id: "act_009",
    type: "reward_redeemed",
    description: "redeemed Pastry + Coffee Combo",
    customerName: "David Kim",
    customerId: "cust_005",
    points: 150,
    timestamp: "2026-06-06T11:00:00Z",
  },
  {
    id: "act_010",
    type: "customer_identified",
    description: "returning customer identified via QR",
    customerName: "Aisha Johnson",
    customerId: "cust_010",
    timestamp: "2026-06-10T12:00:00Z",
  },
];

// ─── Time Series Data ──────────────────────────────────────────────────────

const generateTimeSeries = (days: number, base: number, variance: number, trend: number): TimeSeriesPoint[] => {
  const points: TimeSeriesPoint[] = [];
  const now = new Date("2026-06-10");

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const value = base + Math.random() * variance + (days - i) * trend;
    points.push({
      date: date.toISOString().split("T")[0],
      value: Math.round(value * 100) / 100,
      label: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    });
  }

  return points;
};

export const mockTimeSeries = {
  revenue: generateTimeSeries(30, 800, 400, 5),
  customers: generateTimeSeries(30, 12, 8, 0.3),
  retention: generateTimeSeries(30, 65, 10, 0.1),
  qrScans: generateTimeSeries(30, 45, 20, 0.5),
  reviews: generateTimeSeries(30, 3, 3, 0.05),
};

// ─── Dashboard Metrics ─────────────────────────────────────────────────────

export const mockDashboardMetrics: DashboardMetrics = {
  revenue: {
    current: 28450.00,
    previous: 25100.00,
    change: 13.4,
    trend: mockTimeSeries.revenue,
  },
  customers: {
    total: 456,
    new: 38,
    returning: 418,
    change: 8.2,
    trend: mockTimeSeries.customers,
  },
  retention: {
    rate: 72.4,
    change: 3.1,
    trend: mockTimeSeries.retention,
  },
  qrScans: {
    total: 1420,
    unique: 892,
    change: 22.5,
    trend: mockTimeSeries.qrScans,
  },
  reviews: {
    total: 128,
    average: 4.6,
    change: 12.8,
    trend: mockTimeSeries.reviews,
  },
};

// ─── Customer Analytics ────────────────────────────────────────────────────

export const mockCustomerAnalytics: CustomerAnalytics = {
  totalCustomers: 456,
  activeCustomers: 328,
  newCustomers: 38,
  churnedCustomers: 12,
  retentionRate: 72.4,
  averageLifetimeValue: 186.50,
  averageVisitsPerCustomer: 8.3,
  topCustomers: mockCustomers.filter(c => c.totalSpent > 500).slice(0, 5),
  segmentDistribution: {
    new: 85,
    returning: 120,
    frequent: 98,
    vip: 45,
    at_risk: 56,
    churned: 52,
  },
  acquisitionChannels: {
    qr_scan: 312,
    manual: 78,
    import: 45,
    walk_in: 21,
  },
};

// ─── Revenue Analytics ─────────────────────────────────────────────────────

export const mockRevenueAnalytics: RevenueAnalytics = {
  totalRevenue: 28450,
  averageTransactionValue: 32.50,
  revenuePerCustomer: 186.50,
  monthlyRecurringRevenue: 12400,
  revenueByLocation: [
    { locationId: "loc_001", locationName: "BrewLab Downtown", revenue: 16200 },
    { locationId: "loc_002", locationName: "BrewLab Mission", revenue: 12250 },
  ],
  revenueByDay: generateTimeSeries(30, 950, 300, 0),
  revenueByHour: [
    { date: "6 AM", value: 320 },
    { date: "7 AM", value: 580 },
    { date: "8 AM", value: 890 },
    { date: "9 AM", value: 1100 },
    { date: "10 AM", value: 950 },
    { date: "11 AM", value: 780 },
    { date: "12 PM", value: 1200 },
    { date: "1 PM", value: 1050 },
    { date: "2 PM", value: 640 },
    { date: "3 PM", value: 520 },
    { date: "4 PM", value: 480 },
    { date: "5 PM", value: 610 },
    { date: "6 PM", value: 450 },
    { date: "7 PM", value: 320 },
  ],
};

// ─── Helper to get a customer by ID ───────────────────────────────────────

export function getCustomerById(id: string): Customer | undefined {
  return mockCustomers.find((c) => c.id === id);
}
