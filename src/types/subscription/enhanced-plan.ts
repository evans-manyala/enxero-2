import { BaseEntity } from '../core';

export interface EnhancedSubscriptionPlan extends BaseEntity {
  id: string;
  name: string;
  description: string;
  price: number;
  billingCycle: 'monthly' | 'yearly' | 'quarterly';
  features: SubscriptionFeature[];
  modules: SubscriptionModule[];
  limits: SubscriptionLimits;
  isActive: boolean;
  isPopular?: boolean;
  trialDays?: number;
  setupFee?: number;
  earlyBirdDiscount?: number;
  volumeDiscounts?: VolumeDiscount[];
}

export interface SubscriptionFeature {
  id: string;
  name: string;
  description: string;
  category: 'core' | 'premium' | 'enterprise';
  isEnabled: boolean;
  usage: {
    current: number;
    limit: number;
    unit: string;
  };
}

export interface SubscriptionModule {
  id: string;
  name: string;
  isIncluded: boolean;
  isOptional: boolean;
  additionalCost?: number;
  limits: ModuleLimits;
}

export interface ModuleLimits {
  maxUsers?: number;
  maxProperties?: number;
  maxTenants?: number;
  maxStorageGB?: number;
  maxSMSMessages?: number;
  maxReports?: number;
  maxCustomizations?: number;
  maxExports?: number;
  maxIntegrations?: number;
}

export interface SubscriptionLimits {
  maxUsers: number;
  maxProperties: number;
  maxTenants: number;
  maxStorageGB: number;
  maxSMSMessages: number;
  maxReports: number;
  maxCustomizations: number;
  maxExports: number;
  maxIntegrations: number;
}

export interface VolumeDiscount {
  minQuantity: number;
  discountPercentage: number;
  maxQuantity?: number;
}

export interface CompanySubscription extends BaseEntity {
  id: string;
  companyId: string;
  planId: string;
  plan: EnhancedSubscriptionPlan;
  status: SubscriptionStatus;
  billingCycle: 'monthly' | 'yearly' | 'quarterly';
  currentPeriod: {
    start: Date;
    end: Date;
  };
  nextBillingDate: Date;
  lastBillingDate?: Date;
  trialEndDate?: Date;
  autoRenew: boolean;
  paymentMethod: PaymentMethod;
  billingAddress: BillingAddress;
  usage: SubscriptionUsage;
  limits: SubscriptionLimits;
  modules: ActiveModule[];
  invoices: Invoice[];
  paymentHistory: PaymentHistory[];
  settings: SubscriptionSettings;
}

export type SubscriptionStatus = 
  | 'active' | 'trialing' | 'past_due' | 'canceled' 
  | 'unpaid' | 'suspended' | 'expired';

export interface SubscriptionUsage {
  users: number;
  properties: number;
  tenants: number;
  storage: number;
  smsMessages: number;
  reports: number;
  customizations: number;
  exports: number;
  integrations: number;
  modules: Record<string, ModuleUsage>;
  lastUpdated: Date;
}

export interface ActiveModule {
  id: string;
  name: string;
  activatedAt: Date;
  isActive: boolean;
  usage: ModuleUsage;
  settings: ModuleSettings;
}

export interface ModuleUsage {
  current: number;
  limit: number;
  unit: string;
  lastUpdated: Date;
}

export interface ModuleSettings {
  isEnabled: boolean;
  customSettings?: Record<string, unknown>;
  dataRetentionDays?: number;
}

export interface SubscriptionSettings {
  allowOverages: boolean;
  overageCharges: Record<string, number>;
  gracePeriodDays: number;
  autoSuspend: boolean;
  suspendThreshold: number;
  notificationSettings: NotificationSettings;
  securitySettings: SecuritySettings;
}

export interface NotificationSettings {
  emailNotifications: boolean;
  smsNotifications: boolean;
  inAppNotifications: boolean;
  billingReminders: boolean;
  usageAlerts: boolean;
  trialEndingAlerts: boolean;
}

export interface SecuritySettings {
  requireTwoFactor: boolean;
  sessionTimeout: number;
  ipWhitelist?: string[];
  auditLogging: boolean;
}

// Re-export from billing.ts for convenience
export interface PaymentMethod {
  id: string;
  type: 'credit_card' | 'bank_transfer' | 'paypal' | 'mobile_money';
  last4?: string;
  brand?: string;
  expiryMonth?: number;
  expiryYear?: number;
  isDefault: boolean;
  isActive: boolean;
}

export interface BillingAddress {
  name: string;
  company?: string;
  address: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  phone?: string;
  email: string;
}

export interface Invoice {
  id: string;
  companyId: string;
  subscriptionId: string;
  invoiceNumber: string;
  amount: number;
  currency: string;
  status: InvoiceStatus;
  dueDate: Date;
  paidDate?: Date;
  items: InvoiceItem[];
  taxes: Tax[];
  discounts: Discount[];
  totalAmount: number;
  balanceDue: number;
  paymentMethod: PaymentMethod;
  billingAddress: BillingAddress;
}

export type InvoiceStatus = 'draft' | 'open' | 'paid' | 'void' | 'uncollectible';

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  amount: number;
  type: 'subscription' | 'module' | 'overage' | 'setup' | 'adjustment';
  moduleId?: string;
}

export interface Tax {
  id: string;
  name: string;
  rate: number;
  amount: number;
  type: 'vat' | 'gst' | 'sales_tax' | 'other';
}

export interface Discount {
  id: string;
  name: string;
  type: 'percentage' | 'fixed';
  value: number;
  amount: number;
}

export interface PaymentHistory {
  id: string;
  invoiceId: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  method: PaymentMethod;
  processedAt: Date;
  transactionId?: string;
  failureReason?: string;
}

export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'refunded' | 'disputed'; 