/**
 * MongoDB client for document-based data (products, catalogs).
 */

import mongoose from 'mongoose';
import { loadDatabaseConfig } from '@provider/config';
import { createLogger } from '@provider/logger';

const logger = createLogger('db-client:mongo');

/**
 * Creates a MongoDB connection using Mongoose.
 *
 * @example
 * ```typescript
 * await createMongoConnection();
 * // Now you can use Mongoose models
 * ```
 */
export async function createMongoConnection(): Promise<typeof mongoose> {
  const config = loadDatabaseConfig();

  mongoose.set('strictQuery', true);

  try {
    await mongoose.connect(config.mongo.uri, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
    logger.info('MongoDB connected', { uri: config.mongo.uri.replace(/\/\/.*@/, '//***@') });
    return mongoose;
  } catch (error) {
    const err = error instanceof Error ? error : new Error(String(error));
    logger.error('MongoDB connection failed', { error: err.message });
    throw err;
  }
}

/**
 * Closes the MongoDB connection gracefully.
 */
export async function closeMongoConnection(): Promise<void> {
  await mongoose.connection.close();
  logger.info('MongoDB connection closed');
}
