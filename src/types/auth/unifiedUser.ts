// Unified User Types
// Consolidates all user-related types from auth/user.ts, state/context.ts, rbac/roles.ts, etc.

import { BaseEntity } from '@/types/core/base';
import { UserRole } from '@/types/core/enums';

// Core User Interface
export interface User extends BaseEntity {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  otherNames?: string;
  role: UserRole;
  permissions: string[];
  isEmployee: boolean;
  isAdmin: boolean;
  idNumber?: string;
  status: 'active' | 'inactive' | 'suspended' | 'pending';
  lastActive: Date;
  avatarUrl?: string;
  organizationId: string;
  subscriptionFeatures: string[];
  featureAccess: Record<string, boolean>;
  createdAt: Date;
  updatedAt: Date;
}

// Auth Response Types
export interface AuthResponse {
  success: boolean;
  data?: Record<string, unknown>;
  message?: string;
  errors?: string[];
}

// Form Data Types for Registration
export interface RegisterStep1FormData {
  companyFullName: string;
  companyShortName: string;
  companyWorkPhone: string;
  companyCity: string;
  yourFullName: string;
  yourJobTitle: string;
  yourPhoneNumber: string;
  yourEmail: string;
}

export interface RegisterStep2FormData {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  agreeToTerms: boolean;
}

export interface RegisterStep3FormData {
  firstName: string;
  lastName: string;
  phone: string;
  position: string;
  department: string;
}

// Form Data Types for Password Recovery
export interface RecoverPasswordStep1FormData {
  email: string;
}

export interface RecoverPasswordStep2FormData {
  otp: string;
}

export interface RecoverPasswordStep3FormData {
  newPassword: string;
  confirmPassword: string;
}

// Form Data Types for Account Activation
export interface ActivateAccountFormData {
  token: string;
  password: string;
  confirmPassword: string;
}

// Form Data Types for Forgot Password
export interface ForgotPasswordFormData {
  email: string;
}

// Login Request Type
export interface LoginRequest {
  email: string;
  password: string;
  rememberMe?: boolean;
}

// User Response Type
export interface UserResponse {
  data: User;
  message?: string;
}

// Context User (for React Context)
export interface ContextUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  permissions: string[];
  isEmployee: boolean;
  isAdmin: boolean;
  organizationId: string;
  avatarUrl?: string;
  lastActive: Date;
}

// User Role Assignment (for RBAC)
export interface UserRoleAssignment {
  id: string;
  userId: string;
  roleId: string;
  roleName: string;
  assignedBy: string;
  assignedAt: Date;
  expiresAt?: Date;
  isActive: boolean;
  metadata?: Record<string, unknown>;
}

// User Feature Access
export interface UserFeatureAccess {
  userId: string;
  featureId: string;
  hasAccess: boolean;
  grantedAt: Date;
  grantedBy: string;
  expiresAt?: Date;
  permissions: string[];
}

// User Seats (for Subscription Management)
export interface UserSeatsFormData {
  userId: string;
  planId: string;
  seats: number;
  assignedSeats: number;
  availableSeats: number;
  costPerSeat: number;
  totalCost: number;
  seatsId: string;
}

// User Profile
export interface UserProfile {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  otherNames?: string;
  avatarUrl?: string;
  phoneNumber?: string;
  address?: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  preferences: {
    language: string;
    timezone: string;
    theme: 'light' | 'dark' | 'system';
    notifications: {
      email: boolean;
      push: boolean;
      sms: boolean;
    };
  };
  createdAt: Date;
  updatedAt: Date;
}

// User Activity
export interface UserActivity {
  id: string;
  userId: string;
  action: string;
  resource: string;
  resourceId?: string;
  metadata?: Record<string, unknown>;
  ipAddress?: string;
  userAgent?: string;
  timestamp: Date;
}

// User Session
export interface UserSession {
  id: string;
  userId: string;
  token: string;
  refreshToken: string;
  expiresAt: Date;
  ipAddress?: string;
  userAgent?: string;
  isActive: boolean;
  createdAt: Date;
  lastActivityAt: Date;
}

// User Statistics
export interface UserStats {
  userId: string;
  totalLogins: number;
  lastLoginAt: Date;
  totalSessions: number;
  averageSessionDuration: number;
  mostUsedFeatures: string[];
  activityScore: number;
  engagementLevel: 'low' | 'medium' | 'high';
}

// User Preferences
export interface UserPreferences {
  userId: string;
  theme: 'light' | 'dark' | 'system';
  language: string;
  timezone: string;
  dateFormat: string;
  timeFormat: '12h' | '24h';
  notifications: {
    email: boolean;
    push: boolean;
    sms: boolean;
    marketing: boolean;
  };
  privacy: {
    profileVisibility: 'public' | 'private' | 'organization';
    activityVisibility: 'public' | 'private' | 'organization';
    searchVisibility: 'public' | 'private' | 'organization';
  };
  accessibility: {
    fontSize: 'small' | 'medium' | 'large';
    highContrast: boolean;
    screenReader: boolean;
    keyboardNavigation: boolean;
  };
}

// User Validation
export interface UserValidation {
  email: boolean;
  password: boolean;
  firstName: boolean;
  lastName: boolean;
  phoneNumber?: boolean;
  idNumber?: boolean;
}

// User Import/Export
export interface UserImportData {
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  organizationId: string;
  isEmployee: boolean;
  isAdmin: boolean;
  idNumber?: string;
  phoneNumber?: string;
}

export interface UserExportData extends User {
  roleName: string;
  organizationName: string;
  lastLoginAt?: Date;
  totalSessions: number;
  averageSessionDuration: number;
}

// User Search and Filter
export interface UserSearchParams {
  query?: string;
  role?: UserRole;
  status?: 'active' | 'inactive' | 'suspended' | 'pending';
  organizationId?: string;
  isEmployee?: boolean;
  isAdmin?: boolean;
  sortBy?: 'name' | 'email' | 'role' | 'createdAt' | 'lastActive';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
  dateRange?: {
    start: Date;
    end: Date;
  };
}

// User Bulk Operations
export interface UserBulkAction {
  userIds: string[];
  action: 'activate' | 'deactivate' | 'suspend' | 'delete' | 'assignRole' | 'removeRole';
  options?: {
    roleId?: string;
    reason?: string;
    effectiveDate?: Date;
  };
}

// User Audit
export interface UserAuditLog {
  id: string;
  userId: string;
  action: 'created' | 'updated' | 'deleted' | 'activated' | 'deactivated' | 'suspended' | 'role_assigned' | 'role_removed';
  performedBy: string;
  timestamp: Date;
  changes?: {
    field: string;
    oldValue: unknown;
    newValue: unknown;
  }[];
  metadata?: Record<string, unknown>;
  ipAddress?: string;
  userAgent?: string;
} 