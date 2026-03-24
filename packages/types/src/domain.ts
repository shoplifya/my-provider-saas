/**
 * Domain management type definitions.
 */

import { BaseEntity } from './common';

/** Domain status */
export enum DomainStatus {
  PENDING = 'pending',
  VERIFYING = 'verifying',
  ACTIVE = 'active',
  FAILED = 'failed',
  EXPIRED = 'expired',
}

/** SSL status */
export enum SslStatus {
  NONE = 'none',
  PENDING = 'pending',
  ACTIVE = 'active',
  EXPIRED = 'expired',
  FAILED = 'failed',
}

/** Domain entity */
export interface Domain extends BaseEntity {
  tenantId: string;
  domain: string;
  type: 'subdomain' | 'custom';
  status: DomainStatus;
  sslStatus: SslStatus;
  dnsRecords: DnsRecord[];
  verificationToken: string;
  verifiedAt?: Date;
  expiresAt?: Date;
}

/** DNS record */
export interface DnsRecord {
  type: 'A' | 'AAAA' | 'CNAME' | 'TXT' | 'MX';
  name: string;
  value: string;
  ttl: number;
  verified: boolean;
}

/** Add domain request */
export interface AddDomainRequest {
  domain: string;
  type: 'subdomain' | 'custom';
}

/** Domain verification result */
export interface DomainVerificationResult {
  domain: string;
  verified: boolean;
  records: DnsRecord[];
  errors?: string[];
}
