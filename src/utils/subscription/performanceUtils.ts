import React from 'react';
import { CompanySubscription, EnhancedSubscriptionPlan } from '@/types/subscription';
import { SubscriptionUsage } from '@/types/subscription/enhanced-plan';

// ============================================================================
// CACHE MANAGEMENT
// ============================================================================

interface CacheEntry<T> {
  data: T;
  timestamp: number;
  ttl: number;
}

export class SubscriptionCache {
  private cache = new Map<string, CacheEntry<unknown>>();
  private defaultTTL = 5 * 60 * 1000; // 5 minutes

  set<T>(key: string, data: T, ttl?: number): void {
    const entry: CacheEntry<T> = {
      data,
      timestamp: Date.now(),
      ttl: ttl || this.defaultTTL
    };
    this.cache.set(key, entry);
  }

  get<T>(key: string): T | null {
    const entry = this.cache.get(key);
    if (!entry) return null;

    const isExpired = Date.now() - entry.timestamp > entry.ttl;
    if (isExpired) {
      this.cache.delete(key);
      return null;
    }

    return entry.data as T;
  }

  has(key: string): boolean {
    return this.cache.has(key) && !this.isExpired(key);
  }

  delete(key: string): boolean {
    return this.cache.delete(key);
  }

  clear(): void {
    this.cache.clear();
  }

  private isExpired(key: string): boolean {
    const entry = this.cache.get(key);
    if (!entry) return true;
    return Date.now() - entry.timestamp > entry.ttl;
  }

  getStats(): {
    size: number;
    keys: string[];
    memoryUsage: number;
  } {
    return {
      size: this.cache.size,
      keys: Array.from(this.cache.keys()),
      memoryUsage: this.estimateMemoryUsage()
    };
  }

  private estimateMemoryUsage(): number {
    let totalSize = 0;
    for (const [key, value] of this.cache) {
      totalSize += key.length;
      totalSize += JSON.stringify(value).length;
    }
    return totalSize;
  }
}

// ============================================================================
// BATCH OPERATIONS
// ============================================================================

export class BatchProcessor {
  private queue: Array<() => Promise<unknown>> = [];
  private processing = false;
  private batchSize = 10;
  private batchTimeout = 100; // ms

  async add<T>(operation: () => Promise<T>): Promise<T> {
    return new Promise((resolve, reject) => {
      this.queue.push(async () => {
        try {
          const result = await operation();
          resolve(result);
          return result;
        } catch (error) {
          reject(error);
          throw error;
        }
      });

      if (!this.processing) {
        this.processBatch();
      }
    });
  }

  private async processBatch(): Promise<void> {
    if (this.processing || this.queue.length === 0) return;

    this.processing = true;

    while (this.queue.length > 0) {
      const batch = this.queue.splice(0, this.batchSize);
      
      try {
        await Promise.all(batch.map(operation => operation()));
      } catch (error) {
        console.error('Batch processing error:', error);
      }

      // Small delay between batches to prevent overwhelming the system
      if (this.queue.length > 0) {
        await new Promise(resolve => setTimeout(resolve, this.batchTimeout));
      }
    }

    this.processing = false;
  }

  getQueueSize(): number {
    return this.queue.length;
  }

  isProcessing(): boolean {
    return this.processing;
  }
}

// ============================================================================
// PERFORMANCE MONITORING
// ============================================================================

export interface PerformanceMetric {
  operation: string;
  duration: number;
  timestamp: number;
  success: boolean;
  error?: string;
}

export class PerformanceMonitor {
  private metrics: PerformanceMetric[] = [];
  private maxMetrics = 1000;

  recordMetric(metric: Omit<PerformanceMetric, 'timestamp'>): void {
    const fullMetric: PerformanceMetric = {
      ...metric,
      timestamp: Date.now()
    };

    this.metrics.push(fullMetric);

    // Keep only the latest metrics
    if (this.metrics.length > this.maxMetrics) {
      this.metrics = this.metrics.slice(-this.maxMetrics);
    }
  }

  getMetrics(timeRange?: { start: number; end: number }): PerformanceMetric[] {
    if (!timeRange) return [...this.metrics];

    return this.metrics.filter(
      metric => metric.timestamp >= timeRange.start && metric.timestamp <= timeRange.end
    );
  }

  getAverageDuration(operation?: string): number {
    const relevantMetrics = operation 
      ? this.metrics.filter(m => m.operation === operation)
      : this.metrics;

    if (relevantMetrics.length === 0) return 0;

    const totalDuration = relevantMetrics.reduce((sum, metric) => sum + metric.duration, 0);
    return totalDuration / relevantMetrics.length;
  }

  getSuccessRate(operation?: string): number {
    const relevantMetrics = operation 
      ? this.metrics.filter(m => m.operation === operation)
      : this.metrics;

    if (relevantMetrics.length === 0) return 0;

    const successfulOperations = relevantMetrics.filter(m => m.success).length;
    return successfulOperations / relevantMetrics.length;
  }

  getSlowestOperations(limit: number = 10): Array<{ operation: string; avgDuration: number }> {
    const operationStats = new Map<string, { total: number; count: number }>();

    this.metrics.forEach(metric => {
      const stats = operationStats.get(metric.operation) || { total: 0, count: 0 };
      stats.total += metric.duration;
      stats.count += 1;
      operationStats.set(metric.operation, stats);
    });

    return Array.from(operationStats.entries())
      .map(([operation, stats]) => ({
        operation,
        avgDuration: stats.total / stats.count
      }))
      .sort((a, b) => b.avgDuration - a.avgDuration)
      .slice(0, limit);
  }

  clear(): void {
    this.metrics = [];
  }
}

// ============================================================================
// LAZY LOADING
// ============================================================================

export class LazyLoader<T> {
  private data: T | null = null;
  private loading = false;
  private loadPromise: Promise<T> | null = null;

  constructor(private loader: () => Promise<T>) {}

  async get(): Promise<T> {
    if (this.data !== null) {
      return this.data;
    }

    if (this.loading && this.loadPromise) {
      return this.loadPromise;
    }

    this.loading = true;
    this.loadPromise = this.loader();

    try {
      this.data = await this.loadPromise;
      return this.data;
    } finally {
      this.loading = false;
      this.loadPromise = null;
    }
  }

  isLoaded(): boolean {
    return this.data !== null;
  }

  isLoading(): boolean {
    return this.loading;
  }

  clear(): void {
    this.data = null;
    this.loading = false;
    this.loadPromise = null;
  }
}

// ============================================================================
// DEBOUNCING
// ============================================================================

export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: NodeJS.Timeout;

  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
}

export function throttle<T extends (...args: unknown[]) => unknown>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let lastCall = 0;

  return (...args: Parameters<T>) => {
    const now = Date.now();
    if (now - lastCall >= delay) {
      lastCall = now;
      func(...args);
    }
  };
}

// ============================================================================
// MEMOIZATION
// ============================================================================

export function memoize<T extends (...args: unknown[]) => unknown>(
  func: T,
  keyGenerator?: (...args: Parameters<T>) => string
): T {
  const cache = new Map<string, unknown>();

  return ((...args: Parameters<T>) => {
    const key = keyGenerator ? keyGenerator(...args) : JSON.stringify(args);
    
    if (cache.has(key)) {
      return cache.get(key)!;
    }

    const result = func(...args);
    cache.set(key, result);
    return result as ReturnType<T>;
  }) as T;
}

// ============================================================================
// OPTIMIZATION HELPERS
// ============================================================================

export class SubscriptionOptimizer {
  private cache = new SubscriptionCache();
  private batchProcessor = new BatchProcessor();
  private performanceMonitor = new PerformanceMonitor();

  // Optimized subscription loading with caching
  async getSubscriptionWithCache(companyId: string, loader: () => Promise<CompanySubscription>): Promise<CompanySubscription> {
    const cacheKey = `subscription:${companyId}`;
    
    const startTime = Date.now();
    try {
      // Check cache first
      const cached = this.cache.get<CompanySubscription>(cacheKey);
      if (cached) {
        this.performanceMonitor.recordMetric({
          operation: 'getSubscription',
          duration: Date.now() - startTime,
          success: true
        });
        return cached;
      }

      // Load from API
      const subscription = await loader();
      
      // Cache the result
      this.cache.set(cacheKey, subscription, 5 * 60 * 1000); // 5 minutes

      this.performanceMonitor.recordMetric({
        operation: 'getSubscription',
        duration: Date.now() - startTime,
        success: true
      });

      return subscription;
    } catch (error) {
      this.performanceMonitor.recordMetric({
        operation: 'getSubscription',
        duration: Date.now() - startTime,
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      });
      throw error;
    }
  }

  // Batch update operations
  async batchUpdateUsage(
    updates: Array<{ companyId: string; usage: Partial<SubscriptionUsage> }>
  ): Promise<void> {
    const batchOperations = updates.map(({ companyId, usage }) => 
      () => this.updateUsage(companyId, usage)
    );

    await Promise.all(batchOperations.map(op => this.batchProcessor.add(op)));
  }

  private async updateUsage(companyId: string, usage: Partial<SubscriptionUsage>): Promise<void> {
    // Implementation would call the actual API
    console.log(`Updating usage for ${companyId}:`, usage);
  }

  // Lazy load subscription plans
  createLazyPlanLoader(): LazyLoader<EnhancedSubscriptionPlan[]> {
    return new LazyLoader(async () => {
      // Implementation would call the actual API
      return [];
    });
  }

  // Get performance statistics
  getPerformanceStats() {
    return {
      cache: this.cache.getStats(),
      batchQueue: this.batchProcessor.getQueueSize(),
      metrics: {
        averageDuration: this.performanceMonitor.getAverageDuration(),
        successRate: this.performanceMonitor.getSuccessRate(),
        slowestOperations: this.performanceMonitor.getSlowestOperations()
      }
    };
  }

  // Clear all caches and reset
  clearAll(): void {
    this.cache.clear();
    this.performanceMonitor.clear();
  }
}

// ============================================================================
// REACT OPTIMIZATION HOOKS
// ============================================================================

import { useRef, useEffect } from 'react';

export function useOptimizedCallback<T extends (...args: unknown[]) => unknown>(
  callback: T,
  dependencies: unknown[]
): T {
  return React.useCallback(callback, [callback, ...dependencies]) as T;
}

export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = React.useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

export function useThrottle<T>(value: T, delay: number): T {
  const [throttledValue, setThrottledValue] = React.useState<T>(value);
  const lastCall = useRef(0);

  useEffect(() => {
    const now = Date.now();
    if (now - lastCall.current >= delay) {
      lastCall.current = now;
      setThrottledValue(value);
    }
  }, [value, delay]);

  return throttledValue;
} 