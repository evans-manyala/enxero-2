import { useState, useCallback } from 'react';
import { SubscriptionWorkflowService } from '@/services/subscription/subscriptionWorkflowService';
import { SubscriptionNotificationService, NotificationResult } from '@/services/subscription/notificationService';
import { WorkflowResult } from '@/services/subscription/subscriptionWorkflowService';

interface UseWorkflowManagementReturn {
  // Trial Management
  handleTrialEnd: (companyId: string) => Promise<WorkflowResult>;
  handleTrialEndingWarning: (companyId: string, daysLeft: number) => Promise<WorkflowResult>;
  
  // Billing Automation
  handleBillingDate: (companyId: string) => Promise<WorkflowResult>;
  handleBillingReminder: (companyId: string, daysUntilBilling: number) => Promise<WorkflowResult>;
  
  // Payment Failure Handling
  handlePastDue: (companyId: string) => Promise<WorkflowResult>;
  handlePaymentFailure: (companyId: string, paymentId: string) => Promise<WorkflowResult>;
  
  // Usage Management
  handleUsageLimits: (companyId: string) => Promise<WorkflowResult>;
  
  // Subscription State Management
  handleSubscriptionSuspension: (companyId: string) => Promise<WorkflowResult>;
  handleSubscriptionReactivation: (companyId: string) => Promise<WorkflowResult>;
  
  // Notifications
  sendTrialEndingNotification: (companyId: string, daysLeft: number) => Promise<NotificationResult[]>;
  sendPaymentFailedNotification: (companyId: string) => Promise<NotificationResult[]>;
  sendSubscriptionSuspendedNotification: (companyId: string) => Promise<NotificationResult[]>;
  sendUsageLimitNotification: (companyId: string, metric: string, percentage: number) => Promise<NotificationResult[]>;
  sendBillingReminder: (companyId: string, daysUntilBilling: number) => Promise<NotificationResult[]>;
  sendSubscriptionReactivatedNotification: (companyId: string) => Promise<NotificationResult[]>;
  
  // Loading and Error States
  isLoading: boolean;
  error: string | null;
  clearError: () => void;
}

export function useWorkflowManagement(): UseWorkflowManagementReturn {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Initialize services
  const [services] = useState(() => {
    const apiClient = new (require('@/services/api/client').ApiClient)();
    return {
      workflow: new SubscriptionWorkflowService(apiClient),
      notification: new SubscriptionNotificationService(apiClient)
    };
  });

  const executeWorkflow = useCallback(async <T>(
    workflowFunction: () => Promise<T>
  ): Promise<T> => {
    try {
      setIsLoading(true);
      setError(null);
      const result = await workflowFunction();
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Workflow execution failed';
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // ============================================================================
  // TRIAL MANAGEMENT
  // ============================================================================

  const handleTrialEnd = useCallback(async (companyId: string): Promise<WorkflowResult> => {
    return executeWorkflow(() => services.workflow.handleTrialEnd(companyId));
  }, [executeWorkflow, services]);

  const handleTrialEndingWarning = useCallback(async (
    companyId: string, 
    daysLeft: number
  ): Promise<WorkflowResult> => {
    return executeWorkflow(() => services.workflow.handleTrialEndingWarning(companyId, daysLeft));
  }, [executeWorkflow, services]);

  // ============================================================================
  // BILLING AUTOMATION
  // ============================================================================

  const handleBillingDate = useCallback(async (companyId: string): Promise<WorkflowResult> => {
    return executeWorkflow(() => services.workflow.handleBillingDate(companyId));
  }, [executeWorkflow, services]);

  const handleBillingReminder = useCallback(async (
    companyId: string, 
    daysUntilBilling: number
  ): Promise<WorkflowResult> => {
    return executeWorkflow(() => services.workflow.handleBillingReminder(companyId, daysUntilBilling));
  }, [executeWorkflow, services]);

  // ============================================================================
  // PAYMENT FAILURE HANDLING
  // ============================================================================

  const handlePastDue = useCallback(async (companyId: string): Promise<WorkflowResult> => {
    return executeWorkflow(() => services.workflow.handlePastDue(companyId));
  }, [executeWorkflow, services]);

  const handlePaymentFailure = useCallback(async (
    companyId: string, 
    paymentId: string
  ): Promise<WorkflowResult> => {
    return executeWorkflow(() => services.workflow.handlePaymentFailure(companyId, paymentId));
  }, [executeWorkflow, services]);

  // ============================================================================
  // USAGE MANAGEMENT
  // ============================================================================

  const handleUsageLimits = useCallback(async (companyId: string): Promise<WorkflowResult> => {
    return executeWorkflow(() => services.workflow.handleUsageLimits(companyId));
  }, [executeWorkflow, services]);

  // ============================================================================
  // SUBSCRIPTION STATE MANAGEMENT
  // ============================================================================

  const handleSubscriptionSuspension = useCallback(async (companyId: string): Promise<WorkflowResult> => {
    return executeWorkflow(() => services.workflow.handleSubscriptionSuspension(companyId));
  }, [executeWorkflow, services]);

  const handleSubscriptionReactivation = useCallback(async (companyId: string): Promise<WorkflowResult> => {
    return executeWorkflow(() => services.workflow.handleSubscriptionReactivation(companyId));
  }, [executeWorkflow, services]);

  // ============================================================================
  // NOTIFICATIONS
  // ============================================================================

  const sendTrialEndingNotification = useCallback(async (
    companyId: string, 
    daysLeft: number
  ): Promise<NotificationResult[]> => {
    return executeWorkflow(() => services.notification.sendTrialEndingNotification(companyId, daysLeft));
  }, [executeWorkflow, services]);

  const sendPaymentFailedNotification = useCallback(async (companyId: string): Promise<NotificationResult[]> => {
    return executeWorkflow(() => services.notification.sendPaymentFailedNotification(companyId));
  }, [executeWorkflow, services]);

  const sendSubscriptionSuspendedNotification = useCallback(async (companyId: string): Promise<NotificationResult[]> => {
    return executeWorkflow(() => services.notification.sendSubscriptionSuspendedNotification(companyId));
  }, [executeWorkflow, services]);

  const sendUsageLimitNotification = useCallback(async (
    companyId: string, 
    metric: string, 
    percentage: number
  ): Promise<NotificationResult[]> => {
    return executeWorkflow(() => services.notification.sendUsageLimitNotification(companyId, metric, percentage));
  }, [executeWorkflow, services]);

  const sendBillingReminder = useCallback(async (
    companyId: string, 
    daysUntilBilling: number
  ): Promise<NotificationResult[]> => {
    return executeWorkflow(() => services.notification.sendBillingReminder(companyId, daysUntilBilling));
  }, [executeWorkflow, services]);

  const sendSubscriptionReactivatedNotification = useCallback(async (companyId: string): Promise<NotificationResult[]> => {
    return executeWorkflow(() => services.notification.sendSubscriptionReactivatedNotification(companyId));
  }, [executeWorkflow, services]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    // Trial Management
    handleTrialEnd,
    handleTrialEndingWarning,
    
    // Billing Automation
    handleBillingDate,
    handleBillingReminder,
    
    // Payment Failure Handling
    handlePastDue,
    handlePaymentFailure,
    
    // Usage Management
    handleUsageLimits,
    
    // Subscription State Management
    handleSubscriptionSuspension,
    handleSubscriptionReactivation,
    
    // Notifications
    sendTrialEndingNotification,
    sendPaymentFailedNotification,
    sendSubscriptionSuspendedNotification,
    sendUsageLimitNotification,
    sendBillingReminder,
    sendSubscriptionReactivatedNotification,
    
    // Loading and Error States
    isLoading,
    error,
    clearError
  };
} 