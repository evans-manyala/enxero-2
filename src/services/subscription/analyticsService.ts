import { ApiClient } from '@/types/api/client';

export interface DateRange {
  start: Date;
  end: Date;
}

export interface SubscriptionMetrics {
  totalSubscriptions: number;
  activeSubscriptions: number;
  trialingSubscriptions: number;
  canceledSubscriptions: number;
  suspendedSubscriptions: number;
  subscriptionGrowth: number;
  trialConversionRate: number;
  averageSubscriptionValue: number;
  subscriptionDistribution: Record<string, number>;
  dailySubscriptions: Array<{
    date: string;
    new: number;
    canceled: number;
    reactivated: number;
  }>;
}

export interface RevenueMetrics {
  mrr: number; // Monthly Recurring Revenue
  arr: number; // Annual Recurring Revenue
  totalRevenue: number;
  mrrGrowth: number;
  arrGrowth: number;
  averageRevenuePerUser: number;
  revenueByPlan: Record<string, number>;
  revenueByMonth: Array<{
    month: string;
    revenue: number;
    growth: number;
  }>;
  revenueTrends: Array<{
    date: string;
    revenue: number;
    subscriptions: number;
  }>;
}

export interface ChurnMetrics {
  churnRate: number;
  churnRateChange: number;
  voluntaryChurnRate: number;
  involuntaryChurnRate: number;
  churnReasons: Record<string, number>;
  churnByPlan: Record<string, number>;
  churnAnalysis: Array<{
    date: string;
    churned: number;
    reactivated: number;
    reason: string;
  }>;
  customerLifetimeValue: number;
  averageCustomerLifespan: number;
}

export interface UsageAnalytics {
  totalUsage: Record<string, number>;
  averageUsage: Record<string, number>;
  usageTrends: Array<{
    date: string;
    usage: Record<string, number>;
  }>;
  usageByPlan: Record<string, Record<string, number>>;
  overageAnalysis: {
    totalOverages: number;
    overageRevenue: number;
    overageByMetric: Record<string, number>;
  };
  usageAlerts: Array<{
    companyId: string;
    metric: string;
    percentage: number;
    timestamp: Date;
  }>;
}

export interface ModuleAdoptionMetrics {
  totalModules: number;
  activeModules: number;
  adoptionRate: number;
  moduleUsage: Record<string, {
    active: number;
    inactive: number;
    adoptionRate: number;
    revenue: number;
  }>;
  moduleTrends: Array<{
    date: string;
    module: string;
    active: number;
    new: number;
    removed: number;
  }>;
}

export interface CustomerHealthScore {
  companyId: string;
  score: number; // 0-100
  factors: {
    paymentReliability: number;
    usageConsistency: number;
    supportInteractions: number;
    featureAdoption: number;
    subscriptionAge: number;
  };
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  recommendations: string[];
  lastUpdated: Date;
}

export interface PredictiveAnalytics {
  churnPrediction: {
    highRiskCompanies: Array<{
      companyId: string;
      riskScore: number;
      reasons: string[];
    }>;
    overallChurnProbability: number;
  };
  revenueForecast: {
    nextMonth: number;
    nextQuarter: number;
    nextYear: number;
    confidence: number;
  };
  usageForecast: {
    nextMonth: Record<string, number>;
    nextQuarter: Record<string, number>;
  };
  expansionOpportunities: Array<{
    companyId: string;
    opportunity: string;
    probability: number;
    estimatedValue: number;
  }>;
}

export class SubscriptionAnalyticsService {
  private apiClient: ApiClient;

  constructor(apiClient: ApiClient) {
    this.apiClient = apiClient;
  }

  // ============================================================================
  // SUBSCRIPTION METRICS
  // ============================================================================

  async getSubscriptionMetrics(dateRange: DateRange): Promise<SubscriptionMetrics> {
    return this.apiClient.get('/subscription/analytics/metrics', {
      params: { 
        startDate: dateRange.start.toISOString(), 
        endDate: dateRange.end.toISOString() 
      }
    }) as Promise<SubscriptionMetrics>;
  }

  async getSubscriptionMetricsByCompany(companyId: string, dateRange: DateRange): Promise<SubscriptionMetrics> {
    return this.apiClient.get(`/subscription/analytics/companies/${companyId}/metrics`, {
      params: { 
        startDate: dateRange.start.toISOString(), 
        endDate: dateRange.end.toISOString() 
      }
    }) as Promise<SubscriptionMetrics>;
  }

  async getSubscriptionTrends(dateRange: DateRange, groupBy: 'day' | 'week' | 'month' = 'day'): Promise<{
    trends: Array<{
      date: string;
      new: number;
      canceled: number;
      active: number;
      total: number;
    }>;
    summary: {
      totalGrowth: number;
      averageGrowth: number;
      peakSubscriptions: number;
    };
  }> {
    return this.apiClient.get('/subscription/analytics/trends', {
      params: { 
        startDate: dateRange.start.toISOString(), 
        endDate: dateRange.end.toISOString(),
        groupBy
      }
    }) as Promise<{
      trends: Array<{
        date: string;
        new: number;
        canceled: number;
        active: number;
        total: number;
      }>;
      summary: {
        totalGrowth: number;
        averageGrowth: number;
        peakSubscriptions: number;
      };
    }>;
  }

  // ============================================================================
  // REVENUE ANALYTICS
  // ============================================================================

  async getRevenueMetrics(dateRange: DateRange): Promise<RevenueMetrics> {
    return this.apiClient.get('/subscription/analytics/revenue', {
      params: { 
        startDate: dateRange.start.toISOString(), 
        endDate: dateRange.end.toISOString() 
      }
    }) as Promise<RevenueMetrics>;
  }

  async getRevenueMetricsByCompany(companyId: string, dateRange: DateRange): Promise<RevenueMetrics> {
    return this.apiClient.get(`/subscription/analytics/companies/${companyId}/revenue`, {
      params: { 
        startDate: dateRange.start.toISOString(), 
        endDate: dateRange.end.toISOString() 
      }
    }) as Promise<RevenueMetrics>;
  }

  async getRevenueForecast(dateRange: DateRange): Promise<{
    forecast: Array<{
      date: string;
      predictedRevenue: number;
      confidence: number;
    }>;
    accuracy: number;
  }> {
    return this.apiClient.get('/subscription/analytics/revenue/forecast', {
      params: { 
        startDate: dateRange.start.toISOString(), 
        endDate: dateRange.end.toISOString() 
      }
    }) as Promise<{
      forecast: Array<{
        date: string;
        predictedRevenue: number;
        confidence: number;
      }>;
      accuracy: number;
    }>;
  }

  async getRevenueByPlan(dateRange: DateRange): Promise<{
    plans: Record<string, {
      revenue: number;
      subscriptions: number;
      averageValue: number;
      growth: number;
    }>;
  }> {
    return this.apiClient.get('/subscription/analytics/revenue/by-plan', {
      params: { 
        startDate: dateRange.start.toISOString(), 
        endDate: dateRange.end.toISOString() 
      }
    }) as Promise<{
      plans: Record<string, {
        revenue: number;
        subscriptions: number;
        averageValue: number;
        growth: number;
      }>;
    }>;
  }

  // ============================================================================
  // CHURN ANALYTICS
  // ============================================================================

  async getChurnMetrics(dateRange: DateRange): Promise<ChurnMetrics> {
    return this.apiClient.get('/subscription/analytics/churn', {
      params: { 
        startDate: dateRange.start.toISOString(), 
        endDate: dateRange.end.toISOString() 
      }
    }) as Promise<ChurnMetrics>;
  }

  async getChurnMetricsByCompany(companyId: string, dateRange: DateRange): Promise<ChurnMetrics> {
    return this.apiClient.get(`/subscription/analytics/companies/${companyId}/churn`, {
      params: { 
        startDate: dateRange.start.toISOString(), 
        endDate: dateRange.end.toISOString() 
      }
    }) as Promise<ChurnMetrics>;
  }

  async getChurnPrediction(companyIds?: string[]): Promise<{
    predictions: Array<{
      companyId: string;
      churnProbability: number;
      riskFactors: string[];
      recommendedActions: string[];
    }>;
    overallRisk: number;
  }> {
    const params = companyIds ? { companyIds: companyIds.join(',') } : {};
    return this.apiClient.get('/subscription/analytics/churn/prediction', { params }) as Promise<{
      predictions: Array<{
        companyId: string;
        churnProbability: number;
        riskFactors: string[];
        recommendedActions: string[];
      }>;
      overallRisk: number;
    }>;
  }

  async getChurnReasons(dateRange: DateRange): Promise<{
    reasons: Record<string, {
      count: number;
      percentage: number;
      averageTimeToChurn: number;
    }>;
    trends: Array<{
      date: string;
      reason: string;
      count: number;
    }>;
  }> {
    return this.apiClient.get('/subscription/analytics/churn/reasons', {
      params: { 
        startDate: dateRange.start.toISOString(), 
        endDate: dateRange.end.toISOString() 
      }
    }) as Promise<{
      reasons: Record<string, {
        count: number;
        percentage: number;
        averageTimeToChurn: number;
      }>;
      trends: Array<{
        date: string;
        reason: string;
        count: number;
      }>;
    }>;
  }

  // ============================================================================
  // USAGE ANALYTICS
  // ============================================================================

  async getUsageAnalytics(dateRange: DateRange): Promise<UsageAnalytics> {
    return this.apiClient.get('/subscription/analytics/usage', {
      params: { 
        startDate: dateRange.start.toISOString(), 
        endDate: dateRange.end.toISOString() 
      }
    }) as Promise<UsageAnalytics>;
  }

  async getUsageAnalyticsByCompany(companyId: string, dateRange: DateRange): Promise<UsageAnalytics> {
    return this.apiClient.get(`/subscription/analytics/companies/${companyId}/usage`, {
      params: { 
        startDate: dateRange.start.toISOString(), 
        endDate: dateRange.end.toISOString() 
      }
    }) as Promise<UsageAnalytics>;
  }

  async getUsageTrends(dateRange: DateRange, metric?: string): Promise<{
    trends: Array<{
      date: string;
      metric: string;
      value: number;
      limit: number;
      percentage: number;
    }>;
    summary: {
      averageUsage: number;
      peakUsage: number;
      overageFrequency: number;
    };
  }> {
    const params: Record<string, string> = { 
      startDate: dateRange.start.toISOString(), 
      endDate: dateRange.end.toISOString() 
    };
    if (metric) params.metric = metric;

    return this.apiClient.get('/subscription/analytics/usage/trends', { params }) as Promise<{
      trends: Array<{
        date: string;
        metric: string;
        value: number;
        limit: number;
        percentage: number;
      }>;
      summary: {
        averageUsage: number;
        peakUsage: number;
        overageFrequency: number;
      };
    }>;
  }

  async getOverageAnalysis(dateRange: DateRange): Promise<{
    totalOverages: number;
    overageRevenue: number;
    overageByMetric: Record<string, {
      count: number;
      revenue: number;
      averageOverage: number;
    }>;
    overageTrends: Array<{
      date: string;
      metric: string;
      overage: number;
      revenue: number;
    }>;
  }> {
    return this.apiClient.get('/subscription/analytics/usage/overages', {
      params: { 
        startDate: dateRange.start.toISOString(), 
        endDate: dateRange.end.toISOString() 
      }
    }) as Promise<{
      totalOverages: number;
      overageRevenue: number;
      overageByMetric: Record<string, {
        count: number;
        revenue: number;
        averageOverage: number;
      }>;
      overageTrends: Array<{
        date: string;
        metric: string;
        overage: number;
        revenue: number;
      }>;
    }>;
  }

  // ============================================================================
  // MODULE ADOPTION ANALYTICS
  // ============================================================================

  async getModuleAdoptionMetrics(dateRange: DateRange): Promise<ModuleAdoptionMetrics> {
    return this.apiClient.get('/subscription/analytics/module-adoption', {
      params: { 
        startDate: dateRange.start.toISOString(), 
        endDate: dateRange.end.toISOString() 
      }
    }) as Promise<ModuleAdoptionMetrics>;
  }

  async getModuleAdoptionByCompany(companyId: string, dateRange: DateRange): Promise<ModuleAdoptionMetrics> {
    return this.apiClient.get(`/subscription/analytics/companies/${companyId}/module-adoption`, {
      params: { 
        startDate: dateRange.start.toISOString(), 
        endDate: dateRange.end.toISOString() 
      }
    }) as Promise<ModuleAdoptionMetrics>;
  }

  async getModuleRevenue(dateRange: DateRange): Promise<{
    modules: Record<string, {
      revenue: number;
      subscriptions: number;
      averageValue: number;
      growth: number;
    }>;
    trends: Array<{
      date: string;
      module: string;
      revenue: number;
      subscriptions: number;
    }>;
  }> {
    return this.apiClient.get('/subscription/analytics/module-revenue', {
      params: { 
        startDate: dateRange.start.toISOString(), 
        endDate: dateRange.end.toISOString() 
      }
    }) as Promise<{
      modules: Record<string, {
        revenue: number;
        subscriptions: number;
        averageValue: number;
        growth: number;
      }>;
      trends: Array<{
        date: string;
        module: string;
        revenue: number;
        subscriptions: number;
      }>;
    }>;
  }

  // ============================================================================
  // CUSTOMER HEALTH SCORING
  // ============================================================================

  async getCustomerHealthScore(companyId: string): Promise<CustomerHealthScore> {
    return this.apiClient.get(`/subscription/analytics/customer-health/${companyId}`) as Promise<CustomerHealthScore>;
  }

  async getCustomerHealthScores(companyIds?: string[]): Promise<{
    scores: CustomerHealthScore[];
    summary: {
      averageScore: number;
      highRiskCount: number;
      lowRiskCount: number;
      riskDistribution: Record<string, number>;
    };
  }> {
    const params = companyIds ? { companyIds: companyIds.join(',') } : {};
    return this.apiClient.get('/subscription/analytics/customer-health', { params }) as Promise<{
      scores: CustomerHealthScore[];
      summary: {
        averageScore: number;
        highRiskCount: number;
        lowRiskCount: number;
        riskDistribution: Record<string, number>;
      };
    }>;
  }

  async getCustomerHealthTrends(companyId: string, dateRange: DateRange): Promise<{
    trends: Array<{
      date: string;
      score: number;
      riskLevel: string;
      factors: Record<string, number>;
    }>;
    recommendations: Array<{
      date: string;
      recommendation: string;
      impact: number;
      implemented: boolean;
    }>;
  }> {
    return this.apiClient.get(`/subscription/analytics/customer-health/${companyId}/trends`, {
      params: { 
        startDate: dateRange.start.toISOString(), 
        endDate: dateRange.end.toISOString() 
      }
    }) as Promise<{
      trends: Array<{
        date: string;
        score: number;
        riskLevel: string;
        factors: Record<string, number>;
      }>;
      recommendations: Array<{
        date: string;
        recommendation: string;
        impact: number;
        implemented: boolean;
      }>;
    }>;
  }

  // ============================================================================
  // PREDICTIVE ANALYTICS
  // ============================================================================

  async getPredictiveAnalytics(): Promise<PredictiveAnalytics> {
    return this.apiClient.get('/subscription/analytics/predictive') as Promise<PredictiveAnalytics>;
  }

  async getChurnPredictionModel(): Promise<{
    accuracy: number;
    precision: number;
    recall: number;
    features: Array<{
      name: string;
      importance: number;
      correlation: number;
    }>;
    predictions: Array<{
      companyId: string;
      probability: number;
      riskFactors: string[];
    }>;
  }> {
    return this.apiClient.get('/subscription/analytics/predictive/churn-model') as Promise<{
      accuracy: number;
      precision: number;
      recall: number;
      features: Array<{
        name: string;
        importance: number;
        correlation: number;
      }>;
      predictions: Array<{
        companyId: string;
        probability: number;
        riskFactors: string[];
      }>;
    }>;
  }

  async getRevenueForecastModel(): Promise<{
    accuracy: number;
    forecast: Array<{
      period: string;
      predictedRevenue: number;
      confidence: number;
      factors: Record<string, number>;
    }>;
    seasonality: Array<{
      month: number;
      factor: number;
    }>;
  }> {
    return this.apiClient.get('/subscription/analytics/predictive/revenue-forecast') as Promise<{
      accuracy: number;
      forecast: Array<{
        period: string;
        predictedRevenue: number;
        confidence: number;
        factors: Record<string, number>;
      }>;
      seasonality: Array<{
        month: number;
        factor: number;
      }>;
    }>;
  }

  async getExpansionOpportunities(): Promise<{
    opportunities: Array<{
      companyId: string;
      opportunity: string;
      probability: number;
      estimatedValue: number;
      factors: string[];
    }>;
    totalOpportunityValue: number;
    averageProbability: number;
  }> {
    return this.apiClient.get('/subscription/analytics/predictive/expansion-opportunities') as Promise<{
      opportunities: Array<{
        companyId: string;
        opportunity: string;
        probability: number;
        estimatedValue: number;
        factors: string[];
      }>;
      totalOpportunityValue: number;
      averageProbability: number;
    }>;
  }

  // ============================================================================
  // COMPREHENSIVE REPORTS
  // ============================================================================

  async getComprehensiveReport(dateRange: DateRange): Promise<{
    subscriptionMetrics: SubscriptionMetrics;
    revenueMetrics: RevenueMetrics;
    churnMetrics: ChurnMetrics;
    usageAnalytics: UsageAnalytics;
    moduleAdoption: ModuleAdoptionMetrics;
    customerHealth: {
      averageScore: number;
      riskDistribution: Record<string, number>;
    };
    predictions: {
      churnRisk: number;
      revenueForecast: number;
      expansionOpportunities: number;
    };
  }> {
    return this.apiClient.get('/subscription/analytics/comprehensive-report', {
      params: { 
        startDate: dateRange.start.toISOString(), 
        endDate: dateRange.end.toISOString() 
      }
    }) as Promise<{
      subscriptionMetrics: SubscriptionMetrics;
      revenueMetrics: RevenueMetrics;
      churnMetrics: ChurnMetrics;
      usageAnalytics: UsageAnalytics;
      moduleAdoption: ModuleAdoptionMetrics;
      customerHealth: {
        averageScore: number;
        riskDistribution: Record<string, number>;
      };
      predictions: {
        churnRisk: number;
        revenueForecast: number;
        expansionOpportunities: number;
      };
    }>;
  }

  async generateAnalyticsReport(
    dateRange: DateRange,
    format: 'pdf' | 'csv' | 'json' = 'pdf'
  ): Promise<Blob> {
    return this.apiClient.get('/subscription/analytics/report', {
      params: { 
        startDate: dateRange.start.toISOString(), 
        endDate: dateRange.end.toISOString(),
        format
      },
      responseType: 'blob'
    }) as Promise<Blob>;
  }

  // ============================================================================
  // REAL-TIME ANALYTICS
  // ============================================================================

  async getRealTimeMetrics(): Promise<{
    activeSubscriptions: number;
    currentRevenue: number;
    todaySignups: number;
    todayChurn: number;
    systemHealth: {
      uptime: number;
      performance: number;
      errors: number;
    };
  }> {
    return this.apiClient.get('/subscription/analytics/realtime') as Promise<{
      activeSubscriptions: number;
      currentRevenue: number;
      todaySignups: number;
      todayChurn: number;
      systemHealth: {
        uptime: number;
        performance: number;
        errors: number;
      };
    }>;
  }

  async getRealTimeAlerts(): Promise<Array<{
    id: string;
    type: 'churn_risk' | 'usage_spike' | 'payment_failure' | 'system_issue';
    severity: 'low' | 'medium' | 'high' | 'critical';
    message: string;
    companyId?: string;
    timestamp: Date;
    acknowledged: boolean;
  }>> {
    return this.apiClient.get('/subscription/analytics/realtime/alerts') as Promise<Array<{
      id: string;
      type: 'churn_risk' | 'usage_spike' | 'payment_failure' | 'system_issue';
      severity: 'low' | 'medium' | 'high' | 'critical';
      message: string;
      companyId?: string;
      timestamp: Date;
      acknowledged: boolean;
    }>>;
  }
} 