# CustomerGraph — Deployment Guide

## Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: CustomerGraph SaaS dashboard"
git branch -M main
git remote add origin https://github.com/pranjal2410719/CustomerGraph.git
git push -u origin main
```

## Step 2: Deploy to Vercel

1. **Connect GitHub repo** to Vercel
2. **Framework preset:** Next.js (auto-detected)
3. **Root directory:** `./`
4. **Build command:** `npm run build`
5. **Output directory:** `.next`

## Step 3: Set Up Aurora PostgreSQL

1. Go to **Vercel Marketplace** → **AWS Databases**
2. Create **Aurora PostgreSQL** instance
3. Copy the connection string to Environment Variables:
   ```
   DATABASE_URL=postgresql://user:password@host:5432/customergraph
   ```
4. Run schema migrations:
   ```bash
   # Using a migration tool or directly
   psql $DATABASE_URL -f context/DATABASE_SCHEMA.sql
   ```

## Step 4: Set Up DynamoDB

1. In Vercel Marketplace, create **DynamoDB** tables
2. Add env vars:
   ```
   AWS_ACCESS_KEY_ID=
   AWS_SECRET_ACCESS_KEY=
   AWS_REGION=us-east-1
   ```
3. Create tables using AWS CLI or SDK:
   - `customergraph-scan-events`
   - `customergraph-loyalty-events`
   - `customergraph-activity-streams`

## Step 5: Environment Variables (Vercel)

```
DATABASE_URL=
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_REGION=us-east-1
DYNAMODB_TABLE_PREFIX=customergraph_
JWT_SECRET=
NEXT_PUBLIC_APP_URL=https://customergraph.vercel.app
```

## Step 6: Deploy & Verify

```bash
# Trigger deployment from Vercel dashboard
# Or push to main branch
```

## Architecture Diagram (for Devpost)

```
┌─────────────────────────────────────────────┐
│           Vercel (Edge Network)              │
│                                              │
│   ┌─────────────────────────────────┐       │
│   │     Next.js Application          │       │
│   │  ┌─────────┐  ┌──────────────┐ │       │
│   │  │ Frontend│  │  API Routes   │ │       │
│   │  │ (React) │  │  (Node.js)    │ │       │
│   │  └─────────┘  └──────┬───────┘ │       │
│   └──────────────────────┼──────────┘       │
└──────────────────────────┼───────────────────┘
                           │
              ┌────────────┴────────────┐
              ▼                         ▼
┌─────────────────────┐   ┌──────────────────────┐
│   Aurora PostgreSQL  │   │      DynamoDB         │
│   (AWS RDS)          │   │   (AWS NoSQL)         │
│                      │   │                       │
│   Structured Data:   │   │   Event Data:         │
│   • Merchants        │   │   • QR Scan Events    │
│   • Customers        │   │   • Loyalty Events    │
│   • Transactions     │   │   • Activity Streams  │
│   • Reviews          │   │                       │
│   • Rewards          │   │                       │
└─────────────────────┘   └──────────────────────┘
```

## Hackathon Submission Checklist

- [ ] GitHub repo is **public**
- [ ] Vercel deployment is **live** with `.vercel.app` URL
- [ ] Aurora PostgreSQL connected via Vercel Marketplace
- [ ] DynamoDB tables created
- [ ] Architecture diagram uploaded to Devpost
- [ ] Storage Configuration screenshot from Vercel
- [ ] Vercel Team ID ready
- [ ] Video demo (2-3 min) showing QR flow
- [ ] GitHub + LinkedIn links in description
- [ ] Hashtag #H0Hackathon in social posts
