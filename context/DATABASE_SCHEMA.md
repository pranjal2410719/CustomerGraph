# CustomerGraph — Database Schema

## Aurora PostgreSQL — Complete Schema

```sql
-- ─────────────────────────────────────────────
-- CUSTOMERGRAPH DATABASE SCHEMA
-- Aurora PostgreSQL
-- ─────────────────────────────────────────────

-- Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ─────────────────────────────────────────────
-- ENUMS
-- ─────────────────────────────────────────────
CREATE TYPE business_type AS ENUM ('restaurant', 'cafe', 'retail', 'salon', 'bakery', 'gym', 'bar', 'other');
CREATE TYPE subscription_tier AS ENUM ('free', 'starter', 'growth', 'enterprise');
CREATE TYPE team_role AS ENUM ('owner', 'admin', 'manager', 'staff');
CREATE TYPE loyalty_tier AS ENUM ('bronze', 'silver', 'gold', 'platinum');
CREATE TYPE customer_source AS ENUM ('qr_scan', 'manual', 'import', 'walk_in');
CREATE TYPE customer_segment AS ENUM ('new', 'returning', 'frequent', 'vip', 'at_risk', 'churned');
CREATE TYPE transaction_status AS ENUM ('completed', 'refunded', 'pending', 'cancelled');
CREATE TYPE payment_method AS ENUM ('cash', 'card', 'digital_wallet', 'other');
CREATE TYPE review_status AS ENUM ('pending', 'approved', 'rejected', 'flagged');
CREATE TYPE reward_type AS ENUM ('discount', 'free_item', 'cashback', 'vip_access', 'custom');
CREATE TYPE campaign_type AS ENUM ('bonus_points', 'double_points', 'limited_reward', 'referral');
CREATE TYPE qr_status AS ENUM ('active', 'expired', 'scanned', 'revoked');

-- ─────────────────────────────────────────────
-- TABLES
-- ─────────────────────────────────────────────

-- Merchants (Business Accounts)
CREATE TABLE merchants (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  phone VARCHAR(50),
  avatar_url TEXT,
  business_name VARCHAR(255) NOT NULL,
  business_type business_type NOT NULL DEFAULT 'other',
  logo_url TEXT,
  website TEXT,
  subscription_tier subscription_tier NOT NULL DEFAULT 'free',
  settings JSONB DEFAULT '{}',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_merchants_email ON merchants(email);
CREATE INDEX idx_merchants_subscription ON merchants(subscription_tier);

-- Locations (Merchant Branches)
CREATE TABLE locations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  merchant_id UUID NOT NULL REFERENCES merchants(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  address TEXT NOT NULL,
  city VARCHAR(100) NOT NULL,
  state VARCHAR(50) NOT NULL,
  zip VARCHAR(20) NOT NULL,
  phone VARCHAR(50),
  email VARCHAR(255),
  is_active BOOLEAN DEFAULT true,
  open_time TIME,
  close_time TIME,
  timezone VARCHAR(50) DEFAULT 'America/New_York',
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_locations_merchant ON locations(merchant_id);
CREATE INDEX idx_locations_city ON locations(city);

-- Team Members (Merchant Staff)
CREATE TABLE team_members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  merchant_id UUID NOT NULL REFERENCES merchants(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  role team_role NOT NULL DEFAULT 'staff',
  avatar_url TEXT,
  is_active BOOLEAN DEFAULT true,
  last_login_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_team_members_merchant ON team_members(merchant_id);

-- Customers
CREATE TABLE customers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  merchant_id UUID NOT NULL REFERENCES merchants(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  phone VARCHAR(50),
  avatar_url TEXT,
  total_visits INT NOT NULL DEFAULT 0,
  total_spent DECIMAL(12,2) NOT NULL DEFAULT 0,
  average_order_value DECIMAL(10,2) NOT NULL DEFAULT 0,
  loyalty_points INT NOT NULL DEFAULT 0,
  loyalty_tier loyalty_tier NOT NULL DEFAULT 'bronze',
  preferred_location_id UUID REFERENCES locations(id),
  source customer_source NOT NULL DEFAULT 'walk_in',
  segment customer_segment NOT NULL DEFAULT 'new',
  tags TEXT[] DEFAULT '{}',
  notes TEXT,
  is_verified BOOLEAN DEFAULT false,
  review_count INT DEFAULT 0,
  first_visit_at TIMESTAMPTZ,
  last_visit_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_customers_merchant ON customers(merchant_id);
CREATE INDEX idx_customers_email ON customers(email);
CREATE INDEX idx_customers_segment ON customers(segment);
CREATE INDEX idx_customers_tier ON customers(loyalty_tier);
CREATE INDEX idx_customers_last_visit ON customers(last_visit_at);

-- Transactions
CREATE TABLE transactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  merchant_id UUID NOT NULL REFERENCES merchants(id) ON DELETE CASCADE,
  customer_id UUID REFERENCES customers(id),
  location_id UUID REFERENCES locations(id),
  total_amount DECIMAL(12,2) NOT NULL,
  subtotal DECIMAL(12,2) NOT NULL,
  tax DECIMAL(10,2) DEFAULT 0,
  tip DECIMAL(10,2) DEFAULT 0,
  items JSONB NOT NULL DEFAULT '[]',
  payment_method payment_method NOT NULL DEFAULT 'card',
  status transaction_status NOT NULL DEFAULT 'completed',
  qr_code_id UUID,
  receipt_url TEXT,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_transactions_merchant ON transactions(merchant_id);
CREATE INDEX idx_transactions_customer ON transactions(customer_id);
CREATE INDEX idx_transactions_created ON transactions(created_at DESC);
CREATE INDEX idx_transactions_qr ON transactions(qr_code_id);

-- QR Codes
CREATE TABLE qr_codes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  merchant_id UUID NOT NULL REFERENCES merchants(id) ON DELETE CASCADE,
  transaction_id UUID NOT NULL REFERENCES transactions(id) ON DELETE CASCADE,
  customer_id UUID REFERENCES customers(id),
  token_hash VARCHAR(255) NOT NULL,
  status qr_status NOT NULL DEFAULT 'active',
  expires_at TIMESTAMPTZ NOT NULL,
  scanned_at TIMESTAMPTZ,
  scan_count INT DEFAULT 0,
  reward_id UUID,
  reward_claimed BOOLEAN DEFAULT false,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_qr_codes_merchant ON qr_codes(merchant_id);
CREATE INDEX idx_qr_codes_transaction ON qr_codes(transaction_id);
CREATE INDEX idx_qr_codes_status ON qr_codes(status);
CREATE INDEX idx_qr_codes_expires ON qr_codes(expires_at);

-- Rewards
CREATE TABLE rewards (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  merchant_id UUID NOT NULL REFERENCES merchants(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  points_cost INT NOT NULL,
  type reward_type NOT NULL DEFAULT 'free_item',
  monetary_value DECIMAL(10,2),
  image_url TEXT,
  is_active BOOLEAN DEFAULT true,
  max_redemptions INT,
  current_redemptions INT DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_rewards_merchant ON rewards(merchant_id);

-- Loyalty Campaigns
CREATE TABLE loyalty_campaigns (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  merchant_id UUID NOT NULL REFERENCES merchants(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  type campaign_type NOT NULL,
  points_multiplier DECIMAL(5,2) DEFAULT 1.00,
  start_date TIMESTAMPTZ NOT NULL,
  end_date TIMESTAMPTZ,
  is_active BOOLEAN DEFAULT true,
  conditions JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_campaigns_merchant ON loyalty_campaigns(merchant_id);

-- Redemption Log
CREATE TABLE redemption_log (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  reward_id UUID NOT NULL REFERENCES rewards(id),
  merchant_id UUID NOT NULL REFERENCES merchants(id),
  points_spent INT NOT NULL,
  status VARCHAR(20) DEFAULT 'completed',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_redemptions_customer ON redemption_log(customer_id);

-- Reviews
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  merchant_id UUID NOT NULL REFERENCES merchants(id) ON DELETE CASCADE,
  customer_id UUID NOT NULL REFERENCES customers(id),
  transaction_id UUID REFERENCES transactions(id),
  location_id UUID REFERENCES locations(id),
  rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
  title TEXT,
  content TEXT NOT NULL,
  response TEXT,
  responded_at TIMESTAMPTZ,
  status review_status NOT NULL DEFAULT 'pending',
  is_verified BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_reviews_merchant ON reviews(merchant_id);
CREATE INDEX idx_reviews_status ON reviews(status);
CREATE INDEX idx_reviews_rating ON reviews(rating);

-- ─────────────────────────────────────────────
-- VIEWS (Analytics)
-- ─────────────────────────────────────────────

-- Customer Retention View
CREATE VIEW customer_retention AS
SELECT
  merchant_id,
  DATE_TRUNC('month', first_visit_at) AS cohort_month,
  COUNT(*) AS total_customers,
  SUM(CASE WHEN last_visit_at >= NOW() - INTERVAL '30 days' THEN 1 ELSE 0 END) AS active_customers,
  ROUND(
    SUM(CASE WHEN last_visit_at >= NOW() - INTERVAL '30 days' THEN 1 ELSE 0 END)::DECIMAL
    / NULLIF(COUNT(*), 0) * 100, 1
  ) AS retention_rate
FROM customers
GROUP BY merchant_id, DATE_TRUNC('month', first_visit_at);

-- Merchant Dashboard View
CREATE VIEW merchant_dashboard AS
SELECT
  m.id AS merchant_id,
  COUNT(DISTINCT c.id) AS total_customers,
  COUNT(DISTINCT t.id) AS total_transactions,
  COALESCE(SUM(t.total_amount), 0) AS total_revenue,
  ROUND(AVG(t.total_amount), 2) AS avg_transaction_value,
  COUNT(DISTINCT r.id) AS total_reviews,
  ROUND(AVG(r.rating), 2) AS avg_rating,
  (SELECT COUNT(*) FROM qr_codes q WHERE q.merchant_id = m.id) AS total_qr_codes,
  (SELECT COUNT(*) FROM qr_codes q WHERE q.merchant_id = m.id AND q.status = 'scanned') AS scanned_qr_codes
FROM merchants m
LEFT JOIN customers c ON c.merchant_id = m.id
LEFT JOIN transactions t ON t.merchant_id = m.id
LEFT JOIN reviews r ON r.merchant_id = m.id
GROUP BY m.id;

-- ─────────────────────────────────────────────
── TRIGGERS
-- ─────────────────────────────────────────────

-- Update customer totals on new transaction
CREATE OR REPLACE FUNCTION update_customer_totals()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE customers
  SET
    total_visits = total_visits + 1,
    total_spent = total_spent + NEW.total_amount,
    average_order_value = total_spent / NULLIF(total_visits, 0),
    last_visit_at = NEW.created_at,
    loyalty_points = loyalty_points + FLOOR(NEW.total_amount / 10) * 10
  WHERE id = NEW.customer_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER after_transaction_insert
  AFTER INSERT ON transactions
  FOR EACH ROW
  WHEN (NEW.customer_id IS NOT NULL)
  EXECUTE FUNCTION update_customer_totals();
```

## DynamoDB — Table Schema

### QRScanEvents
```
PK: merchantId#<id>
SK: ts#<ISO timestamp>

Attributes:
  qrCodeId: String
  customerId: String (nullable)
  deviceType: String
  ipAddress: String
  location: Map (lat, lng)
  isValid: Boolean
  fraudScore: Number
  ttl: Number (epoch)

GSI: qrCodeId-index
  PK: qrCodeId
  SK: timestamp
```

### LoyaltyEvents
```
PK: customerId#<id>
SK: ts#<ISO timestamp>

Attributes:
  merchantId: String
  eventType: String (earned | redeemed | bonus)
  points: Number
  balance: Number
  source: String (transaction | campaign | referral)
  referenceId: String

GSI: merchantId-index
  PK: merchantId
  SK: timestamp
```

### ActivityStreams
```
PK: merchantId#<id>
SK: ts#<ISO timestamp>

Attributes:
  eventType: String
  customerId: String
  customerName: String
  description: String
  metadata: Map

TTL: 30 days from creation
```

## Why Dual Database?

| Criterion | Aurora PostgreSQL | DynamoDB |
|-----------|------------------|----------|
| Data model | Relational (customers, transactions) | Key-value (events, streams) |
| Consistency | Strong consistency | Eventual consistency |
| Queries | Complex joins, aggregations | Single-table access patterns |
| Scale | Vertical + read replicas | Horizontal, infinite scale |
| Best for | Business records, reports | High-velocity event ingestion |
| Latency | 1-10ms (cached) | Single-digit ms at any scale |
