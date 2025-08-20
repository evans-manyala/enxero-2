import { PaymentMethod, PaymentHistory } from '@/types/subscription';
import { ApiClient } from '@/types/api/client';

export interface PaymentIntent {
  id: string;
  amount: number;
  currency: string;
  status: 'requires_payment_method' | 'requires_confirmation' | 'requires_action' | 'processing' | 'requires_capture' | 'canceled' | 'succeeded';
  clientSecret: string;
  paymentMethod?: PaymentMethod;
  created: Date;
  expiresAt: Date;
}

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

export class PaymentProcessingService {
  private apiClient: ApiClient;

  constructor(apiClient: ApiClient) {
    this.apiClient = apiClient;
  }

  // ============================================================================
  // PAYMENT PROCESSING
  // ============================================================================

  async processPayment(
    invoiceId: string,
    paymentMethod: PaymentMethod,
    options?: {
      amount?: number;
      currency?: string;
      description?: string;
    }
  ): Promise<PaymentHistory> {
    return this.apiClient.post('/subscription/payments/process', {
      invoiceId,
      paymentMethod,
      ...options
    }) as Promise<PaymentHistory>;
  }

  async createPaymentIntent(
    amount: number,
    currency: string,
    paymentMethod: PaymentMethod
  ): Promise<PaymentIntent> {
    return this.apiClient.post('/subscription/payments/intent', {
      amount,
      currency,
      paymentMethod
    }) as Promise<PaymentIntent>;
  }

  async confirmPayment(
    paymentIntentId: string,
    paymentMethod: PaymentMethod
  ): Promise<PaymentHistory> {
    return this.apiClient.post('/subscription/payments/confirm', {
      paymentIntentId,
      paymentMethod
    }) as Promise<PaymentHistory>;
  }

  async refundPayment(
    paymentId: string,
    amount?: number,
    reason?: string
  ): Promise<PaymentHistory> {
    return this.apiClient.post('/subscription/payments/refund', {
      paymentId,
      amount,
      reason
    }) as Promise<PaymentHistory>;
  }

  async capturePayment(
    paymentIntentId: string,
    amount?: number
  ): Promise<PaymentHistory> {
    return this.apiClient.post('/subscription/payments/capture', {
      paymentIntentId,
      amount
    }) as Promise<PaymentHistory>;
  }

  async cancelPayment(paymentIntentId: string): Promise<void> {
    return this.apiClient.post('/subscription/payments/cancel', {
      paymentIntentId
    }) as Promise<void>;
  }

  // ============================================================================
  // PAYMENT METHOD MANAGEMENT
  // ============================================================================

  async updatePaymentMethod(
    companyId: string,
    paymentMethod: PaymentMethod
  ): Promise<PaymentMethod> {
    return this.apiClient.put(`/subscription/companies/${companyId}/payment-method`, paymentMethod) as Promise<PaymentMethod>;
  }

  async getPaymentMethods(companyId: string): Promise<PaymentMethod[]> {
    return this.apiClient.get(`/subscription/companies/${companyId}/payment-methods`) as Promise<PaymentMethod[]>;
  }

  async addPaymentMethod(
    companyId: string,
    paymentMethod: Omit<PaymentMethod, 'id'>
  ): Promise<PaymentMethod> {
    return this.apiClient.post(`/subscription/companies/${companyId}/payment-methods`, paymentMethod) as Promise<PaymentMethod>;
  }

  async deletePaymentMethod(
    companyId: string,
    paymentMethodId: string
  ): Promise<void> {
    return this.apiClient.delete(`/subscription/companies/${companyId}/payment-methods/${paymentMethodId}`) as Promise<void>;
  }

  async setDefaultPaymentMethod(
    companyId: string,
    paymentMethodId: string
  ): Promise<PaymentMethod> {
    return this.apiClient.post(`/subscription/companies/${companyId}/payment-methods/${paymentMethodId}/default`) as Promise<PaymentMethod>;
  }

  // ============================================================================
  // VALIDATION & SECURITY
  // ============================================================================

  async validatePaymentMethod(paymentMethod: PaymentMethod): Promise<ValidationResult> {
    return this.apiClient.post('/subscription/payments/validate', paymentMethod) as Promise<ValidationResult>;
  }

  async validateCard(
    cardNumber: string,
    expiryMonth: number,
    expiryYear: number,
    cvc: string
  ): Promise<ValidationResult> {
    return this.apiClient.post('/subscription/payments/validate-card', {
      cardNumber,
      expiryMonth,
      expiryYear,
      cvc
    }) as Promise<ValidationResult>;
  }

  async getPaymentSecurityToken(): Promise<{ token: string; expiresAt: Date }> {
    return this.apiClient.get('/subscription/payments/security-token') as Promise<{ token: string; expiresAt: Date }>;
  }

  // ============================================================================
  // PAYMENT HISTORY & ANALYTICS
  // ============================================================================

  async getPaymentHistory(
    companyId: string,
    options?: {
      startDate?: Date;
      endDate?: Date;
      status?: string;
      limit?: number;
      offset?: number;
    }
  ): Promise<PaymentHistory[]> {
    const params = new URLSearchParams();
    if (options?.startDate) params.append('startDate', options.startDate.toISOString());
    if (options?.endDate) params.append('endDate', options.endDate.toISOString());
    if (options?.status) params.append('status', options.status);
    if (options?.limit) params.append('limit', options.limit.toString());
    if (options?.offset) params.append('offset', options.offset.toString());

    return this.apiClient.get(`/subscription/companies/${companyId}/payments?${params}`) as Promise<PaymentHistory[]>;
  }

  async getPaymentAnalytics(
    companyId: string,
    dateRange: { start: Date; end: Date }
  ): Promise<{
    totalPayments: number;
    successfulPayments: number;
    failedPayments: number;
    totalAmount: number;
    averagePaymentAmount: number;
    paymentMethods: Record<string, number>;
    dailyPayments: Array<{ date: string; count: number; amount: number }>;
  }> {
    return this.apiClient.get(`/subscription/companies/${companyId}/payment-analytics`, {
      params: {
        startDate: dateRange.start.toISOString(),
        endDate: dateRange.end.toISOString()
      }
    }) as Promise<{
      totalPayments: number;
      successfulPayments: number;
      failedPayments: number;
      totalAmount: number;
      averagePaymentAmount: number;
      paymentMethods: Record<string, number>;
      dailyPayments: Array<{ date: string; count: number; amount: number }>;
    }>;
  }

  // ============================================================================
  // WEBHOOK HANDLING
  // ============================================================================

  async handleWebhook(
    eventType: string,
    eventData: unknown,
    signature: string
  ): Promise<{ processed: boolean; error?: string }> {
    return this.apiClient.post('/subscription/payments/webhook', {
      eventType,
      eventData,
      signature
    }) as Promise<{ processed: boolean; error?: string }>;
  }

  // ============================================================================
  // DISPUTE HANDLING
  // ============================================================================

  async getDisputes(
    companyId: string,
    options?: {
      status?: string;
      startDate?: Date;
      endDate?: Date;
      limit?: number;
      offset?: number;
    }
  ): Promise<Array<{
    id: string;
    paymentId: string;
    amount: number;
    currency: string;
    status: 'needs_response' | 'under_review' | 'won' | 'lost';
    reason: string;
    evidence: Record<string, unknown>;
    created: Date;
    updated: Date;
  }>> {
    const params = new URLSearchParams();
    if (options?.status) params.append('status', options.status);
    if (options?.startDate) params.append('startDate', options.startDate.toISOString());
    if (options?.endDate) params.append('endDate', options.endDate.toISOString());
    if (options?.limit) params.append('limit', options.limit.toString());
    if (options?.offset) params.append('offset', options.offset.toString());

    return this.apiClient.get(`/subscription/companies/${companyId}/disputes?${params}`) as Promise<Array<{
      id: string;
      paymentId: string;
      amount: number;
      currency: string;
      status: 'needs_response' | 'under_review' | 'won' | 'lost';
      reason: string;
      evidence: Record<string, unknown>;
      created: Date;
      updated: Date;
    }>>;
  }

  async respondToDispute(
    disputeId: string,
    evidence: Record<string, unknown>
  ): Promise<{ success: boolean; message: string }> {
    return this.apiClient.post(`/subscription/disputes/${disputeId}/respond`, evidence) as Promise<{ success: boolean; message: string }>;
  }
} 