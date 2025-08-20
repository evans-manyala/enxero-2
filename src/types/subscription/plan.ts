import { SubscriptionTier } from '../core/enums';

export interface SubscriptionPlan {
  id: string;
  name: string;
  tier: SubscriptionTier;
  features: string[];
  price: number;
  userSeats: number;
  storageGB: number;
  smsMessages: number;
  // Role-based features
  allowedRoles: string[];
  rolePermissions: Record<string, string[]>; // role -> permissions mapping
  featureLimits: Record<string, number>; // feature -> limit mapping
  // Additional details
  description?: string;
  isActive: boolean;
  isPopular?: boolean;
  billingCycle: 'monthly' | 'yearly';
  trialDays?: number;
  setupFee?: number;
}

export interface OrganizationSubscription {
  id: string;
  organizationId: string;
  plan: SubscriptionPlan;
  currentUsage: {
    properties: number;
    tenants: number;
    users: number;
    storageGB: number;
    smsMessages: number;
  };
  limits: {
    maxProperties: number;
    maxTenants: number;
    maxUsers: number;
    maxStorageGB: number;
    maxSMSMessages: number;
  };
  status: 'active' | 'suspended' | 'cancelled' | 'expired';
  startDate: Date;
  endDate: Date;
  autoRenew: boolean;
  // Billing information
  billingCycle: 'monthly' | 'yearly';
  nextBillingDate: Date;
  lastBillingDate?: Date;
  totalPaid: number;
  outstandingAmount: number;
}

export interface SubscriptionUsage {
  feature: string;
  current: number;
  limit: number;
  percentage: number;
  resetDate: Date;
}

export interface SubscriptionHistory {
  id: string;
  organizationId: string;
  planId: string;
  action: 'created' | 'upgraded' | 'downgraded' | 'cancelled' | 'renewed';
  timestamp: Date;
  previousPlan?: string;
  newPlan: string;
  amount: number;
  reason?: string;
} 