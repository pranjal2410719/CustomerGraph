# CustomerGraph — Complete Project Context

## 📋 Overview

**CustomerGraph** is a customer identity and retention platform for **offline businesses**. It transforms anonymous transactions into verified customer relationships using **transaction-linked QR codes**.

**Tagline:** *Turn every receipt into a customer relationship.*

**Hackathon:** H0: Hack the Zero Stack with Vercel v0 and AWS Databases
**Track:** Monetizable B2B

---

## 🎯 Core Value Proposition

| Problem | Solution |
|---------|----------|
| Offline businesses can't identify customers | Transaction-verified QR codes create customer identity |
| No retention mechanism after purchase | QR scan → loyalty points → repeat visits |
| Hard to collect reviews | Verified review collection via QR receipts |
| No customer analytics for offline | Dashboard with LTV, retention, segment analytics |

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────┐
│                  FRONTEND LAYER                      │
│        Next.js (App Router) + Tailwind + shadcn     │
│                                                      │
│  Merchant Dashboard  │  Customer Portal  │  Admin    │
└──────────────────────┴──────────────────┴───────────┘
                    │         │           │
                    ▼         ▼           ▼
┌─────────────────────────────────────────────────────┐
│                   API GATEWAY                        │
│             Next.js API Routes (REST)                │
│                                                      │
│  Auth │ Merchants │ Customers │ Transactions         │
│  QR Service │ Loyalty │ Reviews │ Analytics          │
└───────────────────┬─────────────────────────────────┘
                    │
        ┌───────────┴─────────────┐
        ▼                         ▼
┌──────────────────┐   ┌──────────────────────┐
│ Aurora PostgreSQL │   │      DynamoDB        │
│ (Structured Data) │   │   (Event Data)       │
│                   │   │                      │
│ • Merchants       │   │ • QR ScanEvents      │
│ • Customers       │   │ • Loyalty Events     │
│ • Transactions    │   │ • Activity Streams   │
│ • Reviews         │   │ • Engagement Events  │
│ • Rewards         │   │ • Notification Events│
└──────────────────┘   └──────────────────────┘
```

---

## 🔄 Core User Flow

```
1. Merchant creates a transaction
2. System generates a signed QR code
3. QR printed on customer receipt
4. Customer scans QR with phone
5. System validates QR (JWT + anti-replay)
6. Customer identified (new or returning)
7. Loyalty points awarded
8. Analytics updated in real-time
9. Merchant dashboard refreshed
```

---

## 📂 Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout (Inter font, global styles)
│   ├── page.tsx                # Redirects to /dashboard
│   ├── globals.css             # Tailwind v4 + custom design tokens
│   ├── (dashboard)/
│   │   ├── layout.tsx          # Dashboard shell wrapper
│   │   ├── dashboard/page.tsx  # Home dashboard
│   │   ├── customers/page.tsx  # Customer management
│   │   ├── transactions/page.tsx # Transaction history
│   │   ├── qr-center/page.tsx   # QR generation & management
│   │   ├── loyalty/page.tsx     # Rewards & campaigns
│   │   ├── reviews/page.tsx     # Review management
│   │   ├── analytics/page.tsx   # Business intelligence
│   │   └── settings/page.tsx   # Merchant settings
│   └── api/
│       ├── dashboard/route.ts  # Dashboard metrics
│       ├── customers/route.ts  # Customer CRUD
│       ├── customers/[id]/route.ts # Customer detail
│       ├── transactions/route.ts # Transaction CRUD
│       ├── qr/generate/route.ts  # QR generation
│       ├── qr/validate/route.ts   # QR validation
│       ├── qr/scans/route.ts      # Scan events
│       ├── loyalty/rewards/route.ts # Rewards
│       ├── reviews/route.ts     # Reviews CRUD
│       └── README.md           # API docs
├── components/
│   ├── layout/
│   │   ├── sidebar.tsx         # Navigation sidebar
│   │   ├── topbar.tsx          # Top navigation bar
│   │   └── dashboard-shell.tsx # Main layout shell
│   ├── ui/                     # Reusable UI primitives
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   └── badge.tsx
│   ├── dashboard/              # Dashboard-specific components
│   │   ├── kpi-grid.tsx
│   │   ├── charts-grid.tsx
│   │   └── activity-feed.tsx
│   └── ... (other feature components)
├── lib/
│   ├── types.ts                # All TypeScript type definitions
│   ├── mock-data.ts            # Realistic mock data
│   └── utils.ts                # Utility functions
└── hooks/                      # Custom React hooks (future)
```

---

## 🗄️ Database Schema

### Aurora PostgreSQL (Relational Data)

```sql
-- Merchants
CREATE TABLE merchants (
  id UUID PRIMARY KEY,
  name VARCHAR(255),
  email VARCHAR(255) UNIQUE,
  business_name VARCHAR(255),
  business_type VARCHAR(50),
  subscription_tier VARCHAR(50),
  settings JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Locations
CREATE TABLE locations (
  id UUID PRIMARY KEY,
  merchant_id UUID REFERENCES merchants(id),
  name VARCHAR(255),
  address TEXT,
  city VARCHAR(100),
  state VARCHAR(50),
  zip VARCHAR(20),
  is_active BOOLEAN DEFAULT true,
  open_time TIME,
  close_time TIME
);

-- Customers
CREATE TABLE customers (
  id UUID PRIMARY KEY,
  merchant_id UUID REFERENCES merchants(id),
  name VARCHAR(255),
  email VARCHAR(255),
  phone VARCHAR(50),
  total_visits INT DEFAULT 0,
  total_spent DECIMAL(10,2) DEFAULT 0,
  loyalty_points INT DEFAULT 0,
  loyalty_tier VARCHAR(20) DEFAULT 'bronze',
  source VARCHAR(20),
  segment VARCHAR(20),
  tags TEXT[],
  created_at TIMESTAMP DEFAULT NOW()
);

-- Transactions
CREATE TABLE transactions (
  id UUID PRIMARY KEY,
  merchant_id UUID REFERENCES merchants(id),
  customer_id UUID REFERENCES customers(id),
  location_id UUID REFERENCES locations(id),
  amount DECIMAL(10,2),
  tax DECIMAL(10,2),
  total DECIMAL(10,2),
  items JSONB,
  payment_method VARCHAR(50),
  status VARCHAR(20) DEFAULT 'completed',
  qr_code_id UUID,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Reviews
CREATE TABLE reviews (
  id UUID PRIMARY KEY,
  merchant_id UUID REFERENCES merchants(id),
  customer_id UUID REFERENCES customers(id),
  transaction_id UUID REFERENCES transactions(id),
  rating INT CHECK (rating >= 1 AND rating <= 5),
  title TEXT,
  content TEXT,
  response TEXT,
  status VARCHAR(20) DEFAULT 'pending',
  is_verified BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Rewards
CREATE TABLE rewards (
  id UUID PRIMARY KEY,
  merchant_id UUID REFERENCES merchants(id),
  name VARCHAR(255),
  description TEXT,
  points_cost INT,
  type VARCHAR(50),
  is_active BOOLEAN DEFAULT true,
  max_redemptions INT,
  current_redemptions INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Loyalty Campaigns
CREATE TABLE loyalty_campaigns (
  id UUID PRIMARY KEY,
  merchant_id UUID REFERENCES merchants(id),
  name VARCHAR(255),
  type VARCHAR(50),
  points_multiplier DECIMAL(5,2) DEFAULT 1,
  start_date TIMESTAMP,
  end_date TIMESTAMP,
  is_active BOOLEAN DEFAULT true,
  conditions JSONB
);
```

### DynamoDB (Event Data)

| Table | Partition Key | Sort Key | Purpose |
|-------|--------------|----------|---------|
| `QRScanEvents` | `merchantId` | `timestamp` | Track every QR scan with device info |
| `LoyaltyEvents` | `customerId` | `timestamp` | Points earned & redeemed |
| `ActivityStreams` | `merchantId` | `timestamp` | Real-time activity feed |
| `ReviewEvents` | `merchantId` | `timestamp` | Review submissions |
| `EngagementEvents` | `customerId` | `timestamp` | Customer engagement tracking |

---

## 🌐 API Contracts

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dashboard` | Dashboard metrics |
| GET | `/api/customers` | List customers (search, filter, paginate) |
| POST | `/api/customers` | Create customer |
| GET | `/api/customers/:id` | Get customer details |
| PATCH | `/api/customers/:id` | Update customer |
| GET | `/api/transactions` | List transactions |
| POST | `/api/transactions` | Create transaction |
| POST | `/api/qr/generate` | Generate QR for transaction |
| POST | `/api/qr/validate` | Validate scanned QR |
| GET | `/api/qr/scans` | Get scan events |
| GET | `/api/loyalty/rewards` | List active rewards |
| GET | `/api/reviews` | List reviews |
| POST | `/api/reviews` | Submit review |

---

## 🎨 Design System

- **Theme:** Dark-only, Stripe + Linear + Vercel inspired
- **Colors:** Indigo brand (#6366f1), dark surfaces, green success
- **Typography:** Inter font, tight tracking, premium spacing
- **Components:** shadcn/ui style primitives (custom)
- **Charts:** Recharts with custom dark theme
- **Icons:** Lucide React

## 🔐 Security Architecture

```
Authentication    → JWT-based session management
Authorization     → Role-based (owner, admin, manager, staff)
QR Security       → Signed JWT tokens, anti-replay, one-time scan
Fraud Detection   → Scan velocity, geolocation, device fingerprint
Data Protection   → Encrypted at rest, HTTPS in transit
Secrets           → AWS Secrets Manager (production)
```

---

## 📈 Analytics Dimensions

| Dimension | Metrics | Data Source |
|-----------|---------|-------------|
| Revenue | Total, trend, by location, by hour | Aurora PostgreSQL |
| Customers | Total, new, returning, segments, LTV | Aurora + DynamoDB |
| Retention | Rate, trend, cohorts, churn analysis | Aurora + DynamoDB |
| QR | Scans, unique users, conversion rate, fraud | DynamoDB |
| Reviews | Count, average rating, response rate | Aurora PostgreSQL |
| Loyalty | Points issued, redeemed, campaign performance | Aurora + DynamoDB |

---

## 🚀 Deployment Architecture (Production)

```
Vercel (Frontend + API Routes)
    │
    ├── Aurora PostgreSQL (AWS RDS)
    │     └── Vercel Marketplace Integration
    │
    └── DynamoDB (AWS)
          └── Vercel Marketplace Integration
```

### Environment Variables Needed
```
DATABASE_URL=postgres://... (Aurora PostgreSQL)
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_REGION=us-east-1
DYNAMODB_TABLE_PREFIX=customergraph_
JWT_SECRET=
NEXT_PUBLIC_APP_URL=
```

---

## 🏃 Build Order (from scratch)

### ✅ Phase 1: Foundation
- [x] Next.js + TypeScript + Tailwind CSS
- [x] Dark theme / design system
- [x] Sidebar + Topbar + Layout shell
- [x] Mock data layer & types

### ✅ Phase 2: Dashboard
- [x] KPI Cards (Revenue, Customers, Retention, QR Scans, Reviews)
- [x] Charts (Revenue, Retention, QR activity, Loyalty)
- [x] Activity feed

### ✅ Phase 3: Customers
- [x] Customer table with search
- [x] Filter, sort, pagination UI
- [x] Tier & segment badges

### ✅ Phase 4: Transactions
- [x] Transaction list
- [x] Create transaction UI
- [x] Status badges & payment methods

### ✅ Phase 5: QR Center ⭐ (Your Moat)
- [x] QR generation UI
- [x] QR code preview
- [x] Security features display
- [x] Scan events tracking
- [x] QR analytics

### ✅ Phase 6: Loyalty
- [x] Rewards catalog
- [x] Campaign management
- [x] Points rules display
- [x] Redemption tracking

### ✅ Phase 7: Reviews
- [x] Review list with filtering
- [x] Star ratings
- [x] Response management
- [x] Verified purchase badges

### ✅ Phase 8: Analytics
- [x] Retention rate
- [x] Customer lifetime value
- [x] Segment distribution (pie chart)
- [x] Acquisition channels
- [x] Revenue by location

### ✅ Phase 9: Settings
- [x] Business profile
- [x] Locations management
- [x] Team members
- [x] Billing & plans
- [x] API keys
- [x] Notification preferences
- [x] Security settings

### 🟡 Phase 10: API Gateway
- [x] RESTful API routes
- [x] Service isolation pattern
- [x] QR generation + validation endpoints
- [x] Customer CRUD endpoints
- [x] Dashboard metrics endpoint

### 🔴 Phase 11: AWS Integration
- [x] Architecture designed
- [ ] Aurora PostgreSQL connection
- [ ] DynamoDB table creation
- [ ] Vercel deployment
- [ ] Environment variables setup

### 🔴 Phase 12: Deployment
- [ ] Deploy to Vercel
- [ ] Connect AWS databases
- [ ] Set up environment variables
- [ ] Configure Vercel Marketplace integrations
- [ ] Test end-to-end flow

---

## 🧠 Why This Wins Hackathons

1. **Real Problem** — Offline businesses have zero customer identity. This is a real, painful problem.
2. **Dual Database Architecture** — Aurora PostgreSQL + DynamoDB shows deliberate engineering decisions.
3. **Working Prototype** — Not a landing page. A fully functional dashboard with mock data.
4. **QR System is Unique** — Transaction-verified QR codes with security features is the moat.
5. **Business Model** — Clear SaaS subscription tier (Free → Starter → Growth → Enterprise).
6. **Scalability** — Event-driven architecture scales from 1 to 10,000 merchants.
7. **Judges Can Demo** — Every page tells a story. Dashboard → Customers → QR → Loyalty → Analytics.

---

## 📝 Technical Notes

- **All mock data** is realistic and interconnected (customers have transactions, QR codes, reviews)
- **TypeScript** throughout — strict mode, no `any` types
- **Components** are modular and reusable
- **API routes** follow the service isolation pattern — each route is a mini service
- **No external state management** needed — server components + React state is sufficient for MVP
- **Ready for real DB** — swap mock data with DB calls, everything else stays the same
