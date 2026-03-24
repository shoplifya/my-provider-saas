/**
 * @provider/event-bus
 * Event bus for asynchronous inter-service communication using RabbitMQ.
 *
 * Provides publish/subscribe patterns for microservice events.
 *
 * Usage:
 *   import { EventBus } from '@provider/event-bus';
 *
 *   const bus = new EventBus('auth-service');
 *   await bus.connect();
 *   await bus.publish(EventType.USER_REGISTERED, { userId: '123' });
 *   await bus.subscribe(EventType.TENANT_CREATED, handler);
 */

import amqplib, { Channel, Connection, ConsumeMessage } from 'amqplib';
import { EventType, BaseEvent } from '@provider/types';
import { createLogger } from '@provider/logger';
import { loadEventBusConfig } from '@provider/config';

const logger = createLogger('event-bus');

export type EventHandler<T = unknown> = (event: BaseEvent<T>) => Promise<void>;

/**
 * Event bus implementation using RabbitMQ.
 *
 * Supports:
 * - Publishing events to specific topics
 * - Subscribing to events with handler functions
 * - Dead letter queues for failed messages
 * - Automatic reconnection
 *
 * @example
 * ```typescript
 * const bus = new EventBus('my-service');
 * await bus.connect();
 *
 * // Publish an event
 * await bus.publish(EventType.ORDER_CREATED, {
 *   orderId: 'ord-123',
 *   tenantId: 'tenant-abc',
 * });
 *
 * // Subscribe to events
 * await bus.subscribe(EventType.PAYMENT_COMPLETED, async (event) => {
 *   console.log('Payment completed:', event.data);
 * });
 * ```
 */
export class EventBus {
  private connection: Connection | null = null;
  private channel: Channel | null = null;
  private readonly serviceName: string;
  private readonly exchangeName = 'provider.events';
  private readonly deadLetterExchange = 'provider.events.dlx';

  constructor(serviceName: string) {
    this.serviceName = serviceName;
  }

  /**
   * Connects to RabbitMQ and sets up exchanges.
   */
  async connect(): Promise<void> {
    const config = loadEventBusConfig();

    try {
      this.connection = await amqplib.connect(config.url);
      this.channel = await this.connection.createChannel();

      // Set up main exchange (topic type for flexible routing)
      await this.channel.assertExchange(this.exchangeName, 'topic', { durable: true });

      // Set up dead letter exchange
      await this.channel.assertExchange(this.deadLetterExchange, 'topic', { durable: true });

      // Handle connection errors
      this.connection.on('error', (err: Error) => {
        logger.error('RabbitMQ connection error', { error: err.message });
      });

      this.connection.on('close', () => {
        logger.warn('RabbitMQ connection closed, attempting reconnect...');
        setTimeout(() => this.connect(), 5000);
      });

      logger.info('Event bus connected', { service: this.serviceName });
    } catch (error) {
      const err = error instanceof Error ? error : new Error(String(error));
      logger.error('Failed to connect to RabbitMQ', { error: err.message });
      throw err;
    }
  }

  /**
   * Publishes an event to the event bus.
   *
   * @param eventType - The type of event to publish
   * @param data - The event payload
   * @param tenantId - The tenant ID associated with the event
   */
  async publish<T>(eventType: EventType, data: T, tenantId = 'system'): Promise<void> {
    if (!this.channel) {
      throw new Error('Event bus not connected. Call connect() first.');
    }

    const event: BaseEvent<T> = {
      id: `evt_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
      type: eventType,
      timestamp: new Date(),
      source: this.serviceName,
      tenantId,
      data,
    };

    const routingKey = eventType;
    const message = Buffer.from(JSON.stringify(event));

    this.channel.publish(this.exchangeName, routingKey, message, {
      persistent: true,
      contentType: 'application/json',
      headers: {
        source: this.serviceName,
        tenantId,
      },
    });

    logger.debug('Event published', { type: eventType, tenantId });
  }

  /**
   * Subscribes to an event type with a handler function.
   *
   * @param eventType - The event type to subscribe to
   * @param handler - The handler function to process events
   */
  async subscribe<T>(eventType: EventType, handler: EventHandler<T>): Promise<void> {
    if (!this.channel) {
      throw new Error('Event bus not connected. Call connect() first.');
    }

    const queueName = `${this.serviceName}.${eventType}`;

    // Create queue with dead letter routing
    await this.channel.assertQueue(queueName, {
      durable: true,
      deadLetterExchange: this.deadLetterExchange,
      deadLetterRoutingKey: `dlx.${queueName}`,
    });

    // Bind queue to exchange with routing key
    await this.channel.bindQueue(queueName, this.exchangeName, eventType);

    // Set prefetch to process one message at a time
    await this.channel.prefetch(1);

    await this.channel.consume(queueName, async (msg: ConsumeMessage | null) => {
      if (!msg || !this.channel) return;

      try {
        const event = JSON.parse(msg.content.toString()) as BaseEvent<T>;
        await handler(event);
        this.channel.ack(msg);
        logger.debug('Event processed', { type: eventType, eventId: event.id });
      } catch (error) {
        const err = error instanceof Error ? error : new Error(String(error));
        logger.error('Event processing failed', {
          type: eventType,
          error: err.message,
        });
        // Reject and send to dead letter queue
        this.channel.nack(msg, false, false);
      }
    });

    logger.info('Subscribed to event', { type: eventType, queue: queueName });
  }

  /**
   * Gracefully disconnects from RabbitMQ.
   */
  async disconnect(): Promise<void> {
    try {
      if (this.channel) {
        await this.channel.close();
      }
      if (this.connection) {
        await this.connection.close();
      }
      logger.info('Event bus disconnected');
    } catch (error) {
      const err = error instanceof Error ? error : new Error(String(error));
      logger.error('Error disconnecting event bus', { error: err.message });
    }
  }
}

export { EventType, BaseEvent } from '@provider/types';
export default EventBus;
