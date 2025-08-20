import { Invoice } from '@/types/subscription';
import { ApiClient } from '@/types/api/client';

export interface NotificationTemplate {
  id: string;
  name: string;
  type: 'email' | 'sms' | 'in_app';
  subject?: string;
  body: string;
  variables: string[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface NotificationRequest {
  companyId: string;
  type: 'trial_ending' | 'payment_failed' | 'subscription_suspended' | 'usage_limit' | 'billing_reminder' | 'subscription_reactivated';
  recipients: string[];
  templateId?: string;
  variables: Record<string, unknown>;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  channels: ('email' | 'sms' | 'in_app')[];
}

export interface NotificationResult {
  id: string;
  success: boolean;
  message: string;
  delivered: boolean;
  deliveredAt?: Date;
  failureReason?: string;
  channel: 'email' | 'sms' | 'in_app';
  recipient: string;
}

export interface NotificationHistory {
  id: string;
  companyId: string;
  type: string;
  recipient: string;
  channel: 'email' | 'sms' | 'in_app';
  status: 'pending' | 'sent' | 'delivered' | 'failed';
  sentAt?: Date;
  deliveredAt?: Date;
  failureReason?: string;
  metadata: Record<string, unknown>;
}

export class SubscriptionNotificationService {
  private apiClient: ApiClient;

  constructor(apiClient: ApiClient) {
    this.apiClient = apiClient;
  }

  // ============================================================================
  // NOTIFICATION SENDING
  // ============================================================================

  async sendTrialEndingNotification(companyId: string, daysLeft: number): Promise<NotificationResult[]> {
    const notification: NotificationRequest = {
      companyId,
      type: 'trial_ending',
      recipients: await this.getCompanyRecipients(companyId),
      variables: {
        daysLeft,
        actionUrl: `/workspace/settings/manage-plan`,
        supportUrl: `/support`
      },
      priority: 'high',
      channels: ['email', 'in_app']
    };

    return this.sendNotification(notification);
  }

  async sendPaymentFailedNotification(companyId: string, invoice?: Invoice): Promise<NotificationResult[]> {
    const notification: NotificationRequest = {
      companyId,
      type: 'payment_failed',
      recipients: await this.getCompanyRecipients(companyId),
      variables: {
        invoiceNumber: invoice?.invoiceNumber || 'N/A',
        amount: invoice?.totalAmount || 0,
        actionUrl: `/workspace/settings/billing`,
        supportUrl: `/support`
      },
      priority: 'urgent',
      channels: ['email', 'sms', 'in_app']
    };

    return this.sendNotification(notification);
  }

  async sendSubscriptionSuspendedNotification(companyId: string): Promise<NotificationResult[]> {
    const notification: NotificationRequest = {
      companyId,
      type: 'subscription_suspended',
      recipients: await this.getCompanyRecipients(companyId),
      variables: {
        actionUrl: `/workspace/settings/billing`,
        supportUrl: `/support`
      },
      priority: 'urgent',
      channels: ['email', 'sms', 'in_app']
    };

    return this.sendNotification(notification);
  }

  async sendUsageLimitNotification(
    companyId: string,
    metric: string,
    percentage: number
  ): Promise<NotificationResult[]> {
    const notification: NotificationRequest = {
      companyId,
      type: 'usage_limit',
      recipients: await this.getCompanyRecipients(companyId),
      variables: {
        metric,
        percentage,
        actionUrl: `/workspace/settings/manage-plan`,
        usageUrl: `/workspace/settings/billing`
      },
      priority: 'medium',
      channels: ['email', 'in_app']
    };

    return this.sendNotification(notification);
  }

  async sendBillingReminder(companyId: string, daysUntilBilling: number): Promise<NotificationResult[]> {
    const notification: NotificationRequest = {
      companyId,
      type: 'billing_reminder',
      recipients: await this.getCompanyRecipients(companyId),
      variables: {
        daysUntilBilling,
        actionUrl: `/workspace/settings/billing`
      },
      priority: 'medium',
      channels: ['email', 'in_app']
    };

    return this.sendNotification(notification);
  }

  async sendSubscriptionReactivatedNotification(companyId: string): Promise<NotificationResult[]> {
    const notification: NotificationRequest = {
      companyId,
      type: 'subscription_reactivated',
      recipients: await this.getCompanyRecipients(companyId),
      variables: {
        actionUrl: `/workspace/settings/billing`
      },
      priority: 'low',
      channels: ['email', 'in_app']
    };

    return this.sendNotification(notification);
  }

  // ============================================================================
  // CUSTOM NOTIFICATIONS
  // ============================================================================

  async sendCustomNotification(
    companyId: string,
    type: string,
    message: string,
    options?: {
      recipients?: string[];
      priority?: 'low' | 'medium' | 'high' | 'urgent';
      channels?: ('email' | 'sms' | 'in_app')[];
      variables?: Record<string, unknown>;
    }
  ): Promise<NotificationResult[]> {
    const notification: NotificationRequest = {
      companyId,
      type: type as 'trial_ending' | 'payment_failed' | 'subscription_suspended' | 'usage_limit' | 'billing_reminder' | 'subscription_reactivated',
      recipients: options?.recipients || await this.getCompanyRecipients(companyId),
      variables: {
        message,
        ...options?.variables
      },
      priority: options?.priority || 'medium',
      channels: options?.channels || ['email', 'in_app']
    };

    return this.sendNotification(notification);
  }

  // ============================================================================
  // TEMPLATE MANAGEMENT
  // ============================================================================

  async getNotificationTemplates(companyId: string): Promise<NotificationTemplate[]> {
    return this.apiClient.get(`/subscription/companies/${companyId}/notification-templates`) as Promise<NotificationTemplate[]>;
  }

  async createNotificationTemplate(
    companyId: string,
    template: Omit<NotificationTemplate, 'id' | 'createdAt' | 'updatedAt'>
  ): Promise<NotificationTemplate> {
    return this.apiClient.post(`/subscription/companies/${companyId}/notification-templates`, template) as Promise<NotificationTemplate>;
  }

  async updateNotificationTemplate(
    companyId: string,
    templateId: string,
    updates: Partial<NotificationTemplate>
  ): Promise<NotificationTemplate> {
    return this.apiClient.put(`/subscription/companies/${companyId}/notification-templates/${templateId}`, updates) as Promise<NotificationTemplate>;
  }

  async deleteNotificationTemplate(companyId: string, templateId: string): Promise<void> {
    return this.apiClient.delete(`/subscription/companies/${companyId}/notification-templates/${templateId}`) as Promise<void>;
  }

  async setDefaultTemplate(companyId: string, templateId: string, type: string): Promise<NotificationTemplate> {
    return this.apiClient.post(`/subscription/companies/${companyId}/notification-templates/${templateId}/default`, {
      type
    }) as Promise<NotificationTemplate>;
  }

  // ============================================================================
  // NOTIFICATION HISTORY
  // ============================================================================

  async getNotificationHistory(
    companyId: string,
    options?: {
      type?: string;
      status?: string;
      startDate?: Date;
      endDate?: Date;
      limit?: number;
      offset?: number;
    }
  ): Promise<NotificationHistory[]> {
    const params = new URLSearchParams();
    if (options?.type) params.append('type', options.type);
    if (options?.status) params.append('status', options.status);
    if (options?.startDate) params.append('startDate', options.startDate.toISOString());
    if (options?.endDate) params.append('endDate', options.endDate.toISOString());
    if (options?.limit) params.append('limit', options.limit.toString());
    if (options?.offset) params.append('offset', options.offset.toString());

    return this.apiClient.get(`/subscription/companies/${companyId}/notification-history?${params}`) as Promise<NotificationHistory[]>;
  }

  async getNotificationStats(
    companyId: string,
    dateRange: { start: Date; end: Date }
  ): Promise<{
    totalSent: number;
    totalDelivered: number;
    totalFailed: number;
    deliveryRate: number;
    byType: Record<string, number>;
    byChannel: Record<string, number>;
    dailyStats: Array<{ date: string; sent: number; delivered: number; failed: number }>;
  }> {
    return this.apiClient.get(`/subscription/companies/${companyId}/notification-stats`, {
      params: {
        startDate: dateRange.start.toISOString(),
        endDate: dateRange.end.toISOString()
      }
    }) as Promise<{
      totalSent: number;
      totalDelivered: number;
      totalFailed: number;
      deliveryRate: number;
      byType: Record<string, number>;
      byChannel: Record<string, number>;
      dailyStats: Array<{ date: string; sent: number; delivered: number; failed: number }>;
    }>;
  }

  // ============================================================================
  // BULK OPERATIONS
  // ============================================================================

  async sendBulkNotifications(
    companyIds: string[],
    notification: Omit<NotificationRequest, 'companyId'>
  ): Promise<{
    success: number;
    failed: number;
    results: Array<{ companyId: string; success: boolean; error?: string }>;
  }> {
    return this.apiClient.post('/subscription/notifications/bulk-send', {
      companyIds,
      notification
    }) as Promise<{
      success: number;
      failed: number;
      results: Array<{ companyId: string; success: boolean; error?: string }>;
    }>;
  }

  async resendFailedNotifications(
    companyId: string,
    notificationIds: string[]
  ): Promise<{
    success: number;
    failed: number;
    results: Array<{ notificationId: string; success: boolean; error?: string }>;
  }> {
    return this.apiClient.post(`/subscription/companies/${companyId}/notifications/resend`, {
      notificationIds
    }) as Promise<{
      success: number;
      failed: number;
      results: Array<{ notificationId: string; success: boolean; error?: string }>;
    }>;
  }

  // ============================================================================
  // PRIVATE METHODS
  // ============================================================================

  private sendNotification(notification: NotificationRequest): Promise<NotificationResult[]> {
    return (this.apiClient.post('/subscription/notifications/send', notification) as Promise<NotificationResult[]>)
      .catch((error: unknown) => {
        console.error('Failed to send notification:', error);
        return [{
          id: this.generateId(),
          success: false,
          message: 'Failed to send notification',
          delivered: false,
          failureReason: error instanceof Error ? error.message : 'Unknown error',
          channel: 'email',
          recipient: notification.recipients[0] || ''
        }];
      });
  }

  private async getCompanyRecipients(companyId: string): Promise<string[]> {
    try {
      // Get company users who should receive notifications
      const users = await (this.apiClient.get(`/subscription/companies/${companyId}/notification-recipients`) as Promise<Array<{ email: string }>>);
      return users.map((user) => user.email).filter(Boolean);
    } catch (error) {
      console.error('Failed to get company recipients:', error);
      return [];
    }
  }

  private generateId(): string {
    return Math.random().toString(36).substr(2, 9);
  }

  // ============================================================================
  // NOTIFICATION TEMPLATES (Default templates)
  // ============================================================================

  getDefaultTemplates(): Record<string, NotificationTemplate> {
    return {
      trial_ending: {
        id: 'trial_ending_default',
        name: 'Trial Ending',
        type: 'email',
        subject: 'Your trial is ending soon',
        body: `
          <h2>Trial Ending Soon</h2>
          <p>Hi there,</p>
          <p>Your trial will end in {{daysLeft}} days. To continue using our services, please upgrade your plan.</p>
          <p><a href="{{actionUrl}}">Upgrade Now</a></p>
          <p>Need help? <a href="{{supportUrl}}">Contact Support</a></p>
        `,
        variables: ['daysLeft', 'actionUrl', 'supportUrl'],
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      payment_failed: {
        id: 'payment_failed_default',
        name: 'Payment Failed',
        type: 'email',
        subject: 'Payment Failed - Action Required',
        body: `
          <h2>Payment Failed</h2>
          <p>We couldn't process your payment for invoice {{invoiceNumber}}.</p>
          <p>Amount: {{amount}}</p>
          <p>Please update your payment method to avoid service interruption.</p>
          <p><a href="{{actionUrl}}">Update Payment Method</a></p>
          <p>Need help? <a href="{{supportUrl}}">Contact Support</a></p>
        `,
        variables: ['invoiceNumber', 'amount', 'actionUrl', 'supportUrl'],
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      subscription_suspended: {
        id: 'subscription_suspended_default',
        name: 'Subscription Suspended',
        type: 'email',
        subject: 'Subscription Suspended',
        body: `
          <h2>Subscription Suspended</h2>
          <p>Your subscription has been suspended due to non-payment.</p>
          <p>Please update your payment method to reactivate your subscription.</p>
          <p><a href="{{actionUrl}}">Reactivate Subscription</a></p>
          <p>Need help? <a href="{{supportUrl}}">Contact Support</a></p>
        `,
        variables: ['actionUrl', 'supportUrl'],
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      usage_limit: {
        id: 'usage_limit_default',
        name: 'Usage Limit Warning',
        type: 'email',
        subject: 'Usage Limit Warning - {{percentage}}%',
        body: `
          <h2>Usage Limit Warning</h2>
          <p>You've used {{percentage}}% of your {{metric}} limit.</p>
          <p>Consider upgrading your plan to avoid service interruption.</p>
          <p><a href="{{actionUrl}}">Upgrade Plan</a></p>
          <p><a href="{{usageUrl}}">View Usage</a></p>
        `,
        variables: ['metric', 'percentage', 'actionUrl', 'usageUrl'],
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      billing_reminder: {
        id: 'billing_reminder_default',
        name: 'Billing Reminder',
        type: 'email',
        subject: 'Billing Reminder - {{daysUntilBilling}} days',
        body: `
          <h2>Billing Reminder</h2>
          <p>Your next billing date is in {{daysUntilBilling}} days.</p>
          <p>Please ensure your payment method is up to date.</p>
          <p><a href="{{actionUrl}}">View Billing</a></p>
        `,
        variables: ['daysUntilBilling', 'actionUrl'],
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    };
  }
} 