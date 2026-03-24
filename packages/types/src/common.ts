/**
 * Common types shared across all services.
 */

/** Standard API response wrapper */
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: ApiError;
  meta?: PaginationMeta;
}

/** API error structure */
export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
  statusCode: number;
}

/** Pagination metadata */
export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

/** Pagination query parameters */
export interface PaginationQuery {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

/** Base entity with common fields */
export interface BaseEntity {
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

/** Soft-deletable entity */
export interface SoftDeletableEntity extends BaseEntity {
  deletedAt?: Date;
  isDeleted: boolean;
}

/** Audit log entry */
export interface AuditLog {
  id: string;
  entityType: string;
  entityId: string;
  action: AuditAction;
  performedBy: string;
  tenantId: string;
  changes?: Record<string, unknown>;
  timestamp: Date;
}

export enum AuditAction {
  CREATE = 'CREATE',
  UPDATE = 'UPDATE',
  DELETE = 'DELETE',
  LOGIN = 'LOGIN',
  LOGOUT = 'LOGOUT',
  EXPORT = 'EXPORT',
  IMPORT = 'IMPORT',
}

/** Event types for inter-service communication */
export enum EventType {
  TENANT_CREATED = 'tenant.created',
  TENANT_UPDATED = 'tenant.updated',
  TENANT_DELETED = 'tenant.deleted',
  USER_REGISTERED = 'user.registered',
  USER_UPDATED = 'user.updated',
  USER_DELETED = 'user.deleted',
  STORE_CREATED = 'store.created',
  STORE_UPDATED = 'store.updated',
  ORDER_CREATED = 'order.created',
  ORDER_UPDATED = 'order.updated',
  PAYMENT_COMPLETED = 'payment.completed',
  PAYMENT_FAILED = 'payment.failed',
  SUBSCRIPTION_CREATED = 'subscription.created',
  SUBSCRIPTION_RENEWED = 'subscription.renewed',
  SUBSCRIPTION_CANCELLED = 'subscription.cancelled',
  DOMAIN_CONFIGURED = 'domain.configured',
  DOMAIN_VERIFIED = 'domain.verified',
  NOTIFICATION_SENT = 'notification.sent',
  AD_PUBLISHED = 'ad.published',
}

/** Base event structure */
export interface BaseEvent<T = unknown> {
  id: string;
  type: EventType;
  timestamp: Date;
  source: string;
  tenantId: string;
  data: T;
}

/** Health check response */
export interface HealthCheck {
  status: 'healthy' | 'unhealthy' | 'degraded';
  service: string;
  version: string;
  uptime: number;
  timestamp: Date;
  dependencies?: DependencyHealth[];
}

export interface DependencyHealth {
  name: string;
  status: 'up' | 'down';
  responseTime?: number;
}
