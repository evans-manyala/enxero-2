import { BaseEntity, Status } from '../core';
import { UserRole, SubscriptionTier } from '../core/enums';

// Company/Organization Types
export interface Company extends BaseEntity {
  id: string;
  name: string;
  legalName?: string;
  description?: string;
  logo?: string;
  website?: string;
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    state: string;
    country: string;
    postalCode: string;
  };
  taxId?: string;
  registrationNumber?: string;
  industry?: string;
  size?: 'small' | 'medium' | 'large' | 'enterprise';
  status: Status;
  subscriptionTier: SubscriptionTier;
  subscriptionStatus: 'active' | 'suspended' | 'cancelled' | 'expired';
  trialEndDate?: Date;
  billingCycle: 'monthly' | 'yearly' | 'quarterly';
  nextBillingDate: Date;
  createdAt: Date;
  updatedAt: Date;
  // Statistics
  totalUsers: number;
  totalProperties: number;
  totalTenants: number;
  lastActive: Date;
}

// Company User Management
export interface CompanyUser extends BaseEntity {
  id: string;
  companyId: string;
  userId: string;
  email: string;
  firstName: string;
  lastName: string;
  otherNames?: string;
  role: UserRole;
  permissions: string[];
  status: 'active' | 'inactive' | 'suspended' | 'pending';
  isAdmin: boolean;
  isEmployee: boolean;
  avatarUrl?: string;
  phone?: string;
  department?: string;
  position?: string;
  hireDate?: Date;
  lastActive: Date;
  lastLoginAt?: Date;
  // Company-specific fields
  companyName: string;
  subscriptionFeatures: string[];
  featureAccess: Record<string, boolean>;
}



// Company Statistics
export interface CompanyStats {
  companyId: string;
  totalUsers: number;
  activeUsers: number;
  totalProperties: number;
  totalTenants: number;
  totalWorkers: number;
  totalVisitors: number;
  storageUsed: number; // in GB
  storageLimit: number; // in GB
  lastActivity: Date;
  subscriptionUsage: {
    properties: number;
    tenants: number;
    users: number;
    storageGB: number;
    smsMessages: number;
  };
  subscriptionLimits: {
    maxProperties: number;
    maxTenants: number;
    maxUsers: number;
    maxStorageGB: number;
    maxSMSMessages: number;
  };
}

// Company Activity Log
export interface CompanyActivity extends BaseEntity {
  id: string;
  companyId: string;
  userId?: string;
  userName?: string;
  action: string;
  resource: string;
  resourceId?: string;
  details?: Record<string, unknown>;
  ipAddress?: string;
  userAgent?: string;
  timestamp: Date;
}

// Company Settings
export interface CompanySettings extends BaseEntity {
  companyId: string;
  general: {
    name: string;
    legalName?: string;
    description?: string;
    logo?: string;
    website?: string;
    email: string;
    phone: string;
    address: {
      street: string;
      city: string;
      state: string;
      country: string;
      postalCode: string;
    };
    taxId?: string;
    registrationNumber?: string;
    industry?: string;
    timezone: string;
    currency: string;
    dateFormat: string;
    timeFormat: string;
  };
  security: {
    twoFactorAuth: boolean;
    sessionTimeout: number;
    passwordPolicy: {
      minLength: number;
      requireUppercase: boolean;
      requireLowercase: boolean;
      requireNumbers: boolean;
      requireSpecialChars: boolean;
    };
    ipWhitelist: string[];
    loginAttempts: number;
    lockoutDuration: number;
  };
  notifications: {
    email: boolean;
    push: boolean;
    sms: boolean;
    maintenanceAlerts: boolean;
    visitorAlerts: boolean;
    paymentReminders: boolean;
    reportAlerts: boolean;
    userActivityAlerts: boolean;
  };
  integrations: {
    emailProvider?: string;
    smsProvider?: string;
    paymentGateway?: string;
    analyticsProvider?: string;
    backupProvider?: string;
  };
}

// Company Owner Management
export interface CompanyOwner extends BaseEntity {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  companyId: string;
  companyName: string;
  role: 'owner' | 'co-owner';
  status: 'active' | 'inactive' | 'suspended' | 'pending';
  subscriptionTier: 'basic' | 'premium' | 'enterprise';
  subscriptionStatus: 'active' | 'suspended' | 'cancelled' | 'expired';
  billingCycle: 'monthly' | 'yearly' | 'quarterly';
  nextBillingDate: Date;
  totalUsers: number;
  totalProperties: number;
  createdAt: Date;
  lastActive: Date;
  avatarUrl?: string;
}

// Company Management Context
export interface CompanyManagementContext {
  view: 'overview' | 'users' | 'settings' | 'activity' | 'billing';
  companyId?: string;
  filters: {
    status?: Status;
    role?: UserRole;
    subscriptionTier?: SubscriptionTier;
    dateRange?: { start: Date; end: Date };
  };
  sorting: {
    field: keyof Company | keyof CompanyUser;
    direction: 'asc' | 'desc';
  };
  pagination: {
    page: number;
    limit: number;
    total: number;
  };
}
