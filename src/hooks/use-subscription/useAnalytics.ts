import { useState, useCallback } from 'react';
import { SubscriptionAnalyticsService, DateRange } from '@/services/subscription/analyticsService';
import {
  SubscriptionMetrics,
  RevenueMetrics,
  ChurnMetrics,
  UsageAnalytics,
  ModuleAdoptionMetrics,
  CustomerHealthScore,
  PredictiveAnalytics
} from '@/services/subscription/analyticsService';

// Define proper types for real-time data
interface RealTimeMetrics {
  activeSubscriptions: number;
  currentRevenue: number;
  todaySignups: number;
  todayChurn: number;
  systemHealth: {
    uptime: number;
    performance: number;
    errors: number;
  };
}

interface RealTimeAlert {
  id: string;
  type: 'churn_risk' | 'usage_spike' | 'payment_failure' | 'system_issue';
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  companyId?: string;
  timestamp: Date;
  acknowledged: boolean;
}

interface UseAnalyticsReturn {
  // Subscription Metrics
  subscriptionMetrics: SubscriptionMetrics | null;
  subscriptionTrends: unknown | null;
  
  // Revenue Analytics
  revenueMetrics: RevenueMetrics | null;
  revenueForecast: unknown | null;
  revenueByPlan: unknown | null;
  
  // Churn Analytics
  churnMetrics: ChurnMetrics | null;
  churnPrediction: unknown | null;
  churnReasons: unknown | null;
  
  // Usage Analytics
  usageAnalytics: UsageAnalytics | null;
  usageTrends: unknown | null;
  overageAnalysis: unknown | null;
  
  // Module Adoption
  moduleAdoption: ModuleAdoptionMetrics | null;
  moduleRevenue: unknown | null;
  
  // Customer Health
  customerHealth: CustomerHealthScore | null;
  customerHealthTrends: unknown | null;
  
  // Predictive Analytics
  predictiveAnalytics: PredictiveAnalytics | null;
  churnPredictionModel: unknown | null;
  revenueForecastModel: unknown | null;
  expansionOpportunities: unknown | null;
  
  // Real-time Analytics
  realTimeMetrics: RealTimeMetrics | null;
  realTimeAlerts: RealTimeAlert[] | null;
  
  // Loading and Error States
  isLoading: boolean;
  error: string | null;
  
  // Actions
  loadSubscriptionMetrics: (dateRange: DateRange, companyId?: string) => Promise<void>;
  loadRevenueMetrics: (dateRange: DateRange, companyId?: string) => Promise<void>;
  loadChurnMetrics: (dateRange: DateRange, companyId?: string) => Promise<void>;
  loadUsageAnalytics: (dateRange: DateRange, companyId?: string) => Promise<void>;
  loadModuleAdoption: (dateRange: DateRange, companyId?: string) => Promise<void>;
  loadCustomerHealth: (companyId: string) => Promise<void>;
  loadPredictiveAnalytics: () => Promise<void>;
  loadRealTimeMetrics: () => Promise<void>;
  loadRealTimeAlerts: () => Promise<void>;
  generateReport: (dateRange: DateRange, format?: 'pdf' | 'csv' | 'json') => Promise<Blob>;
  clearError: () => void;
}

export function useAnalytics(): UseAnalyticsReturn {
  const [subscriptionMetrics, setSubscriptionMetrics] = useState<SubscriptionMetrics | null>(null);
  const [subscriptionTrends, setSubscriptionTrends] = useState<unknown | null>(null);
  const [revenueMetrics, setRevenueMetrics] = useState<RevenueMetrics | null>(null);
  const [revenueForecast, setRevenueForecast] = useState<unknown | null>(null);
  const [revenueByPlan, setRevenueByPlan] = useState<unknown | null>(null);
  const [churnMetrics, setChurnMetrics] = useState<ChurnMetrics | null>(null);
  const [churnPrediction, setChurnPrediction] = useState<unknown | null>(null);
  const [churnReasons, setChurnReasons] = useState<unknown | null>(null);
  const [usageAnalytics, setUsageAnalytics] = useState<UsageAnalytics | null>(null);
  const [usageTrends, setUsageTrends] = useState<unknown | null>(null);
  const [overageAnalysis, setOverageAnalysis] = useState<unknown | null>(null);
  const [moduleAdoption, setModuleAdoption] = useState<ModuleAdoptionMetrics | null>(null);
  const [moduleRevenue, setModuleRevenue] = useState<unknown | null>(null);
  const [customerHealth, setCustomerHealth] = useState<CustomerHealthScore | null>(null);
  const [customerHealthTrends, setCustomerHealthTrends] = useState<unknown | null>(null);
  const [predictiveAnalytics, setPredictiveAnalytics] = useState<PredictiveAnalytics | null>(null);
  const [churnPredictionModel, setChurnPredictionModel] = useState<unknown | null>(null);
  const [revenueForecastModel, setRevenueForecastModel] = useState<unknown | null>(null);
  const [expansionOpportunities, setExpansionOpportunities] = useState<unknown | null>(null);
  const [realTimeMetrics, setRealTimeMetrics] = useState<RealTimeMetrics | null>(null);
  const [realTimeAlerts, setRealTimeAlerts] = useState<RealTimeAlert[] | null>(null);
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Initialize service
  const [analyticsService] = useState(() => {
    const apiClient = new (require('@/services/api/client').ApiClient)();
    return new SubscriptionAnalyticsService(apiClient);
  });

  const executeAnalyticsCall = useCallback(async <T>(
    analyticsFunction: () => Promise<T>
  ): Promise<T> => {
    try {
      setIsLoading(true);
      setError(null);
      const result = await analyticsFunction();
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Analytics call failed';
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // ============================================================================
  // SUBSCRIPTION METRICS
  // ============================================================================

  const loadSubscriptionMetrics = useCallback(async (
    dateRange: DateRange,
    companyId?: string
  ): Promise<void> => {
    const metrics = await executeAnalyticsCall(() => 
      companyId 
        ? analyticsService.getSubscriptionMetricsByCompany(companyId, dateRange)
        : analyticsService.getSubscriptionMetrics(dateRange)
    );
    setSubscriptionMetrics(metrics);
  }, [executeAnalyticsCall, analyticsService]);

  const _loadSubscriptionTrends = useCallback(async (
    dateRange: DateRange,
    groupBy: 'day' | 'week' | 'month' = 'day'
  ): Promise<void> => {
    const trends = await executeAnalyticsCall(() => 
      analyticsService.getSubscriptionTrends(dateRange, groupBy)
    );
    setSubscriptionTrends(trends);
  }, [executeAnalyticsCall, analyticsService]);

  // ============================================================================
  // REVENUE ANALYTICS
  // ============================================================================

  const loadRevenueMetrics = useCallback(async (
    dateRange: DateRange,
    companyId?: string
  ): Promise<void> => {
    const metrics = await executeAnalyticsCall(() => 
      companyId 
        ? analyticsService.getRevenueMetricsByCompany(companyId, dateRange)
        : analyticsService.getRevenueMetrics(dateRange)
    );
    setRevenueMetrics(metrics);
  }, [executeAnalyticsCall, analyticsService]);

  const _loadRevenueForecast = useCallback(async (dateRange: DateRange): Promise<void> => {
    const forecast = await executeAnalyticsCall(() => 
      analyticsService.getRevenueForecast(dateRange)
    );
    setRevenueForecast(forecast);
  }, [executeAnalyticsCall, analyticsService]);

  const _loadRevenueByPlan = useCallback(async (dateRange: DateRange): Promise<void> => {
    const revenueByPlan = await executeAnalyticsCall(() => 
      analyticsService.getRevenueByPlan(dateRange)
    );
    setRevenueByPlan(revenueByPlan);
  }, [executeAnalyticsCall, analyticsService]);

  // ============================================================================
  // CHURN ANALYTICS
  // ============================================================================

  const loadChurnMetrics = useCallback(async (
    dateRange: DateRange,
    companyId?: string
  ): Promise<void> => {
    const metrics = await executeAnalyticsCall(() => 
      companyId 
        ? analyticsService.getChurnMetricsByCompany(companyId, dateRange)
        : analyticsService.getChurnMetrics(dateRange)
    );
    setChurnMetrics(metrics);
  }, [executeAnalyticsCall, analyticsService]);

  const _loadChurnPrediction = useCallback(async (companyIds?: string[]): Promise<void> => {
    const prediction = await executeAnalyticsCall(() => 
      analyticsService.getChurnPrediction(companyIds)
    );
    setChurnPrediction(prediction);
  }, [executeAnalyticsCall, analyticsService]);

  const _loadChurnReasons = useCallback(async (dateRange: DateRange): Promise<void> => {
    const reasons = await executeAnalyticsCall(() => 
      analyticsService.getChurnReasons(dateRange)
    );
    setChurnReasons(reasons);
  }, [executeAnalyticsCall, analyticsService]);

  // ============================================================================
  // USAGE ANALYTICS
  // ============================================================================

  const loadUsageAnalytics = useCallback(async (
    dateRange: DateRange,
    companyId?: string
  ): Promise<void> => {
    const analytics = await executeAnalyticsCall(() => 
      companyId 
        ? analyticsService.getUsageAnalyticsByCompany(companyId, dateRange)
        : analyticsService.getUsageAnalytics(dateRange)
    );
    setUsageAnalytics(analytics);
  }, [executeAnalyticsCall, analyticsService]);

  const _loadUsageTrends = useCallback(async (
    dateRange: DateRange,
    metric?: string
  ): Promise<void> => {
    const trends = await executeAnalyticsCall(() => 
      analyticsService.getUsageTrends(dateRange, metric)
    );
    setUsageTrends(trends);
  }, [executeAnalyticsCall, analyticsService]);

  const _loadOverageAnalysis = useCallback(async (dateRange: DateRange): Promise<void> => {
    const analysis = await executeAnalyticsCall(() => 
      analyticsService.getOverageAnalysis(dateRange)
    );
    setOverageAnalysis(analysis);
  }, [executeAnalyticsCall, analyticsService]);

  // ============================================================================
  // MODULE ADOPTION
  // ============================================================================

  const loadModuleAdoption = useCallback(async (
    dateRange: DateRange,
    companyId?: string
  ): Promise<void> => {
    const adoption = await executeAnalyticsCall(() => 
      companyId 
        ? analyticsService.getModuleAdoptionByCompany(companyId, dateRange)
        : analyticsService.getModuleAdoptionMetrics(dateRange)
    );
    setModuleAdoption(adoption);
  }, [executeAnalyticsCall, analyticsService]);

  const _loadModuleRevenue = useCallback(async (dateRange: DateRange): Promise<void> => {
    const revenue = await executeAnalyticsCall(() => 
      analyticsService.getModuleRevenue(dateRange)
    );
    setModuleRevenue(revenue);
  }, [executeAnalyticsCall, analyticsService]);

  // ============================================================================
  // CUSTOMER HEALTH
  // ============================================================================

  const loadCustomerHealth = useCallback(async (companyId: string): Promise<void> => {
    const health = await executeAnalyticsCall(() => 
      analyticsService.getCustomerHealthScore(companyId)
    );
    setCustomerHealth(health);
  }, [executeAnalyticsCall, analyticsService]);

  const _loadCustomerHealthTrends = useCallback(async (
    companyId: string,
    dateRange: DateRange
  ): Promise<void> => {
    const trends = await executeAnalyticsCall(() => 
      analyticsService.getCustomerHealthTrends(companyId, dateRange)
    );
    setCustomerHealthTrends(trends);
  }, [executeAnalyticsCall, analyticsService]);

  // ============================================================================
  // PREDICTIVE ANALYTICS
  // ============================================================================

  const loadPredictiveAnalytics = useCallback(async (): Promise<void> => {
    const analytics = await executeAnalyticsCall(() => 
      analyticsService.getPredictiveAnalytics()
    );
    setPredictiveAnalytics(analytics);
  }, [executeAnalyticsCall, analyticsService]);

  const _loadChurnPredictionModel = useCallback(async (): Promise<void> => {
    const model = await executeAnalyticsCall(() => 
      analyticsService.getChurnPredictionModel()
    );
    setChurnPredictionModel(model);
  }, [executeAnalyticsCall, analyticsService]);

  const _loadRevenueForecastModel = useCallback(async (): Promise<void> => {
    const model = await executeAnalyticsCall(() => 
      analyticsService.getRevenueForecastModel()
    );
    setRevenueForecastModel(model);
  }, [executeAnalyticsCall, analyticsService]);

  const _loadExpansionOpportunities = useCallback(async (): Promise<void> => {
    const opportunities = await executeAnalyticsCall(() => 
      analyticsService.getExpansionOpportunities()
    );
    setExpansionOpportunities(opportunities);
  }, [executeAnalyticsCall, analyticsService]);

  // ============================================================================
  // REAL-TIME ANALYTICS
  // ============================================================================

  const loadRealTimeMetrics = useCallback(async (): Promise<void> => {
    const metrics = await executeAnalyticsCall(() => 
      analyticsService.getRealTimeMetrics()
    );
    setRealTimeMetrics(metrics);
  }, [executeAnalyticsCall, analyticsService]);

  const loadRealTimeAlerts = useCallback(async (): Promise<void> => {
    const alerts = await executeAnalyticsCall(() => 
      analyticsService.getRealTimeAlerts()
    );
    setRealTimeAlerts(alerts);
  }, [executeAnalyticsCall, analyticsService]);

  // ============================================================================
  // REPORT GENERATION
  // ============================================================================

  const generateReport = useCallback(async (
    dateRange: DateRange,
    format: 'pdf' | 'csv' | 'json' = 'pdf'
  ): Promise<Blob> => {
    return executeAnalyticsCall(() => 
      analyticsService.generateAnalyticsReport(dateRange, format)
    );
  }, [executeAnalyticsCall, analyticsService]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    // Data
    subscriptionMetrics,
    subscriptionTrends,
    revenueMetrics,
    revenueForecast,
    revenueByPlan,
    churnMetrics,
    churnPrediction,
    churnReasons,
    usageAnalytics,
    usageTrends,
    overageAnalysis,
    moduleAdoption,
    moduleRevenue,
    customerHealth,
    customerHealthTrends,
    predictiveAnalytics,
    churnPredictionModel,
    revenueForecastModel,
    expansionOpportunities,
    realTimeMetrics,
    realTimeAlerts,
    
    // Loading and Error States
    isLoading,
    error,
    
    // Actions
    loadSubscriptionMetrics,
    loadRevenueMetrics,
    loadChurnMetrics,
    loadUsageAnalytics,
    loadModuleAdoption,
    loadCustomerHealth,
    loadPredictiveAnalytics,
    loadRealTimeMetrics,
    loadRealTimeAlerts,
    generateReport,
    clearError
  };
} 