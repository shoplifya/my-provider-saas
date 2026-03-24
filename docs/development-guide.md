# Development Guide

## Project Structure

```
my-provider-saas/
├── packages/                    # Shared packages (@provider/*)
│   ├── types/                   # TypeScript interfaces and enums
│   ├── logger/                  # Winston-based structured logging
│   ├── config/                  # Environment configuration
│   ├── utils/                   # Shared utilities
│   ├── db-client/               # Database connections
│   └── event-bus/               # RabbitMQ event bus
├── services/                    # Node.js microservices
│   ├── api-gateway/             # Request routing and orchestration
│   ├── auth-service/            # JWT authentication
│   ├── tenant-service/          # Tenant management
│   ├── payment-service/         # Payment processing
│   ├── subscription-service/    # Subscription plans
│   ├── analytics-service/       # Event tracking
│   └── domain-service/          # Custom domains
├── services-python/             # Python microservices
│   ├── store-catalog-service/   # Product catalog (FastAPI)
│   ├── ai-service/              # AI features (FastAPI)
│   └── notification-ads-service/# Notifications & ads (FastAPI)
├── micro-frontends/             # Frontend apps
│   ├── shell-app/               # Host application
│   ├── dashboard-app/           # Dashboard micro-frontend
│   ├── store-builder-app/       # Store creation
│   ├── analytics-app/           # Analytics dashboard
│   └── settings-app/            # Settings management
├── themes/                      # Store themes
│   ├── web-themes/              # Web themes by store type
│   └── mobile-themes/           # Mobile themes
├── infrastructure/              # DevOps configuration
│   ├── docker/                  # Docker files
│   ├── kubernetes/              # K8s manifests
│   └── nginx/                   # Nginx config
├── docs/                        # Documentation
└── .github/                     # CI/CD workflows
```

## Adding a New Node.js Service

1. Create the service directory:
```bash
mkdir -p services/my-service/src/{controllers,routes,middleware}
```

2. Create `package.json`:
```json
{
  "name": "my-service",
  "version": "1.0.0",
  "scripts": {
    "dev": "ts-node-dev --respawn src/index.ts",
    "build": "tsc",
    "start": "node dist/index.js"
  },
  "dependencies": {
    "@provider/config": "workspace:*",
    "@provider/logger": "workspace:*",
    "@provider/types": "workspace:*",
    "express": "^4.18.2"
  }
}
```

3. Use shared packages:
```typescript
import { createLogger } from '@provider/logger';
import { loadConfig } from '@provider/config';
import type { Tenant, StoreType } from '@provider/types';

const logger = createLogger('my-service');
const config = loadConfig();
```

4. Register routes in API Gateway (`services/api-gateway/src/routes/proxy.ts`)

## Adding a New Python Service

1. Create the service directory:
```bash
mkdir -p services-python/my-service/app/{api,core,models,services}
```

2. Create `requirements.txt` and `Dockerfile`

3. Create FastAPI app:
```python
from fastapi import FastAPI
app = FastAPI(title="My Service")
```

4. Register the proxy route in API Gateway

## Coding Standards

### TypeScript
- Strict mode enabled
- Use interfaces over types for objects
- Use enums for fixed sets of values
- All functions must have explicit return types
- Use `async/await` over callbacks

### Python
- Follow PEP 8
- Use type hints for all function parameters and returns
- Use Pydantic for request/response validation
- Use async/await for I/O operations

### Git Workflow
- Branch from `develop` for features
- Use conventional commits: `feat:`, `fix:`, `docs:`, `refactor:`
- Create PR to `develop`, then merge to `main` for releases

## Inter-Service Communication

### HTTP (Synchronous)
```typescript
// Call another service
const response = await fetch('http://auth-service:3001/api/v1/users', {
  headers: { 'X-Tenant-ID': tenantId }
});
```

### Events (Asynchronous)
```typescript
import { EventBus } from '@provider/event-bus';

const eventBus = new EventBus('amqp://rabbitmq:5672');

// Publish
await eventBus.publish('order.placed', { orderId, tenantId, amount });

// Subscribe
await eventBus.subscribe('order.placed', async (data) => {
  // Handle event
});
```

## Testing

```bash
# Run all tests
pnpm run test

# Run tests for a specific service
pnpm --filter auth-service run test

# Python service tests
cd services-python/store-catalog-service
pytest
```
