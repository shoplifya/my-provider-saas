# API Reference

## Base URL

All API requests go through the API Gateway:
```
http://localhost:3000/api/v1
```

## Authentication

All authenticated endpoints require a Bearer token:
```
Authorization: Bearer <access_token>
```

Most endpoints also require a tenant identifier:
```
X-Tenant-ID: <tenant_id>
```

---

## Auth Service (`/api/v1/auth`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/register` | Register a new user | No |
| POST | `/login` | Login with email/password | No |
| POST | `/refresh-token` | Refresh access token | No |
| GET | `/profile` | Get current user profile | Yes |
| PUT | `/profile` | Update user profile | Yes |
| POST | `/change-password` | Change password | Yes |
| POST | `/forgot-password` | Request password reset | No |
| POST | `/reset-password` | Reset password with token | No |
| POST | `/logout` | Logout (invalidate token) | Yes |

### Register
```json
POST /api/v1/auth/register
{
  "email": "user@example.com",
  "password": "securePassword123",
  "firstName": "Ahmed",
  "lastName": "Ali",
  "tenantId": "tenant_uuid"
}
```

### Login
```json
POST /api/v1/auth/login
{
  "email": "user@example.com",
  "password": "securePassword123"
}

Response:
{
  "success": true,
  "data": {
    "accessToken": "eyJhbG...",
    "refreshToken": "eyJhbG...",
    "user": { "id": "...", "email": "...", "role": "admin" }
  }
}
```

---

## Tenant Service (`/api/v1/tenants`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/` | Create a new tenant | Yes (super_admin) |
| GET | `/` | List all tenants | Yes (super_admin) |
| GET | `/:id` | Get tenant details | Yes |
| PUT | `/:id` | Update tenant | Yes (admin) |
| DELETE | `/:id` | Delete tenant | Yes (super_admin) |
| GET | `/:id/dashboard` | Get dashboard config | Yes |
| PUT | `/:id/settings` | Update settings | Yes (admin) |
| PUT | `/:id/branding` | Update branding | Yes (admin) |

---

## Payment Service (`/api/v1/payments`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/process` | Process a payment | Yes |
| POST | `/refund` | Refund a payment | Yes (admin) |
| GET | `/` | List payments | Yes |
| GET | `/:id` | Get payment details | Yes |
| POST | `/gateways` | Configure payment gateway | Yes (admin) |
| GET | `/gateways` | List gateway configurations | Yes |
| POST | `/webhooks/:gateway` | Payment webhook handler | No |

---

## Subscription Service (`/api/v1/subscriptions`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/plans` | List available plans | No |
| GET | `/plans/:id` | Get plan details | No |
| POST | `/` | Create subscription | Yes |
| GET | `/:id` | Get subscription details | Yes |
| POST | `/:id/cancel` | Cancel subscription | Yes |
| POST | `/:id/upgrade` | Upgrade plan | Yes |
| POST | `/:id/addons` | Add/remove addons | Yes |

---

## Store Catalog Service (`/api/v1/products`, `/api/v1/categories`, `/api/v1/orders`)

### Products

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/products` | Create product | Yes |
| GET | `/products` | List products (paginated) | Yes |
| GET | `/products/:id` | Get product | Yes |
| PUT | `/products/:id` | Update product | Yes |
| DELETE | `/products/:id` | Delete product | Yes |

### Categories

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/categories` | Create category | Yes |
| GET | `/categories` | List categories (tree) | Yes |
| PUT | `/categories/:id` | Update category | Yes |
| DELETE | `/categories/:id` | Delete category | Yes |

### Orders

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/orders` | Create order | Yes |
| GET | `/orders` | List orders | Yes |
| GET | `/orders/:id` | Get order | Yes |
| PUT | `/orders/:id/status` | Update status | Yes |
| POST | `/orders/:id/cancel` | Cancel order | Yes |

---

## AI Service (`/api/v1/ai`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/recommendations` | Get product recommendations | Yes |
| POST | `/recommendations/train` | Trigger model training | Yes |
| POST | `/chat` | Send chatbot message | Yes |
| GET | `/chat/sessions` | List chat sessions | Yes |
| POST | `/content/generate` | Generate AI content | Yes |
| POST | `/content/translate` | Translate content | Yes |
| POST | `/analysis/sentiment` | Analyze sentiment | Yes |
| POST | `/analysis/price-optimization` | Price suggestions | Yes |
| POST | `/analysis/demand-forecast` | Demand forecast | Yes |

---

## Analytics Service (`/api/v1/analytics`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/events` | Track an event | Yes |
| GET | `/summary` | Get analytics summary | Yes |
| POST | `/pixels` | Configure tracking pixel | Yes |
| GET | `/pixels` | List configured pixels | Yes |
| DELETE | `/pixels/:id` | Remove pixel | Yes |

---

## Domain Service (`/api/v1/domains`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/` | Add custom domain | Yes |
| GET | `/` | List domains | Yes |
| GET | `/:id` | Get domain details | Yes |
| POST | `/:id/verify` | Verify domain DNS | Yes |
| DELETE | `/:id` | Remove domain | Yes |
| GET | `/:id/ssl` | Check SSL status | Yes |

---

## Notification & Ads Service

### Notifications (`/api/v1/notifications`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/send` | Send notification | Yes |
| GET | `/` | List notifications | Yes |
| GET | `/:id` | Get notification | Yes |

### Ads (`/api/v1/ads`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/` | Create ad campaign | Yes |
| GET | `/` | List campaigns | Yes |
| GET | `/:id` | Get campaign details | Yes |
| PUT | `/:id` | Update campaign | Yes |
| POST | `/:id/publish` | Submit for review | Yes |
| POST | `/:id/pause` | Pause campaign | Yes |
| GET | `/:id/performance` | Get performance metrics | Yes |

### Templates (`/api/v1/notifications/templates`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/` | Create template | Yes |
| GET | `/` | List templates | Yes |
| PUT | `/:id` | Update template | Yes |
| DELETE | `/:id` | Delete template | Yes |
