/**
 * Store and product-related type definitions.
 */

import { BaseEntity, SoftDeletableEntity } from './common';
import { StoreType } from './tenant';

/** Product status */
export enum ProductStatus {
  ACTIVE = 'active',
  DRAFT = 'draft',
  ARCHIVED = 'archived',
  OUT_OF_STOCK = 'out_of_stock',
}

/** Order status */
export enum OrderStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  PROCESSING = 'processing',
  SHIPPED = 'shipped',
  DELIVERED = 'delivered',
  CANCELLED = 'cancelled',
  REFUNDED = 'refunded',
}

/** Store configuration */
export interface StoreConfig extends BaseEntity {
  tenantId: string;
  storeType: StoreType;
  name: string;
  description: string;
  themeId: string;
  settings: StoreSettings;
  seo: StoreSeo;
}

/** Store settings */
export interface StoreSettings {
  currency: string;
  taxRate: number;
  shippingEnabled: boolean;
  inventoryTracking: boolean;
  reviewsEnabled: boolean;
  wishlistEnabled: boolean;
  compareEnabled: boolean;
  maxProductImages: number;
}

/** Store SEO settings */
export interface StoreSeo {
  title: string;
  description: string;
  keywords: string[];
  ogImage?: string;
}

/** Product entity */
export interface Product extends SoftDeletableEntity {
  tenantId: string;
  name: string;
  slug: string;
  description: string;
  shortDescription?: string;
  sku: string;
  price: number;
  compareAtPrice?: number;
  costPrice?: number;
  status: ProductStatus;
  categoryId?: string;
  images: ProductImage[];
  variants: ProductVariant[];
  attributes: ProductAttribute[];
  tags: string[];
  weight?: number;
  dimensions?: ProductDimensions;
  seo?: ProductSeo;
  inventory: ProductInventory;
}

/** Product image */
export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  position: number;
  isDefault: boolean;
}

/** Product variant */
export interface ProductVariant {
  id: string;
  name: string;
  sku: string;
  price: number;
  stock: number;
  attributes: Record<string, string>;
}

/** Product attribute */
export interface ProductAttribute {
  name: string;
  value: string;
  type: 'text' | 'number' | 'color' | 'size' | 'select';
}

/** Product dimensions */
export interface ProductDimensions {
  length: number;
  width: number;
  height: number;
  unit: 'cm' | 'in';
}

/** Product SEO */
export interface ProductSeo {
  title: string;
  description: string;
  keywords: string[];
}

/** Product inventory */
export interface ProductInventory {
  quantity: number;
  lowStockThreshold: number;
  trackInventory: boolean;
}

/** Category */
export interface Category extends BaseEntity {
  tenantId: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  parentId?: string;
  position: number;
  isActive: boolean;
}

/** Order entity */
export interface Order extends BaseEntity {
  tenantId: string;
  orderNumber: string;
  customerId: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  total: number;
  currency: string;
  shippingAddress: Address;
  billingAddress: Address;
  paymentId?: string;
  notes?: string;
}

/** Order item */
export interface OrderItem {
  productId: string;
  variantId?: string;
  name: string;
  sku: string;
  quantity: number;
  price: number;
  total: number;
}

/** Address */
export interface Address {
  firstName: string;
  lastName: string;
  company?: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone?: string;
}

/** Create product request */
export interface CreateProductRequest {
  name: string;
  description: string;
  shortDescription?: string;
  sku: string;
  price: number;
  compareAtPrice?: number;
  categoryId?: string;
  tags?: string[];
  status?: ProductStatus;
  variants?: Omit<ProductVariant, 'id'>[];
  attributes?: ProductAttribute[];
}
