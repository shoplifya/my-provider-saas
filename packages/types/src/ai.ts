/**
 * AI service type definitions.
 */

import { BaseEntity } from './common';

/** AI feature types */
export enum AiFeatureType {
  PRODUCT_RECOMMENDATION = 'product_recommendation',
  CHATBOT = 'chatbot',
  CONTENT_GENERATION = 'content_generation',
  IMAGE_GENERATION = 'image_generation',
  SENTIMENT_ANALYSIS = 'sentiment_analysis',
  PRICE_OPTIMIZATION = 'price_optimization',
  DEMAND_FORECASTING = 'demand_forecasting',
}

/** Chat message role */
export enum ChatRole {
  SYSTEM = 'system',
  USER = 'user',
  ASSISTANT = 'assistant',
}

/** AI chat message */
export interface ChatMessage {
  role: ChatRole;
  content: string;
  timestamp: Date;
}

/** AI chat session */
export interface ChatSession extends BaseEntity {
  tenantId: string;
  userId: string;
  messages: ChatMessage[];
  context: Record<string, unknown>;
  isActive: boolean;
}

/** Product recommendation request */
export interface RecommendationRequest {
  tenantId: string;
  userId?: string;
  productId?: string;
  limit?: number;
  strategy?: 'similar' | 'trending' | 'personalized' | 'cross_sell';
}

/** Product recommendation response */
export interface RecommendationResponse {
  products: RecommendedProduct[];
  strategy: string;
  confidence: number;
}

/** Recommended product */
export interface RecommendedProduct {
  productId: string;
  name: string;
  score: number;
  reason: string;
}

/** Content generation request */
export interface ContentGenerationRequest {
  tenantId: string;
  type: 'product_description' | 'ad_copy' | 'email' | 'seo';
  context: Record<string, unknown>;
  language?: string;
  tone?: 'professional' | 'casual' | 'persuasive' | 'informative';
  maxLength?: number;
}

/** Content generation response */
export interface ContentGenerationResponse {
  content: string;
  alternatives?: string[];
  tokens: number;
}

/** AI usage tracking */
export interface AiUsage extends BaseEntity {
  tenantId: string;
  feature: AiFeatureType;
  tokensUsed: number;
  requestCount: number;
  period: string;
}
