import { useState, useCallback, useEffect } from 'react';
import { EnhancedSubscriptionService } from '@/services/subscription/enhancedSubscriptionService';
import { CompanySubscription } from '@/types/subscription';

interface UseSubscriptionManagementReturn {
  subscription: CompanySubscription | null;
  isLoading: boolean;
  error: string | null;
  updateSubscription: (updates: Partial<CompanySubscription>) => Promise<CompanySubscription>;
  cancelSubscription: (options: { cancelAtPeriodEnd?: boolean; reason?: string; feedback?: string }) => Promise<CompanySubscription>;
  reactivateSubscription: () => Promise<CompanySubscription>;
  suspendSubscription: (reason?: string) => Promise<CompanySubscription>;
  upgradeSubscription: (newPlanId: string, options?: { immediate?: boolean; prorate?: boolean }) => Promise<CompanySubscription>;
  downgradeSubscription: (newPlanId: string, options?: { immediate?: boolean; prorate?: boolean }) => Promise<CompanySubscription>;
  refresh: () => Promise<void>;
  clearError: () => void;
}

export function useSubscriptionManagement(companyId: string): UseSubscriptionManagementReturn {
  const [subscription, setSubscription] = useState<CompanySubscription | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Initialize service
  const [subscriptionService] = useState(() => {
    const apiClient = new (require('@/services/api/client').ApiClient)();
    return new EnhancedSubscriptionService(apiClient);
  });

  const loadSubscription = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      const subscriptionData = await subscriptionService.getCompanySubscription(companyId);
      setSubscription(subscriptionData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load subscription');
    } finally {
      setIsLoading(false);
    }
  }, [companyId, subscriptionService]);

  const updateSubscription = useCallback(async (
    updates: Partial<CompanySubscription>
  ): Promise<CompanySubscription> => {
    try {
      setError(null);
      const updated = await subscriptionService.updateSubscription(companyId, updates);
      setSubscription(updated);
      return updated;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update subscription');
      throw err;
    }
  }, [companyId, subscriptionService]);

  const cancelSubscription = useCallback(async (
    options: { cancelAtPeriodEnd?: boolean; reason?: string; feedback?: string }
  ): Promise<CompanySubscription> => {
    try {
      setError(null);
      const canceled = await subscriptionService.cancelSubscription(companyId, options);
      setSubscription(canceled);
      return canceled;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to cancel subscription');
      throw err;
    }
  }, [companyId, subscriptionService]);

  const reactivateSubscription = useCallback(async (): Promise<CompanySubscription> => {
    try {
      setError(null);
      const reactivated = await subscriptionService.reactivateSubscription(companyId);
      setSubscription(reactivated);
      return reactivated;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to reactivate subscription');
      throw err;
    }
  }, [companyId, subscriptionService]);

  const suspendSubscription = useCallback(async (reason?: string): Promise<CompanySubscription> => {
    try {
      setError(null);
      const suspended = await subscriptionService.suspendSubscription(companyId, reason);
      setSubscription(suspended);
      return suspended;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to suspend subscription');
      throw err;
    }
  }, [companyId, subscriptionService]);

  const upgradeSubscription = useCallback(async (
    newPlanId: string,
    options?: { immediate?: boolean; prorate?: boolean }
  ): Promise<CompanySubscription> => {
    try {
      setError(null);
      const upgraded = await subscriptionService.upgradeSubscription(companyId, newPlanId, options);
      setSubscription(upgraded);
      return upgraded;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to upgrade subscription');
      throw err;
    }
  }, [companyId, subscriptionService]);

  const downgradeSubscription = useCallback(async (
    newPlanId: string,
    options?: { immediate?: boolean; prorate?: boolean }
  ): Promise<CompanySubscription> => {
    try {
      setError(null);
      const downgraded = await subscriptionService.downgradeSubscription(companyId, newPlanId, options);
      setSubscription(downgraded);
      return downgraded;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to downgrade subscription');
      throw err;
    }
  }, [companyId, subscriptionService]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  useEffect(() => {
    if (companyId) {
      loadSubscription();
    }
  }, [companyId, loadSubscription]);

  return {
    subscription,
    isLoading,
    error,
    updateSubscription,
    cancelSubscription,
    reactivateSubscription,
    suspendSubscription,
    upgradeSubscription,
    downgradeSubscription,
    refresh: loadSubscription,
    clearError
  };
} 