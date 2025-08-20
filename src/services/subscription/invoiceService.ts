import { Invoice, InvoiceItem } from '@/types/subscription';
import { ApiClient } from '@/types/api/client';

export interface InvoiceOptions {
  dueDate?: Date;
  currency?: string;
  discounts?: Array<{
    name: string;
    type: 'percentage' | 'fixed';
    value: number;
  }>;
  taxes?: Array<{
    name: string;
    rate: number;
    type: 'vat' | 'gst' | 'sales_tax' | 'other';
  }>;
  notes?: string;
  autoSend?: boolean;
}

export interface InvoiceTemplate {
  id: string;
  name: string;
  subject: string;
  body: string;
  footer?: string;
  isDefault: boolean;
}

export class InvoiceService {
  private apiClient: ApiClient;

  constructor(apiClient: ApiClient) {
    this.apiClient = apiClient;
  }

  // ============================================================================
  // INVOICE CRUD OPERATIONS
  // ============================================================================

  async createInvoice(
    companyId: string,
    subscriptionId: string,
    items: InvoiceItem[],
    options?: InvoiceOptions
  ): Promise<Invoice> {
    return this.apiClient.post('/subscription/invoices', {
      companyId,
      subscriptionId,
      items,
      ...options
    }) as Promise<Invoice>;
  }

  async getInvoice(invoiceId: string): Promise<Invoice> {
    return this.apiClient.get(`/subscription/invoices/${invoiceId}`) as Promise<Invoice>;
  }

  async updateInvoice(
    invoiceId: string,
    updates: Partial<Invoice>
  ): Promise<Invoice> {
    return this.apiClient.put(`/subscription/invoices/${invoiceId}`, updates) as Promise<Invoice>;
  }

  async voidInvoice(invoiceId: string, reason?: string): Promise<Invoice> {
    return this.apiClient.post(`/subscription/invoices/${invoiceId}/void`, { reason }) as Promise<Invoice>;
  }

  async deleteInvoice(invoiceId: string): Promise<void> {
    return this.apiClient.delete(`/subscription/invoices/${invoiceId}`) as Promise<void>;
  }

  // ============================================================================
  // INVOICE ACTIONS
  // ============================================================================

  async sendInvoice(
    invoiceId: string,
    options?: {
      email?: string;
      includePaymentLink?: boolean;
      templateId?: string;
    }
  ): Promise<{ success: boolean; message: string }> {
    return this.apiClient.post(`/subscription/invoices/${invoiceId}/send`, options) as Promise<{ success: boolean; message: string }>;
  }

  async generateInvoicePDF(invoiceId: string): Promise<Blob> {
    return this.apiClient.get(`/subscription/invoices/${invoiceId}/pdf`, {
      responseType: 'blob'
    }) as Promise<Blob>;
  }

  async downloadInvoice(invoiceId: string, format: 'pdf' | 'csv' | 'json' = 'pdf'): Promise<Blob> {
    return this.apiClient.get(`/subscription/invoices/${invoiceId}/download`, {
      params: { format },
      responseType: 'blob'
    }) as Promise<Blob>;
  }

  async markAsPaid(invoiceId: string, paymentDetails?: {
    amount: number;
    method: string;
    transactionId?: string;
    paidDate?: Date;
  }): Promise<Invoice> {
    return this.apiClient.post(`/subscription/invoices/${invoiceId}/mark-paid`, paymentDetails) as Promise<Invoice>;
  }

  async addInvoiceItem(
    invoiceId: string,
    item: Omit<InvoiceItem, 'id'>
  ): Promise<Invoice> {
    return this.apiClient.post(`/subscription/invoices/${invoiceId}/items`, item) as Promise<Invoice>;
  }

  async updateInvoiceItem(
    invoiceId: string,
    itemId: string,
    updates: Partial<InvoiceItem>
  ): Promise<Invoice> {
    return this.apiClient.put(`/subscription/invoices/${invoiceId}/items/${itemId}`, updates) as Promise<Invoice>;
  }

  async removeInvoiceItem(invoiceId: string, itemId: string): Promise<Invoice> {
    return this.apiClient.delete(`/subscription/invoices/${invoiceId}/items/${itemId}`) as Promise<Invoice>;
  }

  // ============================================================================
  // INVOICE HISTORY & SEARCH
  // ============================================================================

  async getInvoiceHistory(
    companyId: string,
    options?: {
      status?: string;
      startDate?: Date;
      endDate?: Date;
      limit?: number;
      offset?: number;
      search?: string;
    }
  ): Promise<Invoice[]> {
    const params = new URLSearchParams();
    if (options?.status) params.append('status', options.status);
    if (options?.startDate) params.append('startDate', options.startDate.toISOString());
    if (options?.endDate) params.append('endDate', options.endDate.toISOString());
    if (options?.limit) params.append('limit', options.limit.toString());
    if (options?.offset) params.append('offset', options.offset.toString());
    if (options?.search) params.append('search', options.search);

    return this.apiClient.get(`/subscription/companies/${companyId}/invoices?${params}`) as Promise<Invoice[]>;
  }

  async searchInvoices(
    companyId: string,
    query: string,
    options?: {
      status?: string;
      startDate?: Date;
      endDate?: Date;
      limit?: number;
      offset?: number;
    }
  ): Promise<Invoice[]> {
    const params = new URLSearchParams({ query });
    if (options?.status) params.append('status', options.status);
    if (options?.startDate) params.append('startDate', options.startDate.toISOString());
    if (options?.endDate) params.append('endDate', options.endDate.toISOString());
    if (options?.limit) params.append('limit', options.limit.toString());
    if (options?.offset) params.append('offset', options.offset.toString());

    return this.apiClient.get(`/subscription/companies/${companyId}/invoices/search?${params}`) as Promise<Invoice[]>;
  }

  // ============================================================================
  // INVOICE TEMPLATES
  // ============================================================================

  async getInvoiceTemplates(companyId: string): Promise<InvoiceTemplate[]> {
    return this.apiClient.get(`/subscription/companies/${companyId}/invoice-templates`) as Promise<InvoiceTemplate[]>;
  }

  async createInvoiceTemplate(
    companyId: string,
    template: Omit<InvoiceTemplate, 'id'>
  ): Promise<InvoiceTemplate> {
    return this.apiClient.post(`/subscription/companies/${companyId}/invoice-templates`, template) as Promise<InvoiceTemplate>;
  }

  async updateInvoiceTemplate(
    companyId: string,
    templateId: string,
    updates: Partial<InvoiceTemplate>
  ): Promise<InvoiceTemplate> {
    return this.apiClient.put(`/subscription/companies/${companyId}/invoice-templates/${templateId}`, updates) as Promise<InvoiceTemplate>;
  }

  async deleteInvoiceTemplate(companyId: string, templateId: string): Promise<void> {
    return this.apiClient.delete(`/subscription/companies/${companyId}/invoice-templates/${templateId}`) as Promise<void>;
  }

  async setDefaultTemplate(companyId: string, templateId: string): Promise<InvoiceTemplate> {
    return this.apiClient.post(`/subscription/companies/${companyId}/invoice-templates/${templateId}/default`) as Promise<InvoiceTemplate>;
  }

  // ============================================================================
  // INVOICE ANALYTICS
  // ============================================================================

  async getInvoiceAnalytics(
    companyId: string,
    dateRange: { start: Date; end: Date }
  ): Promise<{
    totalInvoices: number;
    totalAmount: number;
    paidInvoices: number;
    unpaidInvoices: number;
    overdueInvoices: number;
    averageInvoiceAmount: number;
    paymentRate: number;
    dailyInvoices: Array<{ date: string; count: number; amount: number }>;
    statusBreakdown: Record<string, number>;
  }> {
    return this.apiClient.get(`/subscription/companies/${companyId}/invoice-analytics`, {
      params: {
        startDate: dateRange.start.toISOString(),
        endDate: dateRange.end.toISOString()
      }
    }) as Promise<{
      totalInvoices: number;
      totalAmount: number;
      paidInvoices: number;
      unpaidInvoices: number;
      overdueInvoices: number;
      averageInvoiceAmount: number;
      paymentRate: number;
      dailyInvoices: Array<{ date: string; count: number; amount: number }>;
      statusBreakdown: Record<string, number>;
    }>;
  }

  async getInvoiceReport(
    companyId: string,
    options?: {
      startDate?: Date;
      endDate?: Date;
      status?: string;
      format?: 'pdf' | 'csv' | 'json';
    }
  ): Promise<Blob> {
    const params = new URLSearchParams();
    if (options?.startDate) params.append('startDate', options.startDate.toISOString());
    if (options?.endDate) params.append('endDate', options.endDate.toISOString());
    if (options?.status) params.append('status', options.status);
    if (options?.format) params.append('format', options.format);

    return this.apiClient.get(`/subscription/companies/${companyId}/invoice-report?${params}`, {
      responseType: 'blob'
    }) as Promise<Blob>;
  }

  // ============================================================================
  // BULK OPERATIONS
  // ============================================================================

  async bulkSendInvoices(
    companyId: string,
    invoiceIds: string[],
    options?: {
      templateId?: string;
      includePaymentLink?: boolean;
    }
  ): Promise<{
    success: number;
    failed: number;
    results: Array<{ invoiceId: string; success: boolean; error?: string }>;
  }> {
    return this.apiClient.post(`/subscription/companies/${companyId}/invoices/bulk-send`, {
      invoiceIds,
      ...options
    }) as Promise<{
      success: number;
      failed: number;
      results: Array<{ invoiceId: string; success: boolean; error?: string }>;
    }>;
  }

  async bulkDownloadInvoices(
    companyId: string,
    invoiceIds: string[],
    format: 'pdf' | 'zip' = 'zip'
  ): Promise<Blob> {
    return this.apiClient.post(`/subscription/companies/${companyId}/invoices/bulk-download`, {
      invoiceIds,
      format
    }, {
      responseType: 'blob'
    }) as Promise<Blob>;
  }

  async bulkUpdateInvoices(
    companyId: string,
    invoiceIds: string[],
    updates: Partial<Invoice>
  ): Promise<{
    success: number;
    failed: number;
    results: Array<{ invoiceId: string; success: boolean; error?: string }>;
  }> {
    return this.apiClient.put(`/subscription/companies/${companyId}/invoices/bulk-update`, {
      invoiceIds,
      updates
    }) as Promise<{
      success: number;
      failed: number;
      results: Array<{ invoiceId: string; success: boolean; error?: string }>;
    }>;
  }
} 