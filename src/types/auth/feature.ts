import { SubscriptionTier } from '../core/enums';

export interface FeatureAccess {
  feature: string;
  allowed: boolean;
  reason?: string;
  subscriptionTier?: SubscriptionTier;
  roleRequired?: string[];
}

export interface UserFeatureAccess {
  userId: string;
  features: FeatureAccess[];
  subscriptionFeatures: string[];
  roleFeatures: string[];
  effectiveFeatures: string[]; // Intersection of subscription and role features
}

export interface Feature {
  id: string;
  name: string;
  description: string;
  category: 'property' | 'tenant' | 'report' | 'billing' | 'security' | 'communication';
  subscriptionTier: SubscriptionTier;
  roles: string[]; // Roles that can access this feature
  limits: {
    maxProperties?: number;
    maxTenants?: number;
    maxUsers?: number;
    maxReports?: number;
    maxStorageGB?: number;
    maxSMSMessages?: number;
  };
  isActive: boolean;
}

export interface FeatureCategory {
  name: string;
  description: string;
  features: Feature[];
  isActive: boolean;
} 