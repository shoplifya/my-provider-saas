/**
 * Tenant resolver middleware.
 *
 * Resolves the tenant from:
 * 1. X-Tenant-ID header (for API clients)
 * 2. Subdomain extraction from Host header
 * 3. Query parameter (for testing)
 *
 * Sets tenantId on request for downstream services.
 */

import { Request, Response, NextFunction } from 'express';
import { createLogger } from '@provider/logger';

const logger = createLogger('api-gateway:tenant');

// Extend Express Request to include tenantId
declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      tenantId?: string;
      tenantSlug?: string;
    }
  }
}

/**
 * Extracts subdomain from the host header.
 * Example: "mystore.provider.com" -> "mystore"
 */
function extractSubdomain(host: string): string | null {
  const parts = host.split('.');
  // Requires at least 3 parts (subdomain.domain.tld)
  if (parts.length >= 3) {
    const subdomain = parts[0];
    // Exclude common non-tenant subdomains
    const reserved = ['www', 'api', 'admin', 'app', 'mail', 'localhost'];
    if (!reserved.includes(subdomain)) {
      return subdomain;
    }
  }
  return null;
}

export function tenantResolver(req: Request, res: Response, next: NextFunction): void {
  // Priority 1: X-Tenant-ID header
  const headerTenantId = req.headers['x-tenant-id'] as string;
  if (headerTenantId) {
    req.tenantId = headerTenantId;
    logger.debug('Tenant resolved from header', { tenantId: headerTenantId });
    next();
    return;
  }

  // Priority 2: Subdomain
  const host = req.headers.host || '';
  const subdomain = extractSubdomain(host);
  if (subdomain) {
    req.tenantSlug = subdomain;
    logger.debug('Tenant resolved from subdomain', { subdomain });
    next();
    return;
  }

  // Priority 3: Query parameter (development only)
  const queryTenant = req.query.tenantId as string;
  if (queryTenant && process.env.NODE_ENV === 'development') {
    req.tenantId = queryTenant;
    logger.debug('Tenant resolved from query', { tenantId: queryTenant });
    next();
    return;
  }

  // No tenant found - some routes may not require tenant context
  next();
}
