# Setup Guide

## Prerequisites

- **Node.js** >= 18.0.0
- **pnpm** >= 8.0.0
- **Python** >= 3.11
- **Docker** & **Docker Compose** (for local infrastructure)
- **Git**

## Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/shoplifya/my-provider-saas.git
cd my-provider-saas
```

### 2. Install Node.js Dependencies

```bash
# Install pnpm if not already installed
npm install -g pnpm

# Install all workspace dependencies
pnpm install
```

### 3. Setup Python Services

```bash
# Store Catalog Service
cd services-python/store-catalog-service
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
cd ../..

# AI Service
cd services-python/ai-service
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cd ../..

# Notification & Ads Service
cd services-python/notification-ads-service
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cd ../..
```

### 4. Start Infrastructure (Docker)

```bash
cd infrastructure/docker

# Copy environment variables
cp .env.example .env
# Edit .env with your values

# Start infrastructure services
docker-compose up -d postgres redis mongo rabbitmq

# Wait for services to be healthy
docker-compose ps
```

### 5. Start Services

#### Node.js Services (from project root):
```bash
# Start all Node.js services
pnpm --filter api-gateway run dev &
pnpm --filter auth-service run dev &
pnpm --filter tenant-service run dev &
pnpm --filter payment-service run dev &
pnpm --filter subscription-service run dev &
pnpm --filter analytics-service run dev &
pnpm --filter domain-service run dev &
```

#### Python Services:
```bash
# Store Catalog
cd services-python/store-catalog-service
uvicorn app.main:app --reload --port 8001 &

# AI Service
cd services-python/ai-service
uvicorn app.main:app --reload --port 8002 &

# Notification & Ads
cd services-python/notification-ads-service
uvicorn app.main:app --reload --port 8003 &
```

### 6. Start Frontend

```bash
cd micro-frontends/shell-app
pnpm install
pnpm run dev
```

### 7. Access the Platform

- **Frontend**: http://localhost:5173
- **API Gateway**: http://localhost:3000
- **RabbitMQ Management**: http://localhost:15672

### Python Service Docs (auto-generated):
- **Store Catalog API**: http://localhost:8001/docs
- **AI Service API**: http://localhost:8002/docs
- **Notification & Ads API**: http://localhost:8003/docs

## Full Docker Start

To start everything with Docker:

```bash
cd infrastructure/docker
docker-compose up -d
```

This starts all infrastructure services, Node.js services, and Python services.

## Environment Variables

See `infrastructure/docker/.env.example` for all required environment variables.

Key variables:
| Variable | Description | Default |
|----------|-------------|---------|
| `POSTGRES_HOST` | PostgreSQL host | `localhost` |
| `POSTGRES_DB` | Database name | `provider_saas` |
| `REDIS_HOST` | Redis host | `localhost` |
| `RABBITMQ_URL` | RabbitMQ connection URL | `amqp://localhost:5672` |
| `JWT_SECRET` | JWT signing secret | (required) |
| `OPENAI_API_KEY` | OpenAI API key (for AI service) | (optional) |
| `STRIPE_SECRET_KEY` | Stripe secret key | (optional) |
