/**
 * Tenant context management for multi-tenant data isolation.
 *
 * Provides utilities to scope database queries to a specific tenant,
 * ensuring data isolation between tenants.
 */

import { AsyncLocalStorage } from 'async_hooks';

interface TenantContextData {
  tenantId: string;
  tenantSlug: string;
  schema: string;
}

const tenantStorage = new AsyncLocalStorage<TenantContextData>();

/**
 * Tenant context accessor.
 * Retrieves the current tenant context from async local storage.
 */
export const TenantContext = {
  /**
   * Gets the current tenant context.
   * @throws Error if no tenant context is set
   */
  get(): TenantContextData {
    const context = tenantStorage.getStore();
    if (!context) {
      throw new Error('No tenant context available. Ensure the request is within a tenant scope.');
    }
    return context;
  },

  /**
   * Gets the current tenant ID.
   */
  getTenantId(): string {
    return this.get().tenantId;
  },

  /**
   * Gets the current tenant schema.
   */
  getSchema(): string {
    return this.get().schema;
  },

  /**
   * Checks if a tenant context exists.
   */
  exists(): boolean {
    return tenantStorage.getStore() !== undefined;
  },
};

/**
 * Executes a function within a tenant context.
 * All database queries within the callback will be scoped to the tenant.
 *
 * @param tenantId - The tenant ID
 * @param tenantSlug - The tenant slug (used for schema naming)
 * @param fn - The function to execute within the tenant context
 *
 * @example
 * ```typescript
 * await withTenant('tenant-123', 'my-store', async () => {
 *   const products = await productService.findAll();
 *   // products are automatically scoped to 'tenant-123'
 * });
 * ```
 */
export function withTenant<T>(
  tenantId: string,
  tenantSlug: string,
  fn: () => T,
): T {
  const context: TenantContextData = {
    tenantId,
    tenantSlug,
    schema: `tenant_${tenantSlug.replace(/-/g, '_')}`,
  };
  return tenantStorage.run(context, fn);
}
