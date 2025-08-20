import { useState, useCallback, useEffect } from 'react';
import { EnhancedSubscriptionService } from '@/services/subscription/enhancedSubscriptionService';
import { CompanySubscription } from '@/types/subscription';
import { SubscriptionUsage } from '@/types/subscription/enhanced-plan';

interface UseUsageTrackingReturn {
  usage: SubscriptionUsage | null;
  isLoading: boolean;
  error: string | null;
  updateUsage: (usageData: Partial<SubscriptionUsage>) => Promise<SubscriptionUsage>;
  incrementUsage: (metric: keyof SubscriptionUsage, amount: number) => Promise<SubscriptionUsage>;
  resetUsage: (metric?: keyof SubscriptionUsage) => Promise<SubscriptionUsage>;
  getUsagePercentage: (metric: keyof SubscriptionUsage) => number;
  isUsageExceeded: (metric: keyof SubscriptionUsage) => boolean;
  getOverageAmount: (metric: keyof SubscriptionUsage) => number;
  clearError: () => void;
}

export function useUsageTracking(companyId: string, subscription?: CompanySubscription | null): UseUsageTrackingReturn {
  const [usage, setUsage] = useState<SubscriptionUsage | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Initialize service
  const [subscriptionService] = useState(() => {
    const apiClient = new (require('@/services/api/client').ApiClient)();
    return new EnhancedSubscriptionService(apiClient);
  });

  const loadUsage = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      const usageData = await subscriptionService.getUsage(companyId);
      setUsage(usageData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load usage data');
    } finally {
      setIsLoading(false);
    }
  }, [companyId, subscriptionService]);

  const updateUsage = useCallback(async (
    usageData: Partial<SubscriptionUsage>
  ): Promise<SubscriptionUsage> => {
    try {
      setError(null);
      const updatedUsage = await subscriptionService.updateUsage(companyId, usageData);
      if (updatedUsage) {
        setUsage(updatedUsage);
        return updatedUsage;
      } else {
        throw new Error('No usage data returned');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update usage');
      throw err;
    }
  }, [companyId, subscriptionService]);

  const incrementUsage = useCallback(async (
    metric: keyof SubscriptionUsage,
    amount: number
  ): Promise<SubscriptionUsage> => {
    try {
      setError(null);
      const updatedUsage = await subscriptionService.incrementUsage(companyId, metric, amount);
      if (updatedUsage) {
        setUsage(updatedUsage);
        return updatedUsage;
      } else {
        throw new Error('No usage data returned');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to increment usage');
      throw err;
    }
  }, [companyId, subscriptionService]);

  const resetUsage = useCallback(async (
    metric?: keyof SubscriptionUsage
  ): Promise<SubscriptionUsage> => {
    try {
      setError(null);
      const resetUsage = await subscriptionService.resetUsage(companyId, metric);
      if (resetUsage) {
        setUsage(resetUsage);
        return resetUsage;
      } else {
        throw new Error('No usage data returned');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to reset usage');
      throw err;
    }
  }, [companyId, subscriptionService]);

  const getUsagePercentage = useCallback((metric: keyof SubscriptionUsage): number => {
    if (!usage || !subscription) return 0;
    
    // Handle the case where metric might be a module key
    if (metric === 'modules') return 0; // Modules have their own usage tracking
    
    const current = usage[metric] as number;
    const limit = subscription.limits[metric as keyof typeof subscription.limits] as number;
    
    if (limit === 0) return 0;
    return Math.round((current / limit) * 100);
  }, [usage, subscription]);

  const isUsageExceeded = useCallback((metric: keyof SubscriptionUsage): boolean => {
    if (!usage || !subscription) return false;
    
    // Handle the case where metric might be a module key
    if (metric === 'modules') return false; // Modules have their own usage tracking
    
    const current = usage[metric] as number;
    const limit = subscription.limits[metric as keyof typeof subscription.limits] as number;
    
    return current >= limit;
  }, [usage, subscription]);

  const getOverageAmount = useCallback((metric: keyof SubscriptionUsage): number => {
    if (!usage || !subscription) return 0;
    
    // Handle the case where metric might be a module key
    if (metric === 'modules') return 0; // Modules have their own usage tracking
    
    const current = usage[metric] as number;
    const limit = subscription.limits[metric as keyof typeof subscription.limits] as number;
    
    return Math.max(0, current - limit);
  }, [usage, subscription]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  useEffect(() => {
    if (companyId) {
      loadUsage();
    }
  }, [companyId, loadUsage]);

  return {
    usage,
    isLoading,
    error,
    updateUsage,
    incrementUsage,
    resetUsage,
    getUsagePercentage,
    isUsageExceeded,
    getOverageAmount,
    clearError
  };
} 