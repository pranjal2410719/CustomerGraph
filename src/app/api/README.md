# CustomerGraph API Gateway

This directory implements the **API Gateway pattern** for CustomerGraph.

## Architecture

```
Client (Next.js Frontend)
    │
    ▼
API Gateway (Next.js API Routes)
    │
    ├── /api/auth/*        → Auth Service
    ├── /api/merchants/*   → Merchant Service
    ├── /api/customers/*   → Customer Service
    ├── /api/transactions/* → Transaction Service
    ├── /api/qr/*          → QR Service
    ├── /api/loyalty/*     → Loyalty Service
    ├── /api/reviews/*     → Review Service
    └── /api/analytics/*   → Analytics Service
    │
    ├── Aurora PostgreSQL (Relational Data)
    └── DynamoDB (Event Data)
```

## Service Isolation

Each service is isolated in its own directory with:
- Route handlers
- Service logic
- Data access layer
- Validation schemas

## Future Migration

When scaling beyond Next.js API Routes:
1. Extract each service into a standalone Lambda function
2. Use API Gateway + VPC Links for routing
3. Maintain the same contract/interface
