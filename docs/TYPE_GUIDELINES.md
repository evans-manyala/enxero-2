# Type System Guidelines & Overview

## Table of Contents
1. [Type System Architecture](#type-system-architecture)
2. [Directory Structure](#directory-structure)
3. [Type Relationships](#type-relationships)
4. [Import Best Practices](#import-best-practices)
5. [File Organization](#file-organization)
6. [Naming Conventions](#naming-conventions)
7. [Type Safety Guidelines](#type-safety-guidelines)
8. [Performance Considerations](#performance-considerations)
9. [Common Patterns](#common-patterns)

---

## Type System Architecture

### Current Structure
The Enxero Platform uses a well-organized, modular type system with clear separation of concerns:

```
src/types/
├── core/           # Base types, enums, utilities
├── business/       # Domain entities (Property, Tenant, Worker, etc.)
├── auth/          # Authentication and authorization
├── subscription/  # Subscription and billing types
├── state/         # State management (Redux, Zustand, Context)
├── api/           # API request/response types
├── ui/            # UI component types
└── index.ts       # Main barrel export
```

### Design Principles
- **Separation of Concerns**: Each directory has a specific responsibility
- **Type Safety**: Strict typing throughout the application
- **Modularity**: Types are organized by domain and purpose
- **Consistency**: Uniform naming and structure patterns
- **Extensibility**: Easy to add new types without breaking existing code

### Core Architecture Patterns
```typescript
// Base entity pattern for all business objects
export interface BaseEntity {
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

// Status enum for consistent state management
export type Status = 'active' | 'inactive' | 'pending' | 'suspended';

// User role system for authorization
export enum UserRole {
  ADMIN = 'admin',
  MANAGER = 'manager',
  USER = 'user',
  GUEST = 'guest'
}
```

---

## Directory Structure

### Core Types (`src/types/core/`)
Contains foundational types used throughout the application:

```typescript
// base.ts - Base entities and utilities
export interface BaseEntity {
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

export type ID = string;
export type Timestamp = Date;
export type Status = 'active' | 'inactive' | 'pending' | 'suspended';

// enums.ts - Application-wide enums
export enum UserRole {
  ADMIN = 'admin',
  MANAGER = 'manager',
  USER = 'user',
  GUEST = 'guest'
}

export enum SubscriptionTier {
  BASIC = 'basic',
  PREMIUM = 'premium',
  ENTERPRISE = 'enterprise'
}
```

### Business Types (`src/types/business/`)
Domain-specific entities that represent core business logic:

```typescript
// property.ts - Property management hierarchy
export interface Property extends BaseEntity {
  name: string;
  location: { lat: number; long: number };
  type: 'Residential' | 'Commercial' | 'Industrial' | 'Mixed Use';
  physicalAddress: string;
  city: string;
  manager: string;
  status: Status;
  blocks: Block[];
  commonAreas: CommonArea[];
}

export interface Block extends BaseEntity {
  propertyId: string;
  name: string;
  floorLevel: number;
  units: Unit[];
  status: Status;
}

export interface Unit extends BaseEntity {
  blockId: string;
  propertyId: string;
  unitNumber: string;
  type: 'Apartment' | 'Office' | 'Shop' | 'Warehouse' | 'Studio';
  size: number;
  status: Status;
  tenant?: Tenant;
}

// tenant.ts - Tenant and resident management
export interface Tenant extends BaseEntity {
  unitId: string;
  propertyId: string;
  name: string;
  email: string;
  phone: string;
  status: Status;
  type: 'Individual' | 'Corporate' | 'Student';
  leaseStart: Date;
  leaseEnd: Date;
  rent: number;
  deposit: number;
}

// worker.ts - Worker management system
export interface Worker extends BaseEntity {
  propertyId: string;
  workerId: string;
  fullName: string;
  email: string;
  phone: string;
  workerType: 'Cleaner' | 'Gardener' | 'Maintenance' | 'Security' | 'Other';
  shift: 'Morning' | 'Afternoon' | 'Night' | 'Flexible';
  status: Status;
}

// visitor.ts - Visitor management system
export interface Visitor extends BaseEntity {
  fullName: string;
  phone: string;
  email?: string;
  idNumber: string;
  houseNumber: string;
  visitorType: 'personal_guest' | 'business_guest' | 'service_provider' | 'delivery';
  status: 'checked-in' | 'checked-out' | 'expected';
  checkInTime: Date;
  checkOutTime?: Date;
  host: string;
}

// form.ts - Form builder system
export interface Form extends BaseEntity {
  title: string;
  description?: string;
  fields: FormField[];
  status: 'draft' | 'published';
  createdBy: string;
  organizationId: string;
}

// report.ts - Report designer and dashboard system
export interface ChartWidget extends BaseEntity {
  name: string;
  type: string;
  dataSource: string;
  configuration: ChartConfiguration;
  layout: WidgetLayout;
  createdBy: string;
  organizationId: string;
}
```

### Authentication Types (`src/types/auth/`)
User authentication, authorization, and role management:

```typescript
// user.ts - User entity and authentication
export interface User extends BaseEntity {
  email: string;
  firstName: string;
  lastName: string;
  otherNames?: string;
  role: UserRole;
  permissions: string[];
  isEmployee: boolean;
  isAdmin: boolean;
  idNumber: string;
  status: string;
  lastActive: string;
  avatarUrl?: string;
  organizationId: string;
  subscriptionFeatures: string[];
  featureAccess: Record<string, boolean>;
}

// role.ts - Role-based access control
export interface Role extends BaseEntity {
  name: string;
  description: string;
  permissions: Permission[];
  isActive: boolean;
}

// feature.ts - Feature access control
export interface FeatureAccess {
  feature: string;
  allowed: boolean;
  reason?: string;
  subscriptionTier?: SubscriptionTier;
  roleRequired?: string[];
}
```

### State Management Types (`src/types/state/`)
Zustand stores, Redux slices, and context types:

```typescript
// stores.ts - Zustand store interfaces
export interface PropertyStore {
  properties: Property[];
  addProperty: (property: Omit<Property, "id">) => void;
  updateProperty: (id: string, property: Partial<Property>) => void;
  deleteProperty: (id: string) => void;
  getProperty: (id: string) => Property | undefined;
}

export interface TenantStore {
  tenants: Tenant[];
  addTenant: (tenant: Omit<Tenant, "id">) => void;
  updateTenant: (id: string, tenant: Partial<Tenant>) => void;
  deleteTenant: (id: string) => void;
  getTenant: (id: string) => Tenant | undefined;
}

export interface VisitorStore {
  visitors: Visitor[];
  passes: Pass[];
  stats: {
    totalVisitors: number;
    checkedIn: number;
    checkedOut: number;
    expected: number;
  };
  isLoading: boolean;
  // Actions...
}

// context.ts - React context types
export interface AuthContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}
```

### Subscription Types (`src/types/subscription/`)
Subscription management, billing, and feature access:

```typescript
// plan.ts - Subscription plans and features
export interface SubscriptionPlan extends BaseEntity {
  name: string;
  description: string;
  price: number;
  billingCycle: 'monthly' | 'yearly';
  features: string[];
  limits: {
    maxProperties: number;
    maxTenants: number;
    maxUsers: number;
    maxStorageGB: number;
  };
}

// billing.ts - Billing and payment management
export interface BillingInvoice extends BaseEntity {
  organizationId: string;
  subscriptionId: string;
  invoiceNumber: string;
  amount: number;
  currency: string;
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';
  dueDate: Date;
  paidDate?: Date;
  items: BillingItem[];
}

// access.ts - Access control and permissions
export interface AccessControl {
  userId: string;
  organizationId: string;
  subscription: OrganizationSubscription;
  userRole: Role;
  effectivePermissions: Permission[];
  featureAccess: Record<string, boolean>;
}
```

### API Types (`src/types/api/`)
API request/response types and data transfer objects:

```typescript
// requests.ts - API request types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface CreatePropertyRequest {
  name: string;
  location: { lat: number; long: number };
  type: string;
  physicalAddress: string;
  city: string;
  manager: string;
}

// responses.ts - API response types
export interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
  success: boolean;
}

export interface UserResponse extends ApiResponse<User> {}
export interface PropertyResponse extends ApiResponse<Property> {}
```

### UI Types (`src/types/ui/`)
UI component props and form types:

```typescript
// components.ts - UI component types
export interface ButtonProps {
  variant: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  size: 'default' | 'sm' | 'lg' | 'icon';
  disabled?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
}

// forms.ts - Form field types
export interface FormField {
  id: string;
  type: 'text' | 'email' | 'number' | 'date' | 'textarea' | 'select' | 'checkbox' | 'radio';
  label: string;
  required: boolean;
  placeholder?: string;
  options?: string[];
  validation?: {
    min?: number;
    max?: number;
    pattern?: string;
  };
}

// charts.ts - Chart and visualization types
export interface ChartConfig {
  type: 'bar' | 'line' | 'pie' | 'area' | 'scatter';
  data: any[];
  options: Record<string, any>;
}
```

---

## Type Relationships

### Business Domain Relationships
The type system reflects real-world business relationships:

```typescript
// Property hierarchy
Property → Block → Unit → Tenant
Property → CommonArea
Property → Planimetry

// Worker management
Worker → WorkerSchedule → Shift
Worker → Property (assignment)

// Visitor system
Visitor → Pass
Visitor → Property (visit location)

// Form system
Form → FormField
Form → User (creator)

// Report system
Dashboard → ChartWidget
ChartWidget → DataSource
```

### State Management Flow
Data flows through the application following these patterns:

```typescript
// Data flow patterns
API Response → Business Type → State Store → UI Component
User Action → State Store → API Request → Business Type

// Example: Property management
PropertyResponse → Property → PropertyStore → PropertyListComponent
User clicks "Add Property" → PropertyStore.addProperty() → CreatePropertyRequest → API
```

### Authentication and Authorization Flow
```typescript
// User authentication flow
LoginRequest → AuthService → AuthResponse → User → AuthContext
User → Role → Permissions → FeatureAccess → UI Components

// Feature access control
User + Subscription → FeatureAccess → Component rendering
Role + Permissions → AccessControl → API authorization
```

### Type Safety Patterns
```typescript
// Strict typing for business entities
export interface Property extends BaseEntity {
  // All required fields are strictly typed
  name: string;
  type: 'Residential' | 'Commercial' | 'Industrial' | 'Mixed Use';
  status: Status; // Union type for valid states
}

// Generic API response types
export interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
}

// Type-safe form handling
export interface FormField {
  type: 'text' | 'email' | 'number' | 'date'; // Union type
  validation?: {
    min?: number;
    max?: number;
    pattern?: string;
  };
}
```

---

# Type Guidelines

## Table of Contents
1. [Import Best Practices](#import-best-practices)
2. [File Organization](#file-organization)
3. [Naming Conventions](#naming-conventions)
4. [Type Safety Guidelines](#type-safety-guidelines)
5. [Performance Considerations](#performance-considerations)
6. [Common Patterns](#common-patterns)

---

## Import Best Practices

### 1. Selective Imports

**✅ Good - Import only what you need**
```typescript
import { WorkspaceItems, StorageOption } from "@/types/subscription";
```

**❌ Bad - Import everything**
```typescript
import * as SubscriptionTypes from "@/types/subscription";
```

### 2. Type Aliases for Clarity

**✅ Good - Use aliases for clarity**
```typescript
import { WorkspaceItems as SubscriptionItems } from "@/types/subscription";
```

### 3. Group Related Imports

**✅ Good - Group related imports**
```typescript
// Core types
import { WorkspaceItems, HRSection, PayrollSection } from "@/types/subscription";

// Form data types
import { DelegateFormData, StorageFormData, UserSeatsFormData } from "@/types/subscription";

// Constants
import { STORAGE_OPTIONS, USER_SEATS_OPTIONS, SMS_BUNDLE_OPTIONS } from "@/types/subscription";
```

### 4. Avoid Circular Dependencies

**✅ Good - Use interfaces for flexibility**
```typescript
// In subscription.ts
export interface IWorkspaceItem {
  enabled: boolean;
  cost: number;
}

// In other files
import { IWorkspaceItem } from "@/types/subscription";
```

**❌ Bad - Circular imports**
```typescript
// Don't import subscription types in files that are imported by subscription page
```

---

## File Organization

### Recommended Structure
```
src/
├── types/
│   ├── subscription.ts          # ✅ Centralized subscription types
│   ├── auth.ts                 # ✅ Authentication types
│   ├── forms.ts                # ✅ Form-related types
│   └── index.ts                # ✅ Re-export all types
├── app/
│   └── workspace/
│       ├── page.tsx            # ✅ Primary consumer
│       └── settings/
│           └── company/
│               └── page.tsx    # ✅ Settings consumer
├── components/
│   └── charts/
│       └── DashboardWidget.tsx # ✅ Dashboard consumer
├── services/
│   └── subscription-service.ts  # ✅ Service consumer
└── context/
    └── subscription-context.tsx # ✅ Context consumer
```

### Type File Structure
```typescript
// src/types/subscription.ts
// ============================================================================
// SECTION TYPES
// ============================================================================
export type WorkspaceSection = { /* ... */ };
export type HRSection = { /* ... */ };

// ============================================================================
// FORM DATA TYPES
// ============================================================================
export interface DelegateFormData { /* ... */ };
export interface StorageFormData { /* ... */ };

// ============================================================================
// CONSTANTS
// ============================================================================
export const STORAGE_OPTIONS: StorageOption[] = [ /* ... */ ];
export const USER_SEATS_OPTIONS: UserSeatsOption[] = [ /* ... */ ];

// ============================================================================
// DEFAULT VALUES
// ============================================================================
export const DEFAULT_WORKSPACE_ITEMS: WorkspaceItems = { /* ... */ };
```

---

## Naming Conventions

### 1. Type Names
- Use PascalCase for type names
- Be descriptive and specific
- Use suffixes like `Type`, `Interface`, `Data` when appropriate

```typescript
// ✅ Good
export type WorkspaceSection = { /* ... */ };
export interface DelegateFormData = { /* ... */ };
export type StorageOption = { /* ... */ };

// ❌ Bad
export type workspace = { /* ... */ };
export interface delegate = { /* ... */ };
```

### 2. Constant Names
- Use UPPER_SNAKE_CASE for constants
- Be descriptive about the data they contain

```typescript
// ✅ Good
export const STORAGE_OPTIONS: StorageOption[] = [ /* ... */ ];
export const DEFAULT_WORKSPACE_ITEMS: WorkspaceItems = { /* ... */ };

// ❌ Bad
export const storageOptions: StorageOption[] = [ /* ... */ ];
export const defaultItems: WorkspaceItems = { /* ... */ };
```

### 3. File Names
- Use kebab-case for file names
- Be descriptive about the content

```typescript
// ✅ Good
subscription.ts
auth.ts
forms.ts

// ❌ Bad
sub.ts
a.ts
f.ts
```

---

## Type Safety Guidelines

### 1. Use Strict Types
```typescript
// ✅ Good - Strict typing
export type StorageOption = {
  id: string;
  name: string;
  space: string;
  cost: number;
};

// ❌ Bad - Loose typing
export type StorageOption = {
  id: any;
  name: any;
  space: any;
  cost: any;
};
```

### 2. Avoid `any` Type
```typescript
// ✅ Good - Specific types
export type Delegate = {
  id: string;
  name: string;
  position: string;
  endDate: Date;
};

// ❌ Bad - Using any
export type Delegate = {
  id: any;
  name: any;
  position: any;
  endDate: any;
};
```

### 3. Use Union Types When Appropriate
```typescript
// ✅ Good - Union types for flexibility
export type DialogState = 'open' | 'closed' | 'loading';

// ❌ Bad - String type
export type DialogState = string;
```

---

## Performance Considerations

### 1. Bundle Size Optimization
```typescript
// ✅ Good - Import only needed types
import { WorkspaceItems, StorageOption } from "@/types/subscription";

// ❌ Bad - Import everything
import * as SubscriptionTypes from "@/types/subscription";
```

### 2. Tree Shaking
```typescript
// ✅ Good - Named exports for tree shaking
export type WorkspaceItems = { /* ... */ };
export const STORAGE_OPTIONS = [ /* ... */ ];

// ❌ Bad - Default exports prevent tree shaking
export default { WorkspaceItems, STORAGE_OPTIONS };
```

### 3. Lazy Loading
```typescript
// ✅ Good - Lazy load heavy types
const HeavyComponent = lazy(() => import('./HeavyComponent'));

// ❌ Bad - Import everything upfront
import HeavyComponent from './HeavyComponent';
```

---

## Common Patterns

### 1. Form Data Pattern
```typescript
// ✅ Good - Consistent form data structure
export interface BaseFormData {
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface DelegateFormData extends BaseFormData {
  delegateId: string;
  endDate: Date;
}
```

### 2. State Management Pattern
```typescript
// ✅ Good - Centralized state types
export type WorkspaceState = {
  workspaceItems: WorkspaceItems;
  dialogStates: DialogStates;
  selectedItems: SelectedItems;
};
```

### 3. API Response Pattern
```typescript
// ✅ Good - API response types
export type ApiResponse<T> = {
  data: T;
  status: number;
  message: string;
};

export type WorkspaceResponse = ApiResponse<WorkspaceItems>;
```

### 4. Event Handler Pattern
```typescript
// ✅ Good - Event handler types
export type ToggleHandler = (item: keyof WorkspaceItems) => void;
export type UpdateHandler = (data: DelegateFormData) => void;
```

---

## Best Practices Summary

### ✅ Do's
1. **Import selectively** - Only import what you need
2. **Use descriptive names** - Make types self-documenting
3. **Group related imports** - Keep imports organized
4. **Use strict typing** - Avoid `any` type
5. **Follow naming conventions** - Be consistent
6. **Document complex types** - Add comments for clarity
7. **Use interfaces for objects** - Better for extension
8. **Use types for unions/primitives** - More appropriate

### ❌ Don'ts
1. **Don't import everything** - Increases bundle size
2. **Don't use `any` type** - Loses type safety
3. **Don't create circular dependencies** - Causes issues
4. **Don't use vague names** - Makes code unclear
5. **Don't mix naming conventions** - Be consistent
6. **Don't forget to export** - Types need to be accessible
7. **Don't ignore TypeScript errors** - Fix them promptly
8. **Don't over-engineer** - Keep it simple

---

## Migration Guide

### From Inline Types to Centralized Types

**Before:**
```typescript
// In component file
type WorkspaceItem = {
  enabled: boolean;
  cost: number;
};

const workspaceItems: WorkspaceItem[] = [];
```

**After:**
```typescript
// In types/subscription.ts
export type WorkspaceItem = {
  enabled: boolean;
  cost: number;
};

// In component file
import { WorkspaceItem } from "@/types/subscription";

const workspaceItems: WorkspaceItem[] = [];
```

### From Multiple Type Files to Organized Structure

**Before:**
```
src/
├── types/
│   ├── workspace.ts
│   ├── auth.ts
│   └── forms.ts
```

**After:**
```
src/
├── types/
│   ├── subscription.ts    # All subscription-related types
│   ├── auth.ts           # Authentication types
│   ├── forms.ts          # Form-related types
│   └── index.ts          # Re-export all types
```

---

## Tools and Extensions

### Recommended VS Code Extensions
1. **TypeScript Importer** - Auto-import types
2. **ES7+ React/Redux/React-Native snippets** - Quick snippets
3. **Prettier** - Code formatting
4. **ESLint** - Code quality

### Useful Commands
```bash
# Find unused imports
npx tsc --noEmit

# Check for type errors
npx tsc --noEmit --strict

# Format code
npx prettier --write src/
```

---

## Conclusion

Following these guidelines will help maintain:
- **Type Safety** - Catch errors at compile time
- **Code Quality** - Consistent and readable code
- **Performance** - Optimized bundle size
- **Maintainability** - Easy to understand and modify
- **Scalability** - Structure that grows with your project

Remember: Good type management is an investment in your project's future! 