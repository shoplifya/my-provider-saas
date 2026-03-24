# Architecture Overview

## System Architecture

The Provider SaaS platform follows a **microservices architecture** with clear separation of concerns. The system is designed for multi-tenancy with data isolation.

```
┌─────────────────────────────────────────────────────────────┐
│                        Clients                               │
│  (Web Browser, Mobile App, Third-party APIs)                 │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                    Nginx Reverse Proxy                        │
│              (SSL, Load Balancing, Routing)                   │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                    API Gateway (Node.js)                      │
│     (Authentication, Rate Limiting, Tenant Resolution)       │
└──────┬──────┬──────┬──────┬──────┬──────┬──────┬───────────┘
       │      │      │      │      │      │      │
       ▼      ▼      ▼      ▼      ▼      ▼      ▼
┌──────┐┌─────┐┌──────┐┌───────┐┌────────┐┌─────┐┌──────┐
│ Auth ││Tenant││Payment││Subscr.││Analytics││Domain││Store │
│ Svc  ││ Svc  ││  Svc  ││  Svc  ││   Svc   ││ Svc  ││Catalog│
│(Node)││(Node)││(Node) ││(Node) ││ (Node)  ││(Node)││(Python)│
└──┬───┘└──┬──┘└──┬───┘└──┬───┘└───┬────┘└──┬──┘└──┬───┘
   │       │      │       │        │        │      │
   ▼       ▼      ▼       ▼        ▼        ▼      ▼
┌─────────────────────────────────────────────────────────────┐
│                    Data Layer                                 │
│  ┌──────────┐  ┌─────────┐  ┌───────┐  ┌──────────┐        │
│  │PostgreSQL│  │ MongoDB  │  │ Redis │  │ RabbitMQ │        │
│  │(Relational│  │(Documents│  │(Cache)│  │(Events)  │        │
│  │  Data)   │  │  Data)   │  │       │  │          │        │
│  └──────────┘  └─────────┘  └───────┘  └──────────┘        │
└─────────────────────────────────────────────────────────────┘
```

## Technology Stack

### Backend (Node.js Services)
- **Runtime**: Node.js 18+
- **Language**: TypeScript
- **Framework**: Express.js
- **Package Manager**: pnpm (monorepo workspaces)

### Backend (Python Services)
- **Runtime**: Python 3.11+
- **Framework**: FastAPI
- **Async**: uvicorn + Motor (async MongoDB)

### Databases
- **PostgreSQL 16**: Relational data (users, tenants, payments, subscriptions)
- **MongoDB 7**: Document data (products, categories, orders - flexible schemas)
- **Redis 7**: Caching, session storage, rate limiting

### Message Queue
- **RabbitMQ 3.12**: Event-driven communication between services

### Frontend
- **Architecture**: Micro-frontends (vanilla TypeScript)
- **Build Tool**: Vite
- **Shell App**: Host application with routing and auth

### Infrastructure
- **Containers**: Docker + Docker Compose
- **Orchestration**: Kubernetes
- **Reverse Proxy**: Nginx
- **CI/CD**: GitHub Actions

## Multi-Tenancy Architecture

### Tenant Isolation Strategy
The platform uses a **schema-per-tenant** approach in PostgreSQL:

1. **Public Schema**: Platform-wide tables (tenants, users, plans)
2. **Tenant Schema** (`tenant_{slug}`): Tenant-specific data
3. **Tenant Resolution**: Via `X-Tenant-ID` header, subdomain, or query parameter

### Data Flow
1. Client sends request with tenant identifier
2. API Gateway resolves tenant and adds `X-Tenant-ID` header
3. Service uses tenant ID to route to correct schema/database
4. Response includes only tenant-specific data

## Service Communication

### Synchronous (HTTP)
- Service-to-service calls via internal HTTP
- API Gateway routes external requests

### Asynchronous (RabbitMQ)
- Event-driven communication for non-blocking operations
- Events: `tenant.created`, `order.placed`, `payment.completed`, etc.
- Each service subscribes to relevant events

## Store Types

Each store type provides:
- Pre-configured dashboard widgets
- Type-specific product attributes
- Customized themes
- Tailored analytics

| Store Type | Dashboard Widgets | Theme |
|-----------|-------------------|-------|
| Fashion | Sales, Products, Inventory, Trends | Lookbook-style |
| Restaurant | Orders, Menu, Reservations, Delivery | Menu-focused |
| Hospital | Appointments, Queue, Schedule, Stats | Professional |
| School | Enrollment, Attendance, Courses, Fees | Educational |
| Booking | Bookings, Calendar, Revenue, Reviews | Service-focused |
| Grocery | Sales, Inventory, Expiry, Popular | Catalog-style |
| Electronics | Sales, Warranty, Comparisons, Returns | Tech-focused |
| Pharmacy | Prescriptions, Inventory, Expiry, Sales | Healthcare |
| Real Estate | Listings, Viewings, Pipeline, Market | Property-focused |
| Custom | Sales, Orders, Customers, Revenue | General purpose |
