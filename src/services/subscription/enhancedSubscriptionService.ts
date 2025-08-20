import {
  EnhancedSubscriptionPlan,
  CompanySubscription,
  SubscriptionUsage,
  ActiveModule,
  Invoice,
  PaymentHistory,
  PaymentMethod,
  BillingAddress
} from '@/types/subscription/enhanced-plan';
import { ApiClient } from '@/types/api/client';

export class EnhancedSubscriptionService {
  private apiClient: ApiClient;

  constructor(apiClient: ApiClient) {
    this.apiClient = apiClient;
  }

  // ============================================================================
  // SUBSCRIPTION PLANS
  // ============================================================================

  async getSubscriptionPlans(): Promise<EnhancedSubscriptionPlan[]> {
    return this.apiClient.get('/subscription/plans') as Promise<EnhancedSubscriptionPlan[]>;
  }

  async getSubscriptionPlan(planId: string): Promise<EnhancedSubscriptionPlan> {
    return this.apiClient.get(`/subscription/plans/${planId}`) as Promise<EnhancedSubscriptionPlan>;
  }

  async createSubscriptionPlan(plan: Omit<EnhancedSubscriptionPlan, 'id'>): Promise<EnhancedSubscriptionPlan> {
    return this.apiClient.post('/subscription/plans', plan) as Promise<EnhancedSubscriptionPlan>;
  }

  async updateSubscriptionPlan(planId: string, updates: Partial<EnhancedSubscriptionPlan>): Promise<EnhancedSubscriptionPlan> {
    return this.apiClient.put(`/subscription/plans/${planId}`, updates) as Promise<EnhancedSubscriptionPlan>;
  }

  async deleteSubscriptionPlan(planId: string): Promise<void> {
    return this.apiClient.delete(`/subscription/plans/${planId}`) as Promise<void>;
  }

  // ============================================================================
  // COMPANY SUBSCRIPTIONS
  // ============================================================================

  async getCompanySubscription(companyId: string): Promise<CompanySubscription> {
    return this.apiClient.get(`/subscription/companies/${companyId}`) as Promise<CompanySubscription>;
  }

  async createSubscription(
    companyId: string,
    planId: string,
    options: {
      billingCycle: 'monthly' | 'yearly' | 'quarterly';
      paymentMethod: PaymentMethod;
      billingAddress: BillingAddress;
      trialDays?: number;
      autoRenew?: boolean;
      customSettings?: Record<string, unknown>;
    }
  ): Promise<CompanySubscription> {
    return this.apiClient.post('/subscription/companies', {
      companyId,
      planId,
      ...options
    }) as Promise<CompanySubscription>;
  }

  async updateSubscription(
    companyId: string,
    updates: Partial<CompanySubscription>
  ): Promise<CompanySubscription> {
    return this.apiClient.put(`/subscription/companies/${companyId}`, updates) as Promise<CompanySubscription>;
  }

  async cancelSubscription(
    companyId: string,
    options: {
      cancelAtPeriodEnd?: boolean;
      reason?: string;
      feedback?: string;
    }
  ): Promise<CompanySubscription> {
    return this.apiClient.post(`/subscription/companies/${companyId}/cancel`, options) as Promise<CompanySubscription>;
  }

  async reactivateSubscription(companyId: string): Promise<CompanySubscription> {
    return this.apiClient.post(`/subscription/companies/${companyId}/reactivate`) as Promise<CompanySubscription>;
  }

  async suspendSubscription(companyId: string, reason?: string): Promise<CompanySubscription> {
    return this.apiClient.post(`/subscription/companies/${companyId}/suspend`, { reason }) as Promise<CompanySubscription>;
  }

  async upgradeSubscription(
    companyId: string,
    newPlanId: string,
    options?: {
      immediate?: boolean;
      prorate?: boolean;
    }
  ): Promise<CompanySubscription> {
    return this.apiClient.post(`/subscription/companies/${companyId}/upgrade`, {
      newPlanId,
      ...options
    }) as Promise<CompanySubscription>;
  }

  async downgradeSubscription(
    companyId: string,
    newPlanId: string,
    options?: {
      immediate?: boolean;
      prorate?: boolean;
    }
  ): Promise<CompanySubscription> {
    return this.apiClient.post(`/subscription/companies/${companyId}/downgrade`, {
      newPlanId,
      ...options
    }) as Promise<CompanySubscription>;
  }

  // ============================================================================
  // MODULE MANAGEMENT
  // ============================================================================

  async addModule(
    companyId: string,
    moduleId: string,
    options?: {
      trialDays?: number;
      customSettings?: Record<string, unknown>;
    }
  ): Promise<ActiveModule> {
    return this.apiClient.post(`/subscription/companies/${companyId}/modules`, {
      moduleId,
      ...options
    }) as Promise<ActiveModule>;
  }

  async removeModule(
    companyId: string,
    moduleId: string,
    options?: {
      retainData?: boolean;
      dataRetentionDays?: number;
    }
  ): Promise<void> {
    return this.apiClient.delete(`/subscription/companies/${companyId}/modules/${moduleId}`, {
      data: options
    }) as Promise<void>;
  }

  async updateModuleSettings(
    companyId: string,
    moduleId: string,
    settings: Record<string, unknown>
  ): Promise<ActiveModule> {
    return this.apiClient.put(`/subscription/companies/${companyId}/modules/${moduleId}/settings`, settings) as Promise<ActiveModule>;
  }

  async getActiveModules(companyId: string): Promise<ActiveModule[]> {
    return this.apiClient.get(`/subscription/companies/${companyId}/modules`) as Promise<ActiveModule[]>;
  }

  // ============================================================================
  // USAGE TRACKING
  // ============================================================================

  async getUsage(companyId: string): Promise<SubscriptionUsage> {
    return this.apiClient.get(`/subscription/companies/${companyId}/usage`) as Promise<SubscriptionUsage>;
  }

  async updateUsage(
    companyId: string,
    usage: Partial<SubscriptionUsage>
  ): Promise<SubscriptionUsage> {
    return this.apiClient.put(`/subscription/companies/${companyId}/usage`, usage) as Promise<SubscriptionUsage>;
  }

  async incrementUsage(
    companyId: string,
    metric: keyof SubscriptionUsage,
    amount: number
  ): Promise<SubscriptionUsage> {
    return this.apiClient.post(`/subscription/companies/${companyId}/usage/increment`, {
      metric,
      amount
    }) as Promise<SubscriptionUsage>;
  }

  async resetUsage(companyId: string, metric?: keyof SubscriptionUsage): Promise<SubscriptionUsage> {
    const params = metric ? `?metric=${metric}` : '';
    return this.apiClient.post(`/subscription/companies/${companyId}/usage/reset${params}`) as Promise<SubscriptionUsage>;
  }

  // ============================================================================
  // BILLING & PAYMENTS
  // ============================================================================

  async getInvoices(
    companyId: string,
    options?: {
      status?: string;
      startDate?: Date;
      endDate?: Date;
      limit?: number;
      offset?: number;
    }
  ): Promise<Invoice[]> {
    const params = new URLSearchParams();
    if (options?.status) params.append('status', options.status);
    if (options?.startDate) params.append('startDate', options.startDate.toISOString());
    if (options?.endDate) params.append('endDate', options.endDate.toISOString());
    if (options?.limit) params.append('limit', options.limit.toString());
    if (options?.offset) params.append('offset', options.offset.toString());

    return this.apiClient.get(`/subscription/companies/${companyId}/invoices?${params}`) as Promise<Invoice[]>;
  }

  async getInvoice(invoiceId: string): Promise<Invoice> {
    return this.apiClient.get(`/subscription/invoices/${invoiceId}`) as Promise<Invoice>;
  }

  async getPaymentHistory(
    companyId: string,
    options?: {
      startDate?: Date;
      endDate?: Date;
      limit?: number;
      offset?: number;
    }
  ): Promise<PaymentHistory[]> {
    const params = new URLSearchParams();
    if (options?.startDate) params.append('startDate', options.startDate.toISOString());
    if (options?.endDate) params.append('endDate', options.endDate.toISOString());
    if (options?.limit) params.append('limit', options.limit.toString());
    if (options?.offset) params.append('offset', options.offset.toString());

    return this.apiClient.get(`/subscription/companies/${companyId}/payments?${params}`) as Promise<PaymentHistory[]>;
  }

  async updatePaymentMethod(
    companyId: string,
    paymentMethod: PaymentMethod
  ): Promise<PaymentMethod> {
    return this.apiClient.put(`/subscription/companies/${companyId}/payment-method`, paymentMethod) as Promise<PaymentMethod>;
  }

  async getPaymentMethods(companyId: string): Promise<PaymentMethod[]> {
    return this.apiClient.get(`/subscription/companies/${companyId}/payment-methods`) as Promise<PaymentMethod[]>;
  }

  async deletePaymentMethod(
    companyId: string,
    paymentMethodId: string
  ): Promise<void> {
    return this.apiClient.delete(`/subscription/companies/${companyId}/payment-methods/${paymentMethodId}`) as Promise<void>;
  }

  // ============================================================================
  // SETTINGS MANAGEMENT
  // ============================================================================

  async updateSubscriptionSettings(
    companyId: string,
    settings: Record<string, unknown>
  ): Promise<CompanySubscription> {
    return this.apiClient.put(`/subscription/companies/${companyId}/settings`, settings) as Promise<CompanySubscription>;
  }

  async getSubscriptionSettings(companyId: string): Promise<Record<string, unknown>> {
    return this.apiClient.get(`/subscription/companies/${companyId}/settings`) as Promise<Record<string, unknown>>;
  }

  // ============================================================================
  // ANALYTICS & REPORTING
  // ============================================================================

  async getSubscriptionAnalytics(
    companyId: string,
    dateRange: { start: Date; end: Date }
  ): Promise<{
    usageTrends: Record<string, number[]>;
    billingHistory: Record<string, number>;
    moduleUsage: Record<string, number>;
  }> {
    return this.apiClient.get(`/subscription/companies/${companyId}/analytics`, {
      params: {
        startDate: dateRange.start.toISOString(),
        endDate: dateRange.end.toISOString()
      }
    }) as Promise<{
      usageTrends: Record<string, number[]>;
      billingHistory: Record<string, number>;
      moduleUsage: Record<string, number>;
    }>;
  }

  async getUsageReport(
    companyId: string,
    options?: {
      startDate?: Date;
      endDate?: Date;
      groupBy?: 'day' | 'week' | 'month';
    }
  ): Promise<{
    data: Array<{
      date: string;
      usage: Record<string, number>;
    }>;
    summary: Record<string, number>;
  }> {
    const params = new URLSearchParams();
    if (options?.startDate) params.append('startDate', options.startDate.toISOString());
    if (options?.endDate) params.append('endDate', options.endDate.toISOString());
    if (options?.groupBy) params.append('groupBy', options.groupBy);

    return this.apiClient.get(`/subscription/companies/${companyId}/usage-report?${params}`) as Promise<{
      data: Array<{
        date: string;
        usage: Record<string, number>;
      }>;
      summary: Record<string, number>;
    }>;
  }
} 