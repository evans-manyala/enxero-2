import { Invoice, PaymentHistory } from '@/types/subscription';
import { EnhancedSubscriptionService } from './enhancedSubscriptionService';
import { PaymentProcessingService } from './paymentProcessingService';
import { InvoiceService } from './invoiceService';
import { SubscriptionLimits, SubscriptionUsage } from '@/types/subscription/enhanced-plan';
import { ApiClient } from '@/types/api/client';

export interface WorkflowEvent {
  id: string;
  companyId: string;
  eventType: 'trial_ending' | 'billing_due' | 'payment_failed' | 'usage_exceeded' | 'subscription_suspended' | 'subscription_reactivated';
  data: Record<string, unknown>;
  processed: boolean;
  createdAt: Date;
  processedAt?: Date;
}

export interface WorkflowResult {
  success: boolean;
  message: string;
  actions: string[];
  errors?: string[];
}

export class SubscriptionWorkflowService {
  private apiClient: ApiClient;
  private subscriptionService: EnhancedSubscriptionService;
  private paymentService: PaymentProcessingService;
  private invoiceService: InvoiceService;

  constructor(apiClient: ApiClient) {
    this.apiClient = apiClient;
    this.subscriptionService = new EnhancedSubscriptionService(apiClient);
    this.paymentService = new PaymentProcessingService(apiClient);
    this.invoiceService = new InvoiceService(apiClient);
  }

  // ============================================================================
  // TRIAL MANAGEMENT
  // ============================================================================

  async handleTrialEnd(companyId: string): Promise<WorkflowResult> {
    try {
      const subscription = await this.subscriptionService.getCompanySubscription(companyId);
      
      if (subscription.status === 'trialing' && subscription.trialEndDate) {
        const now = new Date();
        if (now >= subscription.trialEndDate) {
          // Trial has ended, convert to active or cancel
          if (subscription.paymentMethod && subscription.autoRenew) {
            return await this.convertTrialToActive(companyId);
          } else {
            return await this.cancelSubscription(companyId, { reason: 'Trial ended without payment method' });
          }
        }
      }
      
      return { success: true, message: 'No trial end action needed', actions: [] };
    } catch (error) {
      return { 
        success: false, 
        message: 'Failed to handle trial end', 
        actions: [],
        errors: [error instanceof Error ? error.message : 'Unknown error']
      };
    }
  }

  async handleTrialEndingWarning(companyId: string, daysLeft: number): Promise<WorkflowResult> {
    try {
      const subscription = await this.subscriptionService.getCompanySubscription(companyId);
      
      if (subscription.status === 'trialing' && daysLeft <= 3) {
        // Send notification about trial ending
        await this.sendTrialEndingNotification(companyId, daysLeft);
        
        return {
          success: true,
          message: `Trial ending notification sent (${daysLeft} days left)`,
          actions: ['notification_sent']
        };
      }
      
      return { success: true, message: 'No trial ending warning needed', actions: [] };
    } catch (error) {
      return { 
        success: false, 
        message: 'Failed to handle trial ending warning', 
        actions: [],
        errors: [error instanceof Error ? error.message : 'Unknown error']
      };
    }
  }

  // ============================================================================
  // BILLING AUTOMATION
  // ============================================================================

  async handleBillingDate(companyId: string): Promise<WorkflowResult> {
    try {
      const subscription = await this.subscriptionService.getCompanySubscription(companyId);
      
      if (subscription.status === 'active' && subscription.nextBillingDate) {
        const now = new Date();
        if (now >= subscription.nextBillingDate) {
          return await this.processBilling(companyId);
        }
      }
      
      return { success: true, message: 'No billing action needed', actions: [] };
    } catch (error) {
      return { 
        success: false, 
        message: 'Failed to handle billing date', 
        actions: [],
        errors: [error instanceof Error ? error.message : 'Unknown error']
      };
    }
  }

  async handleBillingReminder(companyId: string, daysUntilBilling: number): Promise<WorkflowResult> {
    try {
      const subscription = await this.subscriptionService.getCompanySubscription(companyId);
      
      if (subscription.status === 'active' && daysUntilBilling <= 3) {
        // Send billing reminder
        await this.sendBillingReminder(companyId, daysUntilBilling);
        
        return {
          success: true,
          message: `Billing reminder sent (${daysUntilBilling} days until billing)`,
          actions: ['reminder_sent']
        };
      }
      
      return { success: true, message: 'No billing reminder needed', actions: [] };
    } catch (error) {
      return { 
        success: false, 
        message: 'Failed to handle billing reminder', 
        actions: [],
        errors: [error instanceof Error ? error.message : 'Unknown error']
      };
    }
  }

  // ============================================================================
  // PAYMENT FAILURE HANDLING
  // ============================================================================

  async handlePastDue(companyId: string): Promise<WorkflowResult> {
    try {
      const subscription = await this.subscriptionService.getCompanySubscription(companyId);
      
      if (subscription.status === 'past_due') {
        const gracePeriod = subscription.settings.gracePeriodDays || 7;
        const lastBilling = subscription.lastBillingDate;
        
        if (lastBilling) {
          const gracePeriodEnd = new Date(lastBilling);
          gracePeriodEnd.setDate(gracePeriodEnd.getDate() + gracePeriod);
          
          const now = new Date();
          if (now >= gracePeriodEnd) {
            return await this.suspendSubscription(companyId, 'Grace period expired');
          } else {
            // Send payment failure notification
            await this.sendPaymentFailedNotification(companyId);
            return {
              success: true,
              message: 'Payment failure notification sent',
              actions: ['notification_sent']
            };
          }
        }
      }
      
      return { success: true, message: 'No past due action needed', actions: [] };
    } catch (error) {
      return { 
        success: false, 
        message: 'Failed to handle past due', 
        actions: [],
        errors: [error instanceof Error ? error.message : 'Unknown error']
      };
    }
  }

  async handlePaymentFailure(companyId: string, _paymentId: string): Promise<WorkflowResult> {
    try {
      // Update subscription status to past_due
      await this.subscriptionService.updateSubscription(companyId, {
        status: 'past_due'
      });
      
      // Send payment failure notification
      await this.sendPaymentFailedNotification(companyId);
      
      return {
        success: true,
        message: 'Payment failure handled',
        actions: ['status_updated', 'notification_sent']
      };
    } catch (error) {
      return { 
        success: false, 
        message: 'Failed to handle payment failure', 
        actions: [],
        errors: [error instanceof Error ? error.message : 'Unknown error']
      };
    }
  }

  // ============================================================================
  // USAGE LIMIT HANDLING
  // ============================================================================

  async handleUsageLimits(companyId: string): Promise<WorkflowResult> {
    try {
      const subscription = await this.subscriptionService.getCompanySubscription(companyId);
      const usage = await this.subscriptionService.getUsage(companyId);
      
      // Check for overages
      const overages = this.calculateOverages(usage, subscription.limits);
      
      if (Object.keys(overages).length > 0) {
        if (subscription.settings.allowOverages) {
          return await this.createOverageInvoice(companyId, overages);
        } else {
          return await this.handleOverageLimit(companyId);
        }
      }
      
      // Check for usage warnings (80% threshold)
      const warnings = this.checkUsageWarnings(usage, subscription.limits);
      if (warnings.length > 0) {
        for (const warning of warnings) {
          await this.sendUsageLimitNotification(companyId, warning.metric, warning.percentage);
        }
      }
      
      return { success: true, message: 'Usage limits checked', actions: [] };
    } catch (error) {
      return { 
        success: false, 
        message: 'Failed to handle usage limits', 
        actions: [],
        errors: [error instanceof Error ? error.message : 'Unknown error']
      };
    }
  }

  // ============================================================================
  // SUBSCRIPTION STATE MANAGEMENT
  // ============================================================================

  async handleSubscriptionSuspension(companyId: string): Promise<WorkflowResult> {
    try {
      const subscription = await this.subscriptionService.getCompanySubscription(companyId);
      
      if (subscription.status === 'suspended') {
        // Send suspension notification
        await this.sendSubscriptionSuspendedNotification(companyId);
        
        return {
          success: true,
          message: 'Subscription suspended',
          actions: ['suspended', 'notification_sent']
        };
      }
      
      return { success: true, message: 'No suspension action needed', actions: [] };
    } catch (error) {
      return { 
        success: false, 
        message: 'Failed to handle subscription suspension', 
        actions: [],
        errors: [error instanceof Error ? error.message : 'Unknown error']
      };
    }
  }

  async handleSubscriptionReactivation(companyId: string): Promise<WorkflowResult> {
    try {
      const subscription = await this.subscriptionService.getCompanySubscription(companyId);
      
      if (subscription.status === 'suspended' && subscription.paymentMethod) {
        // Attempt to reactivate
        const _reactivated = await this.subscriptionService.reactivateSubscription(companyId);
        
        return {
          success: true,
          message: 'Subscription reactivated',
          actions: ['reactivated']
        };
      }
      
      return { success: true, message: 'No reactivation action needed', actions: [] };
    } catch (error) {
      return { 
        success: false, 
        message: 'Failed to handle subscription reactivation', 
        actions: [],
        errors: [error instanceof Error ? error.message : 'Unknown error']
      };
    }
  }

  // ============================================================================
  // PRIVATE WORKFLOW METHODS
  // ============================================================================

  private async convertTrialToActive(companyId: string): Promise<WorkflowResult> {
    try {
      // Process first payment
      const invoice = await this.createBillingInvoice(companyId);
      const paymentResult = await this.processPayment(invoice.id);
      
      if (paymentResult.status === 'completed') {
        // Update subscription status
        await this.subscriptionService.updateSubscription(companyId, {
          status: 'active',
          trialEndDate: undefined
        });
        
        return {
          success: true,
          message: 'Trial converted to active subscription',
          actions: ['payment_processed', 'status_updated']
        };
      } else {
        // Payment failed, cancel subscription
        return await this.cancelSubscription(companyId, { reason: 'Payment failed after trial' });
      }
    } catch (error) {
      return { 
        success: false, 
        message: 'Failed to convert trial to active', 
        actions: [],
        errors: [error instanceof Error ? error.message : 'Unknown error']
      };
    }
  }

  private async processBilling(companyId: string): Promise<WorkflowResult> {
    try {
      // Create invoice for next period
      const invoice = await this.createBillingInvoice(companyId);
      
      // Process payment
      const paymentResult = await this.processPayment(invoice.id);
      
      if (paymentResult.status === 'completed') {
        // Update subscription for next period
        await this.updateBillingPeriod(companyId);
        
        return {
          success: true,
          message: 'Billing processed successfully',
          actions: ['invoice_created', 'payment_processed', 'period_updated']
        };
      } else {
        // Handle failed payment
        return await this.handleFailedPayment(companyId, paymentResult);
      }
    } catch (error) {
      return { 
        success: false, 
        message: 'Failed to process billing', 
        actions: [],
        errors: [error instanceof Error ? error.message : 'Unknown error']
      };
    }
  }

  private async suspendSubscription(companyId: string, reason: string): Promise<WorkflowResult> {
    try {
      await this.subscriptionService.suspendSubscription(companyId, reason);
      
      // Send suspension notification
      await this.sendSubscriptionSuspendedNotification(companyId);
      
      return {
        success: true,
        message: 'Subscription suspended',
        actions: ['suspended', 'notification_sent']
      };
    } catch (error) {
      return { 
        success: false, 
        message: 'Failed to suspend subscription', 
        actions: [],
        errors: [error instanceof Error ? error.message : 'Unknown error']
      };
    }
  }

  private async createOverageInvoice(
    companyId: string,
    overages: Record<string, number>
  ): Promise<WorkflowResult> {
    try {
      const subscription = await this.subscriptionService.getCompanySubscription(companyId);
      
      const items = Object.entries(overages).map(([metric, amount]) => ({
        id: this.generateId(),
        description: `${metric} overage`,
        quantity: amount,
        unitPrice: subscription.settings.overageCharges[metric] || 0,
        amount: amount * (subscription.settings.overageCharges[metric] || 0),
        type: 'overage' as const
      }));

      const _invoice = await this.invoiceService.createInvoice(companyId, subscription.id, items);
      
      return {
        success: true,
        message: 'Overage invoice created',
        actions: ['invoice_created']
      };
    } catch (error) {
      return { 
        success: false, 
        message: 'Failed to create overage invoice', 
        actions: [],
        errors: [error instanceof Error ? error.message : 'Unknown error']
      };
    }
  }

  private async handleOverageLimit(companyId: string): Promise<WorkflowResult> {
    try {
      // Suspend subscription due to usage limit exceeded
      await this.subscriptionService.suspendSubscription(companyId, 'Usage limit exceeded');
      
      // Send notification
      await this.sendUsageLimitExceededNotification(companyId);
      
      return {
        success: true,
        message: 'Subscription suspended due to usage limit',
        actions: ['suspended', 'notification_sent']
      };
    } catch (error) {
      return { 
        success: false, 
        message: 'Failed to handle overage limit', 
        actions: [],
        errors: [error instanceof Error ? error.message : 'Unknown error']
      };
    }
  }

  private calculateOverages(
    usage: SubscriptionUsage,
    limits: SubscriptionLimits
  ): Record<string, number> {
    const overages: Record<string, number> = {};
    
    // Check each limit against the corresponding usage
    if (usage.users > limits.maxUsers) {
      overages.users = usage.users - limits.maxUsers;
    }
    if (usage.properties > limits.maxProperties) {
      overages.properties = usage.properties - limits.maxProperties;
    }
    if (usage.tenants > limits.maxTenants) {
      overages.tenants = usage.tenants - limits.maxTenants;
    }
    if (usage.storage > limits.maxStorageGB) {
      overages.storage = usage.storage - limits.maxStorageGB;
    }
    if (usage.smsMessages > limits.maxSMSMessages) {
      overages.smsMessages = usage.smsMessages - limits.maxSMSMessages;
    }
    if (usage.reports > limits.maxReports) {
      overages.reports = usage.reports - limits.maxReports;
    }
    if (usage.customizations > limits.maxCustomizations) {
      overages.customizations = usage.customizations - limits.maxCustomizations;
    }
    if (usage.exports > limits.maxExports) {
      overages.exports = usage.exports - limits.maxExports;
    }
    if (usage.integrations > limits.maxIntegrations) {
      overages.integrations = usage.integrations - limits.maxIntegrations;
    }
    
    return overages;
  }

  private checkUsageWarnings(
    usage: SubscriptionUsage,
    limits: SubscriptionLimits
  ): Array<{ metric: string; percentage: number }> {
    const warnings: Array<{ metric: string; percentage: number }> = [];
    
    // Check each usage metric against its limit
    const checkMetric = (current: number, limit: number, metricName: string) => {
      if (limit > 0) {
        const percentage = Math.round((current / limit) * 100);
        if (percentage >= 80 && percentage < 100) {
          warnings.push({ metric: metricName, percentage });
        }
      }
    };
    
    checkMetric(usage.users, limits.maxUsers, 'users');
    checkMetric(usage.properties, limits.maxProperties, 'properties');
    checkMetric(usage.tenants, limits.maxTenants, 'tenants');
    checkMetric(usage.storage, limits.maxStorageGB, 'storage');
    checkMetric(usage.smsMessages, limits.maxSMSMessages, 'smsMessages');
    checkMetric(usage.reports, limits.maxReports, 'reports');
    checkMetric(usage.customizations, limits.maxCustomizations, 'customizations');
    checkMetric(usage.exports, limits.maxExports, 'exports');
    checkMetric(usage.integrations, limits.maxIntegrations, 'integrations');
    
    return warnings;
  }

  // ============================================================================
  // HELPER METHODS
  // ============================================================================

  private async createBillingInvoice(companyId: string): Promise<Invoice> {
    const subscription = await this.subscriptionService.getCompanySubscription(companyId);
    
    const items = [{
      id: this.generateId(),
      description: `${subscription.plan.name} - ${subscription.billingCycle}`,
      quantity: 1,
      unitPrice: subscription.plan.price,
      amount: subscription.plan.price,
      type: 'subscription' as const
    }];

    return this.invoiceService.createInvoice(companyId, subscription.id, items);
  }

  private async processPayment(invoiceId: string): Promise<PaymentHistory> {
    // This would integrate with your payment processor
    // For now, we'll simulate a successful payment
    return {
      id: this.generateId(),
      invoiceId,
      amount: 0,
      currency: 'USD',
      status: 'completed',
      method: {
        id: '',
        type: 'credit_card',
        isDefault: false,
        isActive: false
      },
      processedAt: new Date()
    };
  }

  private async updateBillingPeriod(companyId: string): Promise<void> {
    const subscription = await this.subscriptionService.getCompanySubscription(companyId);
    
    const nextBillingDate = new Date(subscription.nextBillingDate);
    if (subscription.billingCycle === 'monthly') {
      nextBillingDate.setMonth(nextBillingDate.getMonth() + 1);
    } else if (subscription.billingCycle === 'yearly') {
      nextBillingDate.setFullYear(nextBillingDate.getFullYear() + 1);
    } else if (subscription.billingCycle === 'quarterly') {
      nextBillingDate.setMonth(nextBillingDate.getMonth() + 3);
    }
    
    await this.subscriptionService.updateSubscription(companyId, {
      nextBillingDate,
      lastBillingDate: new Date()
    });
  }

  private async handleFailedPayment(companyId: string, _paymentResult: PaymentHistory): Promise<WorkflowResult> {
    // Update subscription status to past_due
    await this.subscriptionService.updateSubscription(companyId, {
      status: 'past_due'
    });
    
    // Send payment failure notification
    await this.sendPaymentFailedNotification(companyId);
    
    return {
      success: true,
      message: 'Failed payment handled',
      actions: ['status_updated', 'notification_sent']
    };
  }

  private async cancelSubscription(companyId: string, options: { reason: string }): Promise<WorkflowResult> {
    try {
      await this.subscriptionService.cancelSubscription(companyId, {
        cancelAtPeriodEnd: false,
        reason: options.reason
      });
      
      return {
        success: true,
        message: 'Subscription canceled',
        actions: ['canceled']
      };
    } catch (error) {
      return { 
        success: false, 
        message: 'Failed to cancel subscription', 
        actions: [],
        errors: [error instanceof Error ? error.message : 'Unknown error']
      };
    }
  }

  // ============================================================================
  // NOTIFICATION METHODS (to be implemented with actual notification service)
  // ============================================================================

  private async sendTrialEndingNotification(companyId: string, daysLeft: number): Promise<void> {
    // Implementation for trial ending notification
    console.log(`Trial ending notification sent for company ${companyId} - ${daysLeft} days left`);
  }

  private async sendBillingReminder(companyId: string, daysUntilBilling: number): Promise<void> {
    // Implementation for billing reminder
    console.log(`Billing reminder sent for company ${companyId} - ${daysUntilBilling} days until billing`);
  }

  private async sendPaymentFailedNotification(companyId: string): Promise<void> {
    // Implementation for payment failed notification
    console.log(`Payment failed notification sent for company ${companyId}`);
  }

  private async sendSubscriptionSuspendedNotification(companyId: string): Promise<void> {
    // Implementation for subscription suspended notification
    console.log(`Subscription suspended notification sent for company ${companyId}`);
  }

  private async sendUsageLimitNotification(companyId: string, metric: string, percentage: number): Promise<void> {
    // Implementation for usage limit notification
    console.log(`Usage limit notification sent for company ${companyId} - ${metric} at ${percentage}%`);
  }

  private async sendUsageLimitExceededNotification(companyId: string): Promise<void> {
    // Implementation for usage limit exceeded notification
    console.log(`Usage limit exceeded notification sent for company ${companyId}`);
  }

  private generateId(): string {
    return Math.random().toString(36).substr(2, 9);
  }
} 