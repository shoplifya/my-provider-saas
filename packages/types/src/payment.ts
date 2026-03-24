/**
 * Payment-related type definitions.
 */

import { BaseEntity } from './common';

/** Payment gateway types */
export enum PaymentGateway {
  STRIPE = 'stripe',
  PAYPAL = 'paypal',
  SQUARE = 'square',
  MANUAL = 'manual',
}

/** Payment status */
export enum PaymentStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  FAILED = 'failed',
  REFUNDED = 'refunded',
  PARTIALLY_REFUNDED = 'partially_refunded',
  CANCELLED = 'cancelled',
}

/** Payment method type */
export enum PaymentMethodType {
  CREDIT_CARD = 'credit_card',
  DEBIT_CARD = 'debit_card',
  BANK_TRANSFER = 'bank_transfer',
  DIGITAL_WALLET = 'digital_wallet',
  CASH_ON_DELIVERY = 'cash_on_delivery',
}

/** Payment entity */
export interface Payment extends BaseEntity {
  tenantId: string;
  orderId: string;
  customerId: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  gateway: PaymentGateway;
  gatewayTransactionId?: string;
  paymentMethod: PaymentMethodType;
  metadata?: Record<string, unknown>;
  refundedAmount?: number;
  failureReason?: string;
}

/** Payment gateway configuration per tenant */
export interface PaymentGatewayConfig extends BaseEntity {
  tenantId: string;
  gateway: PaymentGateway;
  isActive: boolean;
  isDefault: boolean;
  credentials: Record<string, string>;
  webhookSecret?: string;
  settings: PaymentGatewaySettings;
}

/** Gateway-specific settings */
export interface PaymentGatewaySettings {
  testMode: boolean;
  supportedCurrencies: string[];
  supportedMethods: PaymentMethodType[];
  autoCapture: boolean;
}

/** Process payment request */
export interface ProcessPaymentRequest {
  orderId: string;
  amount: number;
  currency: string;
  gateway: PaymentGateway;
  paymentMethodId: string;
  metadata?: Record<string, unknown>;
}

/** Refund request */
export interface RefundRequest {
  paymentId: string;
  amount: number;
  reason: string;
}

/** Payment webhook event */
export interface PaymentWebhookEvent {
  gateway: PaymentGateway;
  eventType: string;
  data: Record<string, unknown>;
  signature: string;
  timestamp: Date;
}
