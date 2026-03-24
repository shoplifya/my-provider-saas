# My Provider SaaS Platform

A comprehensive multi-tenant SaaS platform built with microservices architecture. Enables tenants to create and manage their own stores (fashion, restaurant, hospital, school, booking, and more) with AI-powered features, social media advertising, analytics, and custom domain support.

## Features

- **Multi-Tenant Architecture**: Schema-per-tenant data isolation in PostgreSQL
- **10 Store Types**: Fashion, Restaurant, Hospital, School, Booking, Grocery, Electronics, Pharmacy, Real Estate, Custom
- **Auto-configured Dashboards**: Each store type gets a tailored dashboard with relevant widgets
- **AI-Powered**: Product recommendations, chatbot, content generation, sentiment analysis, demand forecasting
- **Payment Processing**: Multi-gateway support (Stripe, PayPal, Square)
- **Social Media Ads**: Facebook, Instagram, Google, TikTok, Snapchat ad campaign management
- **Analytics & Pixels**: Event tracking with Facebook Pixel, Google Analytics, TikTok Pixel support
- **Custom Domains**: Domain management with DNS verification and SSL
- **Subscription Plans**: Free, Starter (99 SAR/mo), Pro (299 SAR/mo), Enterprise (999 SAR/mo)
- **Theme System**: Store-type-specific themes for web and mobile
- **Micro-Frontends**: Modular frontend architecture with vanilla TypeScript

## Architecture

```
┌────────────────────────────────────────────────────────┐
│                     Nginx Proxy                         │
└───────────────────────┬────────────────────────────────┘
                        │
┌───────────────────────▼────────────────────────────────┐
│              API Gateway (Node.js)                      │
│      Auth, Rate Limiting, Tenant Resolution             │
└──┬──────┬──────┬──────┬──────┬──────┬──────┬───────────┘
   │      │      │      │      │      │      │
   ▼      ▼      ▼      ▼      ▼      ▼      ▼
 Auth  Tenant Payment Subscr. Analyt. Domain  Store
 Svc    Svc    Svc     Svc     Svc    Svc   Catalog
(Node) (Node) (Node)  (Node)  (Node) (Node) (Python)
                                              │
                                         ┌────┴────┐
                                         │         │
                                       AI Svc  Notif/Ads
                                      (Python) (Python)
```

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend (Node.js) | TypeScript, Express.js, pnpm workspaces |
| Backend (Python) | Python 3.11, FastAPI, Pydantic |
| Databases | PostgreSQL 16, MongoDB 7, Redis 7 |
| Message Queue | RabbitMQ 3.12 |
| Frontend | Vanilla TypeScript, Vite (micro-frontends) |
| Infrastructure | Docker, Kubernetes, Nginx |
| CI/CD | GitHub Actions |

## Project Structure

```
my-provider-saas/
├── packages/                    # Shared packages (@provider/*)
│   ├── types/                   # TypeScript interfaces and enums
│   ├── logger/                  # Structured logging (Winston)
│   ├── config/                  # Environment configuration
│   ├── utils/                   # Utilities (ID gen, crypto, validation)
│   ├── db-client/               # Database connections
│   └── event-bus/               # RabbitMQ event bus
├── services/                    # Node.js microservices
│   ├── api-gateway/             # Request routing & orchestration
│   ├── auth-service/            # JWT auth & user management
│   ├── tenant-service/          # Tenant CRUD & store-type dashboards
│   ├── payment-service/         # Payment gateway integration
│   ├── subscription-service/    # Plans & billing
│   ├── analytics-service/       # Event tracking & pixels
│   └── domain-service/          # Custom domain & DNS
├── services-python/             # Python microservices (FastAPI)
│   ├── store-catalog-service/   # Products, categories, orders
│   ├── ai-service/              # AI features (recommendations, chatbot)
│   └── notification-ads-service/# Notifications & social media ads
├── micro-frontends/             # Frontend apps (vanilla TypeScript)
│   ├── shell-app/               # Host application
│   ├── dashboard-app/           # Dashboard micro-frontend
│   ├── store-builder-app/       # Store creation wizard
│   ├── analytics-app/           # Analytics dashboard
│   └── settings-app/            # Settings management
├── themes/                      # Store themes
│   ├── web-themes/              # Fashion, Restaurant, Hospital, etc.
│   └── mobile-themes/           # Mobile-optimized themes
├── infrastructure/              # DevOps
│   ├── docker/                  # Docker Compose & Dockerfiles
│   ├── kubernetes/              # K8s manifests
│   └── nginx/                   # Nginx configuration
├── docs/                        # Documentation
└── .github/workflows/           # CI/CD pipelines
```

## Quick Start

### Prerequisites
- Node.js >= 18, pnpm >= 8, Python >= 3.11, Docker

### 1. Install Dependencies
```bash
pnpm install
```

### 2. Start Infrastructure
```bash
cd infrastructure/docker
cp .env.example .env
docker-compose up -d postgres redis mongo rabbitmq
```

### 3. Start Services
```bash
# Node.js services
pnpm --filter api-gateway run dev
pnpm --filter auth-service run dev

# Python services
cd services-python/store-catalog-service
uvicorn app.main:app --reload --port 8001
```

### 4. Start Frontend
```bash
cd micro-frontends/shell-app
pnpm run dev
```

See [docs/setup-guide.md](docs/setup-guide.md) for the complete setup guide.

## Documentation

- [Architecture Overview](docs/architecture.md)
- [Setup Guide](docs/setup-guide.md)
- [API Reference](docs/api-reference.md)
- [Development Guide](docs/development-guide.md)
- [Deployment Guide](docs/deployment-guide.md)

## Subscription Plans

| Plan | Products | Orders/mo | Storage | Custom Domain | Price |
|------|----------|-----------|---------|---------------|-------|
| Free | 10 | 50 | 100MB | No | Free |
| Starter | 100 | 500 | 1GB | 1 | 99 SAR/mo |
| Pro | Unlimited | Unlimited | 10GB | 5 | 299 SAR/mo |
| Enterprise | Unlimited | Unlimited | Unlimited | Unlimited | 999 SAR/mo |

## License

Private - All rights reserved.
