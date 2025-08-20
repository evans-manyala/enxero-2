# Type System & State Management Refactor Manual

> **Reference:** For all naming, import/export, and structure conventions, follow [docs/TYPE_GUIDELINES.md](./TYPE_GUIDELINES.md).

---

## 1. Preparation & Audit

### Step 1.1: Review Current State
- **Review** `docs/TYPE_GUIDELINES.md` for current type system overview and guidelines.
- **Read** `docs/TYPE_GUIDELINES.md` for naming, import/export, and organization rules.
- **Backup** your current `src/types/` and `src/lib/validations/` folders.

### Step 1.2: Create Backup
```bash
# Create backup folders
mkdir -p backup/types
mkdir -p backup/validations
cp -r src/types/* backup/types/
cp -r src/lib/validations/* backup/validations/
```

---

## 2. Designing the New Type Structure

### Step 2.1: Create New Directory Structure
```bash
# Create new type directories
mkdir -p src/types/core
mkdir -p src/types/business
mkdir -p src/types/auth
mkdir -p src/types/subscription
mkdir -p src/types/state
mkdir -p src/types/api
mkdir -p src/types/ui
```

### Step 2.2: Create Index Files
```bash
# Create index files for each directory
touch src/types/core/index.ts
touch src/types/business/index.ts
touch src/types/auth/index.ts
touch src/types/subscription/index.ts
touch src/types/state/index.ts
touch src/types/api/index.ts
touch src/types/ui/index.ts
```

### Directory Layout (Final Structure)
```
src/
├── types/
│   ├── core/           # Base types, shared primitives
│   │   ├── base.ts
│   │   ├── enums.ts
│   │   └── index.ts
│   ├── business/       # Domain entities
│   │   ├── property.ts      # Property, Block, Unit, Planimetry, CommonArea
│   │   ├── tenant.ts        # Tenant, Resident, Document
│   │   ├── worker.ts        # Worker management
│   │   ├── visitor.ts       # Visitor management
│   │   ├── maintenance.ts   # Maintenance requests
│   │   ├── form.ts          # Form builder types
│   │   ├── report.ts        # Report designer, charts, dashboards
│   │   └── index.ts
│   ├── auth/           # Authentication types
│   │   ├── user.ts
│   │   ├── role.ts
│   │   ├── permission.ts
│   │   ├── feature.ts
│   │   └── index.ts
│   ├── subscription/   # Subscription types
│   │   ├── plan.ts
│   │   ├── feature.ts
│   │   ├── billing.ts
│   │   ├── access.ts
│   │   └── index.ts
│   ├── state/          # State management types
│   │   ├── redux.ts
│   │   ├── stores.ts   # All Zustand store interfaces
│   │   ├── context.ts
│   │   └── index.ts
│   ├── api/            # API types
│   │   ├── requests.ts
│   │   ├── responses.ts
│   │   └── index.ts
│   ├── ui/             # UI component types
│   │   ├── components.ts
│   │   ├── forms.ts
│   │   └── index.ts
│   └── index.ts        # Main barrel export
```

### Type File Responsibilities

- **core/**: `BaseEntity`, `BaseUser`, enums, utility types.
- **business/**: `Property`, `Tenant`, `Worker`, `Form`, `Report`, etc.
- **auth/**: `User`, `Role`, `Permission`, `FeatureAccess`, `AuthResponse`, etc.
- **subscription/**: `Subscription`, `Plan`, `Feature`, `Billing`, `AccessControl`, etc.
- **state/**: Redux slice state, Zustand store interfaces, context types.
- **api/**: DTOs for API requests/responses.
- **ui/**: Props for reusable UI components.

### Role-Based Subscription Considerations

**Critical Type Relationships:**
- **User** → **Role** → **Permissions** → **Features**
- **Organization** → **Subscription** → **Features** → **Limits**
- **Feature Access** = **Role Permissions** ∩ **Subscription Features**
- **UI Components** → **Feature Gates** → **Access Control**

**Type Safety for Feature Gating:**
- All business entities must include access control types
- UI components must check feature access before rendering
- API responses must include user's effective permissions
- State management must track subscription limits and usage

### System Architecture: Role-Based Subscription System

This is a **role-based subscription system** where:
- **User Roles** determine what features they can access
- **Subscription Plans** determine what features are available to the organization
- **Permissions** are checked at both role and subscription levels
- **Feature Gating** is applied based on subscription tier and user role

### Property Domain Hierarchy

The property management system follows a hierarchical structure:

```
Property
├── Planimetry (Floor Plans)
├── Blocks
│   └── Units
│       ├── Tenant (Owner/Lease Holder)
│       └── Residents
│           ├── Workers (Commercial Units)
│           └── Occupants (Residential Units)
└── Common Areas
```

**Key Relationships:**
- **Property** → Contains multiple **Blocks**
- **Block** → Contains multiple **Units**
- **Unit** → Has one **Tenant** (lease holder/owner)
- **Unit** → Has multiple **Residents** (workers/occupants)
- **Planimetry** → Belongs to **Property** (floor plans)
- **Common Areas** → Belongs to **Property** (shared spaces)

**Tenant Management Views:**
- **Global Tenants** (`/workspace/tenants`) → Compilation of all tenants across all properties
- **Property-Specific Tenants** (`/workspace/property-management/[propertyId]/tenants`) → Tenants for a specific property
- **Unit-Specific Tenants** (`/workspace/property-management/[propertyId]/units/[unitId]`) → Tenant for a specific unit

### Report Designer & Dashboard System

The system includes a sophisticated report designer with centralized dashboard storage:

```
Report Designer
├── Table Creation Tab
│   ├── Database Tables (properties, tenants, visitors, workers, etc.)
│   ├── Column Selection & Filtering
│   ├── Data Aggregation & Calculations
│   └── Generated Table Schema
└── Dashboard Tab
    ├── Chart Builder (Bar, Line, Pie, Area, etc.)
    ├── Widget Configuration
    ├── Layout Management
    └── Central Storage
        └── Dashboard Display (/workspace/dashboard)
```

**Report Designer Flow:**
1. **Table Creation** → Select from all database tables → Generate data schema
2. **Chart Building** → Reference generated table → Create visualizations
3. **Central Storage** → Store charts/widgets centrally
4. **Dashboard Access** → Display stored charts on main dashboard

---

## 3. File & Directory Reorganization

### Step 3.1: Move Existing Types (In Order)

#### A. Move Core Types First
```bash
# Move base types to core/
cp src/types/subscription.ts src/types/core/subscription-base.ts
# Extract base types from subscription.ts
```

#### B. Move Business Types
```bash
# Move domain types to business/
cp src/lib/validations/property.ts src/types/business/property.ts
cp src/lib/validations/tenant.ts src/types/business/tenant.ts
cp src/lib/validations/visitor.ts src/types/business/visitor.ts
cp src/lib/validations/maintenance.ts src/types/business/maintenance.ts
cp src/types/forms.ts src/types/business/form.ts
```

#### C. Move Auth Types
```bash
# Move auth types
cp src/types/auth.ts src/types/auth/user.ts
cp src/lib/validations/auth.ts src/types/auth/validation.ts
```

#### D. Move State Types
```bash
# Move state management types
cp src/hooks/use-property-store.ts src/types/state/zustand-property.ts
cp src/hooks/use-tenant-store.ts src/types/state/zustand-tenant.ts
cp src/hooks/use-visitor-store.ts src/types/state/zustand-visitor.ts
cp src/hooks/use-maintenance-store.ts src/types/state/zustand-maintenance.ts
cp src/context/auth-context.tsx src/types/state/context-auth.ts
```

### Step 3.2: Create Barrel Exports (In Order)

#### A. Core Index
```typescript
// src/types/core/index.ts
export * from './base';
export * from './enums';
```

#### B. Business Index
```typescript
// src/types/business/index.ts
export * from './property';
export * from './tenant';
export * from './worker';
export * from './visitor';
export * from './maintenance';
export * from './form';
export * from './report';
```

#### C. Auth Index
```typescript
// src/types/auth/index.ts
export * from './user';
export * from './role';
export * from './permission';
export * from './feature';
```

#### D. Subscription Index
```typescript
// src/types/subscription/index.ts
export * from './plan';
export * from './feature';
export * from './billing';
export * from './access';
```

#### E. State Index
```typescript
// src/types/state/index.ts
export * from './redux';
export * from './zustand';
export * from './context';
export * from './stores'; // All Zustand store interfaces
```

#### F. API Index
```typescript
// src/types/api/index.ts
export * from './requests';
export * from './responses';
```

#### G. UI Index
```typescript
// src/types/ui/index.ts
export * from './components';
export * from './forms';
```

#### H. Main Index
```typescript
// src/types/index.ts
export * from './core';
export * from './business';
export * from './auth';
export * from './subscription';
export * from './state';
export * from './api';
export * from './ui';
```

### Step 3.3: Remove Duplicates
- Delete duplicate type definitions after migration
- Remove inline types from components
- Consolidate similar types

---

## 4. Type Creation & Migration

### Step 4.1: Create Base Types (First Priority)

```typescript
// src/types/core/base.ts
export interface BaseEntity {
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

export type ID = string;
export type Timestamp = Date;
export type Status = 'active' | 'inactive' | 'pending' | 'suspended';
```

```typescript
// src/types/core/enums.ts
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

### Step 4.2: Create Business Types (Second Priority)

#### A. Property Hierarchy Types

```typescript
// src/types/business/property.ts
import { BaseEntity, Status } from '../core';

export interface Property extends BaseEntity {
  name: string;
  location: { lat: number; long: number };
  type: 'Residential' | 'Commercial' | 'Industrial' | 'Mixed Use';
  physicalAddress: string;
  city: string;
  manager: string;
  status: Status;
  planimetry?: Planimetry[];
  blocks: Block[];
  commonAreas: CommonArea[];
}

export interface Block extends BaseEntity {
  propertyId: string;
  name: string;
  description?: string;
  floorLevel: number;
  units: Unit[];
  status: Status;
}

export interface Unit extends BaseEntity {
  blockId: string;
  propertyId: string;
  unitNumber: string;
  type: 'Apartment' | 'Office' | 'Shop' | 'Warehouse' | 'Studio';
  size: number; // in square meters
  bedrooms?: number;
  bathrooms?: number;
  status: Status;
  tenant?: Tenant;
  residents: Resident[];
}

export interface Planimetry extends BaseEntity {
  propertyId: string;
  name: string;
  description?: string;
  floorLevel: number;
  imageUrl: string;
  scale: number;
  status: Status;
}

export interface CommonArea extends BaseEntity {
  propertyId: string;
  name: string;
  type: 'Parking' | 'Garden' | 'Pool' | 'Gym' | 'Lounge' | 'Security' | 'Other';
  description?: string;
  capacity?: number;
  status: Status;
}
```

#### B. Tenant and Resident Types

```typescript
// src/types/business/tenant.ts
import { BaseEntity, Status } from '../core';

export interface Tenant extends BaseEntity {
  unitId: string;
  propertyId: string;
  name: string;
  email: string;
  phone: string;
  idNumber: string;
  status: Status;
  type: 'Individual' | 'Corporate' | 'Student';
  leaseStart: Date;
  leaseEnd: Date;
  rent: number;
  deposit: number;
  paymentMethod: 'Cash' | 'Bank Transfer' | 'Mobile Money' | 'Check';
  emergencyContact?: {
    name: string;
    phone: string;
    relationship: string;
  };
  // Relationships for different views
  property?: Property; // For global tenant view
  unit?: Unit; // For unit-specific view
  residents?: Resident[]; // Associated residents
  documents?: Document[]; // Associated documents
}

// Tenant view types for different contexts
export interface GlobalTenantView extends Tenant {
  property: Property;
  unit: Unit;
  residents: Resident[];
  documents: Document[];
}

export interface PropertyTenantView extends Tenant {
  unit: Unit;
  residents: Resident[];
  documents: Document[];
}

export interface UnitTenantView extends Tenant {
  residents: Resident[];
  documents: Document[];
}

export interface Resident extends BaseEntity {
  unitId: string;
  propertyId: string;
  name: string;
  email?: string;
  phone: string;
  idNumber: string;
  type: 'Worker' | 'Occupant' | 'Family Member' | 'Employee';
  relationshipToTenant?: string;
  occupation?: string;
  employer?: string;
  checkInDate: Date;
  checkOutDate?: Date;
  status: Status;
  isPrimaryResident: boolean;
}

// Tenant Management Context Types
export interface TenantManagementContext {
  view: 'global' | 'property' | 'unit';
  propertyId?: string;
  unitId?: string;
  filters: {
    status?: Status;
    type?: string;
    propertyType?: string;
    rentRange?: { min: number; max: number };
  };
  sorting: {
    field: keyof Tenant;
    direction: 'asc' | 'desc';
  };
  pagination: {
    page: number;
    limit: number;
    total: number;
  };
}
```

#### C. Additional Business Types

```typescript
// src/types/business/worker.ts
import { BaseEntity, Status } from '../core';

export interface Worker extends BaseEntity {
  propertyId: string;
  workerId: string;
  fullName: string;
  email: string;
  phone: string;
  idNumber: string;
  workerType: 'Cleaner' | 'Gardener' | 'Maintenance' | 'Security' | 'Other';
  shift: 'Morning' | 'Afternoon' | 'Night' | 'Flexible';
  location: string;
  status: Status;
  hireDate: Date;
  terminationDate?: Date;
  salary: number;
  nextOfKin?: {
    name: string;
    relationship: string;
    phone: string;
  };
}
```

#### D. Report Designer Types

```typescript
// src/types/business/report.ts
import { BaseEntity, Status } from '../core';

// Database table metadata
export interface DatabaseTable {
  name: string;
  displayName: string;
  description: string;
  columns: TableColumn[];
  relationships: TableRelationship[];
  recordCount: number;
  lastUpdated: Date;
}

export interface TableColumn {
  name: string;
  displayName: string;
  type: 'string' | 'number' | 'date' | 'boolean' | 'object';
  isPrimaryKey: boolean;
  isForeignKey: boolean;
  isNullable: boolean;
  defaultValue?: any;
  description?: string;
}

export interface TableRelationship {
  fromTable: string;
  toTable: string;
  fromColumn: string;
  toColumn: string;
  type: 'one-to-one' | 'one-to-many' | 'many-to-many';
}

// Generated table schema
export interface GeneratedTable {
  id: string;
  name: string;
  description: string;
  sourceTables: string[];
  columns: GeneratedColumn[];
  filters: TableFilter[];
  aggregations: TableAggregation[];
  sortOrder: SortOrder[];
  data: any[];
  recordCount: number;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
}

export interface GeneratedColumn {
  name: string;
  displayName: string;
  type: 'string' | 'number' | 'date' | 'boolean';
  sourceColumn: string;
  sourceTable: string;
  isCalculated: boolean;
  calculation?: string;
  isVisible: boolean;
  isSortable: boolean;
  isFilterable: boolean;
}

export interface TableFilter {
  column: string;
  operator: 'equals' | 'not_equals' | 'contains' | 'starts_with' | 'ends_with' | 'greater_than' | 'less_than' | 'between' | 'in' | 'not_in';
  value: any;
  secondValue?: any; // For 'between' operator
}

export interface TableAggregation {
  column: string;
  function: 'sum' | 'avg' | 'min' | 'max' | 'count' | 'distinct';
  alias?: string;
}

export interface SortOrder {
  column: string;
  direction: 'asc' | 'desc';
}

// Chart and widget types
export interface ChartWidget {
  id: string;
  name: string;
  description?: string;
  type: 'bar' | 'line' | 'pie' | 'area' | 'scatter' | 'table' | 'metric' | 'list';
  dataSource: string; // Reference to GeneratedTable
  configuration: ChartConfiguration;
  layout: WidgetLayout;
  isPublic: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  organizationId: string;
}

export interface ChartConfiguration {
  title?: string;
  subtitle?: string;
  xAxis?: AxisConfig;
  yAxis?: AxisConfig;
  series: SeriesConfig[];
  legend?: LegendConfig;
  tooltip?: TooltipConfig;
  colors?: string[];
  options?: Record<string, any>; // ECharts options
}

export interface AxisConfig {
  field: string;
  title?: string;
  type?: 'category' | 'value' | 'time';
  format?: string;
}

export interface SeriesConfig {
  type: 'bar' | 'line' | 'pie' | 'area' | 'scatter';
  dataField: string;
  name?: string;
  color?: string;
  options?: Record<string, any>;
}

export interface LegendConfig {
  show: boolean;
  position?: 'top' | 'bottom' | 'left' | 'right';
  orient?: 'horizontal' | 'vertical';
}

export interface TooltipConfig {
  show: boolean;
  trigger?: 'item' | 'axis';
  formatter?: string;
}

export interface WidgetLayout {
  x: number;
  y: number;
  width: number;
  height: number;
  minWidth?: number;
  minHeight?: number;
  maxWidth?: number;
  maxHeight?: number;
}

// Dashboard types
export interface Dashboard {
  id: string;
  name: string;
  description?: string;
  widgets: ChartWidget[];
  layout: DashboardLayout;
  isDefault: boolean;
  isPublic: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  organizationId: string;
}

export interface DashboardLayout {
  columns: number;
  rows: number;
  cellWidth: number;
  cellHeight: number;
  gap: number;
  padding: number;
}

// Report designer state
export interface ReportDesignerState {
  currentStep: 'table-creation' | 'chart-building' | 'dashboard-config';
  selectedTables: string[];
  generatedTable?: GeneratedTable;
  selectedWidgets: ChartWidget[];
  currentWidget?: ChartWidget;
  dashboard?: Dashboard;
  isPreviewMode: boolean;
}

// Additional business types for stores
export interface WorkerSchedule {
  id: string;
  workerId: string;
  shiftId: string;
  date: Date;
  startTime: string;
  endTime: string;
  status: 'scheduled' | 'completed' | 'absent' | 'late';
}

export interface Shift {
  id: string;
  name: string;
  startTime: string;
  endTime: string;
  color: string;
  workersRequired: number;
  workersAssigned: number;
  isActive: boolean;
}

export interface CompanySettings {
  name: string;
  logo?: string;
  address: string;
  phone: string;
  email: string;
  website?: string;
  taxId?: string;
  currency: string;
  timezone: string;
}

export interface ThemeSettings {
  mode: 'light' | 'dark' | 'system';
  primaryColor: string;
  accentColor: string;
  borderRadius: number;
  fontFamily: string;
}

export interface NotificationSettings {
  email: boolean;
  push: boolean;
  sms: boolean;
  maintenanceAlerts: boolean;
  visitorAlerts: boolean;
  paymentReminders: boolean;
  reportAlerts: boolean;
}

export interface SecuritySettings {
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
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  isRead: boolean;
  createdAt: Date;
  expiresAt?: Date;
  actionUrl?: string;
}
```

### Step 4.3: Create Auth Types (Third Priority)

#### A. User and Role Types

```typescript
// src/types/auth/user.ts
import { BaseEntity, UserRole } from '../core';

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
  // Subscription context
  organizationId: string;
  subscriptionFeatures: string[];
  featureAccess: Record<string, boolean>;
}
```

#### B. Role and Permission Types

```typescript
// src/types/auth/role.ts
import { BaseEntity } from '../core';

export interface Role extends BaseEntity {
  name: string;
  description: string;
  permissions: Permission[];
  subscriptionTier: SubscriptionTier;
  isSystemRole: boolean;
  canManageUsers: boolean;
  canManageProperties: boolean;
  canViewReports: boolean;
  canManageBilling: boolean;
}

export interface Permission extends BaseEntity {
  resource: string; // 'property', 'tenant', 'report', 'billing', etc.
  action: string;   // 'create', 'read', 'update', 'delete', 'export'
  conditions?: Record<string, any>; // Additional conditions
  subscriptionTier: SubscriptionTier; // Minimum tier required
}

export interface RolePermission {
  roleId: string;
  permissionId: string;
  granted: boolean;
  conditions?: Record<string, any>;
}
```

#### C. Feature Access Types

```typescript
// src/types/auth/feature.ts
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
```

### Step 4.4: Create Subscription Types (Fourth Priority)

#### A. Subscription Plan Types

```typescript
// src/types/subscription/plan.ts
import { SubscriptionTier } from '../core';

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
}
```

#### B. Feature and Billing Types

```typescript
// src/types/subscription/feature.ts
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
}
```

#### C. Access Control Types

```typescript
// src/types/subscription/access.ts
export interface AccessControl {
  userId: string;
  organizationId: string;
  subscription: OrganizationSubscription;
  userRole: Role;
  effectivePermissions: Permission[];
  featureAccess: Record<string, boolean>;
  limits: {
    canCreateProperty: boolean;
    canCreateTenant: boolean;
    canViewReports: boolean;
    canExportData: boolean;
    canManageUsers: boolean;
    canManageBilling: boolean;
  };
}

export interface FeatureGate {
  feature: string;
  check: (user: User, subscription: OrganizationSubscription) => boolean;
  fallback?: () => void;
  upgradePrompt?: string;
}
```

### Step 4.5: Create State Types (Fifth Priority)

#### A. Redux State Types

```typescript
// src/types/state/redux.ts
import { User } from '../auth/user';
import { SubscriptionPlan } from '../subscription/plan';

export interface AuthState {
  user: User | null;
  isLoading: boolean;
  error: string | null;
}

export interface SubscriptionState {
  plan: SubscriptionPlan | null;
  features: string[];
  usage: {
    storage: number;
    users: number;
    sms: number;
  };
}
```

#### B. Zustand Store Types

```typescript
// src/types/state/stores.ts
import { Property, Tenant, Visitor, Maintenance, Worker, Form, ChartWidget, Dashboard } from '../business';
import { CompanySettings, ThemeSettings, NotificationSettings, SecuritySettings, Notification } from '../business/report';

// Core Business Stores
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
  
  // Actions
  addVisitor: (visitor: Omit<Visitor, "id">) => void;
  updateVisitor: (id: string, visitor: Partial<Visitor>) => void;
  deleteVisitor: (id: string) => void;
  addPass: (pass: Omit<Pass, "id">) => void;
  updatePass: (id: string, pass: Partial<Pass>) => void;
  deletePass: (id: string) => void;
  getStats: () => void;
}

export interface MaintenanceStore {
  maintenanceRequests: Maintenance[];
  isLoading: boolean;
  
  // Actions
  addMaintenanceRequest: (request: Omit<Maintenance, "id">) => void;
  updateMaintenanceRequest: (id: string, request: Partial<Maintenance>) => void;
  deleteMaintenanceRequest: (id: string) => void;
  getMaintenanceByProperty: (propertyId: string) => Maintenance[];
}

export interface WorkerStore {
  workers: Worker[];
  schedules: WorkerSchedule[];
  shifts: Shift[];
  isLoading: boolean;
  
  // Actions
  addWorker: (worker: Omit<Worker, "id">) => void;
  updateWorker: (id: string, worker: Partial<Worker>) => void;
  deleteWorker: (id: string) => void;
  assignWorkerToShift: (workerId: string, shiftId: string) => void;
  removeWorkerFromShift: (workerId: string, shiftId: string) => void;
}

// Studio & Design Stores
export interface ReportDesignerStore {
  // Table creation state
  availableTables: DatabaseTable[];
  selectedTables: string[];
  generatedTable?: GeneratedTable;
  
  // Chart building state
  widgets: ChartWidget[];
  currentWidget?: ChartWidget;
  dashboard?: Dashboard;
  
  // UI state
  currentStep: 'table-creation' | 'chart-building' | 'dashboard-config';
  isPreviewMode: boolean;
  isLoading: boolean;
  
  // Actions
  selectTables: (tableNames: string[]) => void;
  generateTable: (config: any) => Promise<void>;
  createWidget: (widget: Omit<ChartWidget, "id">) => void;
  updateWidget: (id: string, widget: Partial<ChartWidget>) => void;
  deleteWidget: (id: string) => void;
  saveDashboard: (dashboard: Dashboard) => Promise<void>;
  loadDashboard: (id: string) => Promise<void>;
}

export interface FormBuilderStore {
  forms: Form[];
  templates: FormTemplate[];
  currentForm?: Form;
  isLoading: boolean;
  
  // Actions
  createForm: (form: Omit<Form, "id">) => void;
  updateForm: (id: string, form: Partial<Form>) => void;
  deleteForm: (id: string) => void;
  publishForm: (id: string) => void;
  duplicateForm: (id: string) => void;
}

export interface DashboardStore {
  widgets: ChartWidget[];
  layout: DashboardLayout;
  isEditing: boolean;
  isLoading: boolean;
  
  // Actions
  addWidget: (widget: ChartWidget) => void;
  removeWidget: (widgetId: string) => void;
  updateWidgetLayout: (widgetId: string, layout: WidgetLayout) => void;
  saveLayout: () => Promise<void>;
  loadDashboard: (dashboardId: string) => Promise<void>;
}

// System & Settings Stores
export interface SettingsStore {
  company: CompanySettings;
  theme: ThemeSettings;
  notifications: NotificationSettings;
  security: SecuritySettings;
  isLoading: boolean;
  
  // Actions
  updateCompanySettings: (settings: Partial<CompanySettings>) => void;
  updateThemeSettings: (settings: Partial<ThemeSettings>) => void;
  updateNotificationSettings: (settings: Partial<NotificationSettings>) => void;
  updateSecuritySettings: (settings: Partial<SecuritySettings>) => void;
}

export interface NotificationStore {
  notifications: Notification[];
  unreadCount: number;
  isLoading: boolean;
  
  // Actions
  addNotification: (notification: Omit<Notification, "id">) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  deleteNotification: (id: string) => void;
  clearAll: () => void;
}

export interface ThemeStore {
  currentTheme: 'light' | 'dark' | 'system';
  customColors: Record<string, string>;
  isLoading: boolean;
  
  // Actions
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  updateCustomColors: (colors: Record<string, string>) => void;
  resetToDefault: () => void;
}
```

```typescript
// src/types/state/zustand.ts
import { Property } from '../business/property';
import { Tenant } from '../business/tenant';
import { ChartWidget, Dashboard, GeneratedTable } from '../business/report';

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

export interface ReportDesignerStore {
  // Table creation state
  availableTables: DatabaseTable[];
  selectedTables: string[];
  generatedTable?: GeneratedTable;
  
  // Chart building state
  widgets: ChartWidget[];
  currentWidget?: ChartWidget;
  dashboard?: Dashboard;
  
  // UI state
  currentStep: 'table-creation' | 'chart-building' | 'dashboard-config';
  isPreviewMode: boolean;
  isLoading: boolean;
  
  // Actions
  selectTables: (tableNames: string[]) => void;
  generateTable: (config: any) => Promise<void>;
  createWidget: (widget: Omit<ChartWidget, "id">) => void;
  updateWidget: (id: string, widget: Partial<ChartWidget>) => void;
  deleteWidget: (id: string) => void;
  saveDashboard: (dashboard: Dashboard) => Promise<void>;
  loadDashboard: (id: string) => Promise<void>;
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
  
  // Actions
  addVisitor: (visitor: Omit<Visitor, "id">) => void;
  updateVisitor: (id: string, visitor: Partial<Visitor>) => void;
  deleteVisitor: (id: string) => void;
  addPass: (pass: Omit<Pass, "id">) => void;
  updatePass: (id: string, pass: Partial<Pass>) => void;
  deletePass: (id: string) => void;
  getStats: () => void;
}

export interface MaintenanceStore {
  maintenanceRequests: Maintenance[];
  isLoading: boolean;
  
  // Actions
  addMaintenanceRequest: (request: Omit<Maintenance, "id">) => void;
  updateMaintenanceRequest: (id: string, request: Partial<Maintenance>) => void;
  deleteMaintenanceRequest: (id: string) => void;
  getMaintenanceByProperty: (propertyId: string) => Maintenance[];
}

export interface WorkerStore {
  workers: Worker[];
  schedules: WorkerSchedule[];
  shifts: Shift[];
  isLoading: boolean;
  
  // Actions
  addWorker: (worker: Omit<Worker, "id">) => void;
  updateWorker: (id: string, worker: Partial<Worker>) => void;
  deleteWorker: (id: string) => void;
  assignWorkerToShift: (workerId: string, shiftId: string) => void;
  removeWorkerFromShift: (workerId: string, shiftId: string) => void;
}

export interface FormBuilderStore {
  forms: Form[];
  templates: FormTemplate[];
  currentForm?: Form;
  isLoading: boolean;
  
  // Actions
  createForm: (form: Omit<Form, "id">) => void;
  updateForm: (id: string, form: Partial<Form>) => void;
  deleteForm: (id: string) => void;
  publishForm: (id: string) => void;
  duplicateForm: (id: string) => void;
}

export interface DashboardStore {
  widgets: ChartWidget[];
  layout: DashboardLayout;
  isEditing: boolean;
  isLoading: boolean;
  
  // Actions
  addWidget: (widget: ChartWidget) => void;
  removeWidget: (widgetId: string) => void;
  updateWidgetLayout: (widgetId: string, layout: WidgetLayout) => void;
  saveLayout: () => Promise<void>;
  loadDashboard: (dashboardId: string) => Promise<void>;
}

export interface SettingsStore {
  company: CompanySettings;
  theme: ThemeSettings;
  notifications: NotificationSettings;
  security: SecuritySettings;
  isLoading: boolean;
  
  // Actions
  updateCompanySettings: (settings: Partial<CompanySettings>) => void;
  updateThemeSettings: (settings: Partial<ThemeSettings>) => void;
  updateNotificationSettings: (settings: Partial<NotificationSettings>) => void;
  updateSecuritySettings: (settings: Partial<SecuritySettings>) => void;
}

export interface NotificationStore {
  notifications: Notification[];
  unreadCount: number;
  isLoading: boolean;
  
  // Actions
  addNotification: (notification: Omit<Notification, "id">) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  deleteNotification: (id: string) => void;
  clearAll: () => void;
}

export interface ThemeStore {
  currentTheme: 'light' | 'dark' | 'system';
  customColors: Record<string, string>;
  isLoading: boolean;
  
  // Actions
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  updateCustomColors: (colors: Record<string, string>) => void;
  resetToDefault: () => void;
}
```

```typescript
// src/types/state/context.ts
import { User } from '../auth/user';

export interface AuthContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}
```

### Step 4.6: Create API Types (Sixth Priority)

```typescript
// src/types/api/requests.ts
import { User } from '../auth/user';
import { Property } from '../business/property';
import { ChartWidget, Dashboard, GeneratedTable } from '../business/report';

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

// Report Designer API Requests
export interface GenerateTableRequest {
  selectedTables: string[];
  columns: string[];
  filters: TableFilter[];
  aggregations: TableAggregation[];
  sortOrder: SortOrder[];
}

export interface CreateWidgetRequest {
  name: string;
  type: string;
  dataSource: string;
  configuration: ChartConfiguration;
  layout: WidgetLayout;
}

export interface SaveDashboardRequest {
  name: string;
  description?: string;
  widgets: string[]; // Widget IDs
  layout: DashboardLayout;
  isDefault: boolean;
  isPublic: boolean;
}

export interface UpdateWidgetRequest {
  id: string;
  configuration?: ChartConfiguration;
  layout?: WidgetLayout;
  isActive?: boolean;
}
```

```typescript
// src/types/api/responses.ts
import { User } from '../auth/user';
import { Property } from '../business/property';
import { ChartWidget, Dashboard, GeneratedTable, DatabaseTable } from '../business/report';

export interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
}

export interface UserResponse extends ApiResponse<User> {}
export interface PropertyResponse extends ApiResponse<Property> {}
export interface PropertiesResponse extends ApiResponse<Property[]> {}

// Report Designer API Responses
export interface DatabaseTablesResponse extends ApiResponse<DatabaseTable[]> {}
export interface GeneratedTableResponse extends ApiResponse<GeneratedTable> {}
export interface WidgetResponse extends ApiResponse<ChartWidget> {}
export interface WidgetsResponse extends ApiResponse<ChartWidget[]> {}
export interface DashboardResponse extends ApiResponse<Dashboard> {}
export interface DashboardsResponse extends ApiResponse<Dashboard[]> {}
```

### Step 4.7: Create UI Types (Seventh Priority)

```typescript
// src/types/ui/components.ts
export interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon';
}

export interface CardProps {
  children: React.ReactNode;
  className?: string;
}
```

```typescript
// src/types/ui/forms.ts
export interface FormFieldProps {
  label: string;
  name: string;
  type: 'text' | 'email' | 'password' | 'number' | 'select' | 'textarea';
  required?: boolean;
  placeholder?: string;
  options?: string[];
}
```

### Step 4.8: Update Main Index (Final Step)

```typescript
// src/types/index.ts
// Core types
export * from './core';

// Business domain types
export * from './business';

// Authentication types
export * from './auth';

// Subscription types
export * from './subscription';

// State management types
export * from './state';

// API types
export * from './api';

// UI component types
export * from './ui';
```

---

## 5. State Management Refactor

### Step 5.1: Redux Setup

#### A. Create Store Directory
```bash
mkdir -p src/store
mkdir -p src/store/slices
mkdir -p src/store/middleware
```

#### B. Create Redux Slices
```typescript
// src/store/slices/authSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AuthState, User } from '@/types/state/redux';

const initialState: AuthState = {
  user: null,
  isLoading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const { setUser, setLoading, setError } = authSlice.actions;
export default authSlice.reducer;
```

#### C. Create Store Configuration
```typescript
// src/store/index.ts
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import subscriptionReducer from './slices/subscriptionSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    subscription: subscriptionReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

### Step 5.2: Zustand Refactor

#### A. Update Existing Stores
```typescript
// src/hooks/use-property-store.ts
import { create } from "zustand";
import { Property, PropertyStore } from "@/types";

export const usePropertyStore = create<PropertyStore>((set, get) => ({
  properties: [],
  addProperty: (property: Omit<Property, "id">) => {
    const newProperty: Property = {
      ...property,
      id: `PROP-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    set((state: PropertyStore) => ({
      properties: [...state.properties, newProperty],
    }));
  },
  updateProperty: (id: string, property: Partial<Property>) => {
    set((state: PropertyStore) => ({
      properties: state.properties.map((p: Property) =>
        p.id === id
          ? { ...p, ...property, updatedAt: new Date() }
          : p
      ),
    }));
  },
  deleteProperty: (id: string) => {
    set((state: PropertyStore) => ({
      properties: state.properties.filter((p: Property) => p.id !== id),
    }));
  },
  getProperty: (id: string) => {
    return get().properties.find((p: Property) => p.id === id);
  },
}));
```

#### B. Create New Stores
```typescript
// src/hooks/use-visitor-store.ts
import { create } from "zustand";
import { VisitorStore, Visitor, Pass } from "@/types";

export const useVisitorStore = create<VisitorStore>((set, get) => ({
  visitors: [],
  passes: [],
  stats: {
    totalVisitors: 0,
    checkedIn: 0,
    checkedOut: 0,
    expected: 0,
  },
  isLoading: false,
  
  addVisitor: (visitor: Omit<Visitor, "id">) => {
    const newVisitor: Visitor = {
      ...visitor,
      id: `VIS-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    set((state: VisitorStore) => ({
      visitors: [...state.visitors, newVisitor],
    }));
  },
  updateVisitor: (id: string, visitor: Partial<Visitor>) => {
    set((state: VisitorStore) => ({
      visitors: state.visitors.map((v: Visitor) =>
        v.id === id ? { ...v, ...visitor, updatedAt: new Date() } : v
      ),
    }));
  },
  deleteVisitor: (id: string) => {
    set((state: VisitorStore) => ({
      visitors: state.visitors.filter((v: Visitor) => v.id !== id),
    }));
  },
  addPass: (pass: Omit<Pass, "id">) => {
    const newPass: Pass = {
      ...pass,
      id: `PASS-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    set((state: VisitorStore) => ({
      passes: [...state.passes, newPass],
    }));
  },
  updatePass: (id: string, pass: Partial<Pass>) => {
    set((state: VisitorStore) => ({
      passes: state.passes.map((p: Pass) =>
        p.id === id ? { ...p, ...pass, updatedAt: new Date() } : p
      ),
    }));
  },
  deletePass: (id: string) => {
    set((state: VisitorStore) => ({
      passes: state.passes.filter((p: Pass) => p.id !== id),
    }));
  },
  getStats: () => {
    const { visitors } = get();
    const stats = {
      totalVisitors: visitors.length,
      checkedIn: visitors.filter(v => v.status === 'checked-in').length,
      checkedOut: visitors.filter(v => v.status === 'checked-out').length,
      expected: visitors.filter(v => v.status === 'expected').length,
    };
    set({ stats });
  },
}));
```

#### C. Create Report Designer Store
```typescript
// src/hooks/use-report-designer-store.ts
import { create } from "zustand";
import { ReportDesignerStore, DatabaseTable, GeneratedTable, ChartWidget, Dashboard } from "@/types";

export const useReportDesignerStore = create<ReportDesignerStore>((set, get) => ({
  availableTables: [],
  selectedTables: [],
  generatedTable: undefined,
  widgets: [],
  currentWidget: undefined,
  dashboard: undefined,
  currentStep: 'table-creation',
  isPreviewMode: false,
  isLoading: false,
  
  selectTables: (tableNames: string[]) => {
    set({ selectedTables: tableNames });
  },
  
  generateTable: async (config: any) => {
    set({ isLoading: true });
    try {
      // API call to generate table
      const generatedTable: GeneratedTable = {
        id: `TABLE-${Date.now()}`,
        name: config.name,
        description: config.description,
        sourceTables: config.selectedTables,
        columns: config.columns,
        filters: config.filters,
        aggregations: config.aggregations,
        sortOrder: config.sortOrder,
        data: [],
        recordCount: 0,
        createdAt: new Date(),
        updatedAt: new Date(),
        createdBy: 'current-user-id',
      };
      set({ generatedTable, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },
  
  createWidget: (widget: Omit<ChartWidget, "id">) => {
    const newWidget: ChartWidget = {
      ...widget,
      id: `WIDGET-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
      createdBy: 'current-user-id',
      organizationId: 'current-org-id',
    };
    set((state: ReportDesignerStore) => ({
      widgets: [...state.widgets, newWidget],
    }));
  },
  
  updateWidget: (id: string, widget: Partial<ChartWidget>) => {
    set((state: ReportDesignerStore) => ({
      widgets: state.widgets.map((w: ChartWidget) =>
        w.id === id ? { ...w, ...widget, updatedAt: new Date() } : w
      ),
    }));
  },
  
  deleteWidget: (id: string) => {
    set((state: ReportDesignerStore) => ({
      widgets: state.widgets.filter((w: ChartWidget) => w.id !== id),
    }));
  },
  
  saveDashboard: async (dashboard: Dashboard) => {
    set({ isLoading: true });
    try {
      // API call to save dashboard
      set({ dashboard, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },
  
  loadDashboard: async (id: string) => {
    set({ isLoading: true });
    try {
      // API call to load dashboard
      const dashboard: Dashboard = {
        id,
        name: 'Sample Dashboard',
        description: 'Sample description',
        widgets: [],
        layout: { columns: 12, rows: 6, cellWidth: 100, cellHeight: 100, gap: 10, padding: 10 },
        isDefault: false,
        isPublic: false,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
        createdBy: 'current-user-id',
        organizationId: 'current-org-id',
      };
      set({ dashboard, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },
}));
```

### Step 5.3: Context Refactor

#### A. Update Context Types
```typescript
// src/context/auth-context.tsx
import { AuthContextType, User } from "@/types";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // ... rest of implementation
}
```

---

## 6. API Layer Setup

### Step 6.1: Create Services Directory
```bash
mkdir -p src/services
mkdir -p src/services/api
mkdir -p src/services/auth
mkdir -p src/services/business
```

### Step 6.2: Create API Client
```typescript
// src/services/api/client.ts
import { ApiResponse } from "@/types/api/responses";

class ApiClient {
  private baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    const response = await fetch(`${this.baseURL}${endpoint}`);
    return response.json();
  }

  async post<T>(endpoint: string, data: any): Promise<ApiResponse<T>> {
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    return response.json();
  }
}

export const apiClient = new ApiClient(process.env.NEXT_PUBLIC_API_URL || '');
```

### Step 6.3: Create Service Classes
```typescript
// src/services/auth/authService.ts
import { apiClient } from "../api/client";
import { LoginRequest, UserResponse } from "@/types/api/requests";
import { User } from "@/types/auth/user";

export class AuthService {
  async login(credentials: LoginRequest): Promise<UserResponse> {
    return apiClient.post<User>('/auth/login', credentials);
  }

  async logout(): Promise<void> {
    return apiClient.post<void>('/auth/logout', {});
  }

  async getCurrentUser(): Promise<UserResponse> {
    return apiClient.get<User>('/auth/me');
  }
}

export const authService = new AuthService();
```

```typescript
// src/services/business/propertyService.ts
import { apiClient } from "../api/client";
import { CreatePropertyRequest, PropertyResponse, PropertiesResponse } from "@/types/api/requests";
import { Property } from "@/types/business/property";

export class PropertyService {
  async getProperties(): Promise<PropertiesResponse> {
    return apiClient.get<Property[]>('/properties');
  }

  async getProperty(id: string): Promise<PropertyResponse> {
    return apiClient.get<Property>(`/properties/${id}`);
  }

  async createProperty(data: CreatePropertyRequest): Promise<PropertyResponse> {
    return apiClient.post<Property>('/properties', data);
  }
}

export const propertyService = new PropertyService();
```

---

## 7. Cleanup & Deletion

### Step 7.1: Remove Old Type Files
```bash
# Remove old type files after migration
rm src/types/subscription.ts
rm src/types/auth.ts
rm src/types/forms.ts
rm src/types/chart.ts
```

### Step 7.2: Remove Inline Types from Components

#### **Analysis Summary**

**Found 80+ inline type definitions** across the codebase:

#### **Categories of Inline Types:**

1. **Page-Specific Business Types** (40+ instances)
   - `Worker`, `Tenant`, `Property`, `MaintenanceRequest`, etc.
   - Often duplicate existing business types
   - Used for local state management

2. **Component Props Types** (25+ instances)
   - `BarChartProps`, `DashboardWidgetProps`, `FormFieldProps`, etc.
   - UI component interface definitions
   - Should be moved to `src/types/ui/`

3. **Form Data Types** (15+ instances)
   - `WorkerFormValues`, `PayslipFormData`, `FormField`, etc.
   - Form validation and data structures
   - Should be moved to `src/types/ui/forms.ts`

4. **Context Types** (5+ instances)
   - `AuthContextType`, `VMSContextType`, etc.
   - React context interface definitions
   - Should be moved to `src/types/state/context.ts`

#### **Implementation Strategy**

#### **Phase 1: Categorize and Prioritize**

**Priority 1: High-Impact Duplicates**
- Remove duplicate business types that already exist in centralized types
- Examples: `Worker` in pages vs `Worker` in `src/types/business/worker.ts`

**Priority 2: Component Props**
- Move reusable component props to `src/types/ui/components.ts`
- Examples: `BarChartProps`, `DashboardWidgetProps`

**Priority 3: Form Types**
- Move form-related types to `src/types/ui/forms.ts`
- Examples: `FormField`, `WorkerFormValues`

**Priority 4: Context Types**
- Move context types to `src/types/state/context.ts`
- Examples: `AuthContextType`, `VMSContextType`

#### **Phase 2: Implementation Steps**

**Step 1: Create Missing Type Files**
```bash
# Create missing UI type files
mkdir -p src/types/ui/charts
touch src/types/ui/charts/index.ts
touch src/types/ui/forms.ts
touch src/types/state/context.ts
```

**Step 2: Move Component Props**
- Extract chart component props to `src/types/ui/charts.ts`
- Extract form component props to `src/types/ui/forms.ts`
- Extract layout component props to `src/types/ui/components.ts`

**Step 3: Remove Duplicate Business Types**
- Replace inline `Worker` types with imports from `@/types/business`
- Replace inline `Tenant` types with imports from `@/types/business`
- Replace inline `Property` types with imports from `@/types/business`

**Step 4: Consolidate Form Types**
- Move form validation types to centralized location
- Update imports to use centralized form types

**Step 5: Update Context Types**
- Move context interfaces to `src/types/state/context.ts`
- Update context files to import from centralized types

#### **Phase 3: Specific File Updates**

**High-Priority Files to Update:**
1. `src/app/workspace/workers/addworker/page.tsx` - Remove duplicate `Worker` interface
2. `src/app/workspace/tenants/page.tsx` - Remove duplicate `Tenant` interface
3. `src/app/workspace/property-management/page.tsx` - Remove duplicate `Property` interface
4. `src/components/charts/*.tsx` - Move props to `src/types/ui/charts.ts`
5. `src/components/forms/*.tsx` - Move props to `src/types/ui/forms.ts`
6. `src/context/*.tsx` - Move context types to `src/types/state/context.ts`

#### **Phase 4: Validation and Testing**

1. **TypeScript Compilation Check**
2. **Import Verification**
3. **Component Functionality Testing**
4. **Build Verification**

#### **Implementation Commands**

```bash
# Step 1: Create missing type files
mkdir -p src/types/ui/charts
touch src/types/ui/charts/index.ts
touch src/types/ui/forms.ts
touch src/types/state/context.ts

# Step 2: Run TypeScript check after each major change
npx tsc --noEmit --strict

# Step 3: Verify imports work correctly
npx eslint src --ext .ts,.tsx --rule 'import/no-unused-modules: error'
```

#### **Success Criteria**

✅ **All duplicate business types removed**
✅ **Component props moved to centralized UI types**
✅ **Form types consolidated in `src/types/ui/forms.ts`**
✅ **Context types moved to `src/types/state/context.ts`**
✅ **TypeScript compilation passes without errors**
✅ **No unused imports or circular dependencies**

#### **Example: Removing Duplicate Worker Type**

**Before:**
```typescript
// src/app/workspace/workers/addworker/page.tsx
interface Worker {
  id: string;
  workerId: string;
  fullName: string;
  // ... duplicate definition
}
```

**After:**
```typescript
// src/app/workspace/workers/addworker/page.tsx
import { Worker } from '@/types/business';
// Remove inline interface definition
```

#### **Example: Moving Component Props**

**Before:**
```typescript
// src/components/charts/BarChart.tsx
interface BarChartProps {
  data: Array<{ name: string; value: number }>;
  height?: number;
  // ... props
}
```

**After:**
```typescript
// src/types/ui/charts.ts
export interface BarChartProps {
  data: Array<{ name: string; value: number }>;
  height?: number;
  // ... props
}

// src/components/charts/BarChart.tsx
import { BarChartProps } from '@/types/ui/charts';
```

### Step 7.3: Update All Imports
```bash
# Update imports throughout the codebase
# Replace old imports with new barrel exports
# Example:
# OLD: import { User } from '@/types/auth';
# NEW: import { User } from '@/types';
```

### Step 7.4: Remove Duplicate Types
```bash
# Remove duplicate type definitions
# Consolidate similar types
# Remove unused Zod-inferred types
```

---

## 7.5. Import/Export Migration

### Step 7.5.1: Update Component Imports

#### A. Update Workspace Page Imports
```typescript
// src/app/workspace/page.tsx
// OLD IMPORTS
import { WorkspaceItems, StorageOption, UserSeatsOption, SMSBundleOption } from '@/types/subscription';
import { DelegateFormData, StorageFormData, UserSeatsFormData, SMSBundleFormData } from '@/types/subscription';

// NEW IMPORTS
import { 
  WorkspaceItems, 
  StorageOption, 
  UserSeatsOption, 
  SMSBundleOption,
  DelegateFormData, 
  StorageFormData, 
  UserSeatsFormData, 
  SMSBundleFormData 
} from '@/types/subscription';
```

#### B. Update Property Management Imports
```typescript
// src/app/workspace/property-management/page.tsx
// OLD IMPORTS
import { Property } from '@/lib/validations/property';

// NEW IMPORTS
import { Property } from '@/types/business';
```

#### C. Update Tenant Management Imports
```typescript
// src/app/workspace/tenants/page.tsx
// OLD IMPORTS
import { Tenant } from '@/lib/validations/tenant';

// NEW IMPORTS
import { Tenant, GlobalTenantView } from '@/types/business';
```

#### D. Update Visitor Management Imports
```typescript
// src/app/workspace/vms/visitors/page.tsx
// OLD IMPORTS
import { Visitor } from '@/lib/validations/visitor';

// NEW IMPORTS
import { Visitor } from '@/types/business';
```

#### E. Update Maintenance Imports
```typescript
// src/app/workspace/maintenance/page.tsx
// OLD IMPORTS
import { Maintenance } from '@/lib/validations/maintenance';

// NEW IMPORTS
import { Maintenance } from '@/types/business';
```

### Step 7.5.2: Update Component Imports

#### A. Update Chart Components
```typescript
// src/components/charts/ChartBuilderDialog.tsx
// OLD IMPORTS
import { ChartConfig } from '@/types/chart';

// NEW IMPORTS
import { ChartWidget, ChartConfiguration } from '@/types/business';
```

#### B. Update Form Components
```typescript
// src/components/forms/FieldSettingsPanel.tsx
// OLD IMPORTS
interface FormField { /* inline definition */ }

// NEW IMPORTS
import { FormField } from '@/types/ui/forms';
```

#### C. Update Auth Components
```typescript
// src/context/auth-context.tsx
// OLD IMPORTS
interface User { /* inline definition */ }

// NEW IMPORTS
import { User } from '@/types/auth';
```

### Step 7.5.3: Update Hook Imports

#### A. Update Zustand Store Imports
```typescript
// src/hooks/use-property-store.ts
// OLD IMPORTS
import { Property } from '@/lib/validations/property';

// NEW IMPORTS
import { Property, PropertyStore } from '@/types';
```

```typescript
// src/hooks/use-tenant-store.ts
// OLD IMPORTS
import { Tenant } from '@/lib/validations/tenant';

// NEW IMPORTS
import { Tenant, TenantStore } from '@/types';
```

```typescript
// src/hooks/use-visitor-store.ts
// OLD IMPORTS
import { Visitor } from '@/lib/validations/visitor';

// NEW IMPORTS
import { Visitor, VisitorStore } from '@/types';
```

#### B. Update Custom Hook Imports
```typescript
// src/hooks/use-activate-account-form.ts
// OLD IMPORTS
interface PasswordRequirements { /* inline definition */ }

// NEW IMPORTS
import { PasswordRequirements } from '@/types/auth';
```

### Step 7.5.4: Update Service Imports

#### A. Update Auth Service
```typescript
// src/services/auth/authService.ts
// OLD IMPORTS
import { User } from '@/types/auth';

// NEW IMPORTS
import { User, LoginRequest, UserResponse } from '@/types';
```

#### B. Update Business Services
```typescript
// src/services/business/propertyService.ts
// OLD IMPORTS
import { Property } from '@/lib/validations/property';

// NEW IMPORTS
import { Property, CreatePropertyRequest, PropertyResponse } from '@/types';
```

### Step 7.5.5: Update Utility Imports

#### A. Update Subscription Utils
```typescript
// src/utils/subscription-utils.ts
// OLD IMPORTS
import { WorkspaceItems, StorageOption, UserSeatsOption, SMSBundleOption } from '@/types/subscription';

// NEW IMPORTS
import { 
  WorkspaceItems, 
  StorageOption, 
  UserSeatsOption, 
  SMSBundleOption,
  SubscriptionData,
  CostBreakdown,
  FeatureValidation 
} from '@/types/subscription';
```

#### B. Update Business Utils
```typescript
// src/utils/business/property.ts
// OLD IMPORTS
import { Property } from '@/lib/validations/property';

// NEW IMPORTS
import { Property, Block, Unit, Status } from '@/types/business';
```

### Step 7.5.6: Update Page-Specific Imports

#### A. Update Studio Pages
```typescript
// src/app/workspace/studio/design-reports/create/page.tsx
// OLD IMPORTS
interface TableRow { /* inline definition */ }
interface DashboardItem { /* inline definition */ }

// NEW IMPORTS
import { 
  DatabaseTable, 
  GeneratedTable, 
  ChartWidget, 
  Dashboard,
  TableRow,
  DashboardItem 
} from '@/types/business';
```

#### B. Update Worker Pages
```typescript
// src/app/workspace/workers/addworker/page.tsx
// OLD IMPORTS
interface Worker { /* inline definition */ }

// NEW IMPORTS
import { Worker } from '@/types/business';
```

### Step 7.5.7: Update Validation Imports

#### A. Update Zod Schema Imports
```typescript
// src/lib/validations/auth.ts
// OLD EXPORTS
export type LoginStep1FormData = z.infer<typeof loginStep1Schema>;

// NEW IMPORTS
import { LoginStep1FormData } from '@/types/auth';
```

#### B. Update Business Validation Imports
```typescript
// src/lib/validations/property.ts
// OLD EXPORTS
export type Property = z.infer<typeof propertySchema>;

// NEW IMPORTS
import { Property } from '@/types/business';
```

### Step 7.5.8: Create Import Migration Script

```bash
# Create migration script
cat > scripts/migrate-imports.sh << 'EOF'
#!/bin/bash

# Update all import statements to use new type structure
echo "Migrating imports to new type structure..."

# Update subscription imports
find src -name "*.ts" -o -name "*.tsx" | xargs sed -i 's|@/types/subscription|@/types|g'

# Update auth imports
find src -name "*.ts" -o -name "*.tsx" | xargs sed -i 's|@/types/auth|@/types|g'

# Update business imports
find src -name "*.ts" -o -name "*.tsx" | xargs sed -i 's|@/lib/validations/property|@/types|g'
find src -name "*.ts" -o -name "*.tsx" | xargs sed -i 's|@/lib/validations/tenant|@/types|g'
find src -name "*.ts" -o -name "*.tsx" | xargs sed -i 's|@/lib/validations/visitor|@/types|g'
find src -name "*.ts" -o -name "*.tsx" | xargs sed -i 's|@/lib/validations/maintenance|@/types|g'

# Update chart imports
find src -name "*.ts" -o -name "*.tsx" | xargs sed -i 's|@/types/chart|@/types|g'

# Update form imports
find src -name "*.ts" -o -name "*.tsx" | xargs sed -i 's|@/types/forms|@/types|g'

echo "Import migration completed!"
EOF

chmod +x scripts/migrate-imports.sh
```

### Step 7.5.9: Verify Import Migration

```bash
# Run TypeScript compiler to check for import errors
npx tsc --noEmit --strict

# Check for unused imports
npx eslint src --ext .ts,.tsx --rule 'import/no-unused-modules: error'

# Verify barrel exports work
node -e "
const { execSync } = require('child_process');
try {
  execSync('npx tsc --noEmit --strict', { stdio: 'inherit' });
  console.log('✅ All imports migrated successfully');
} catch (error) {
  console.log('❌ Import migration has errors');
  process.exit(1);
}
"
```

### Step 7.5.10: Update Package.json Scripts

```json
// package.json
{
  "scripts": {
    "migrate-imports": "./scripts/migrate-imports.sh",
    "verify-imports": "npx tsc --noEmit --strict && npx eslint src --ext .ts,.tsx",
    "type-check": "npx tsc --noEmit --strict"
  }
}
```

---

## 8. Utils Implementation

### 8.1 Directory Structure & Philosophy

A robust utility layer is essential for maintainable, DRY, and scalable code. Utilities should be:
- **Centralized**: No scattered helpers; all utilities live in `src/utils/`.
- **Domain-driven**: Grouped by business domain or technical concern (e.g., business, auth, formatting, validation).
- **Composable**: Small, focused functions that can be reused and tested independently.
- **Type-safe**: All utils should use the canonical types from `src/types/`.
- **Tree-shakable**: Use named exports and barrel files for optimal bundling.

**Recommended Directory Structure:**
```bash
src/utils/
  core/           # Base, generic helpers (ID, timestamp, etc.)
  business/       # Property, tenant, visitor, maintenance logic
  auth/           # User, role, permission helpers
  subscription/   # Plan, feature, billing helpers
  validation/     # Form and business validation
  formatting/     # Date, currency, number formatting
  transformation/ # Data transformation, mapping, parsing
  ui/             # UI-specific helpers (if needed)
  security/       # Security-related helpers (if needed)
  performance/    # Performance optimizations (if needed)
  integration/    # API, third-party, or cross-domain helpers
  index.ts        # Barrel export for all utils
```

**Philosophy:**
- Prefer pure functions and stateless helpers.
- Avoid business logic in components—move to utils.
- Use utils to enforce type and formatting consistency across the app.
- Document each util with JSDoc for discoverability.

---

### Step 8.2: Core Utils (base, validation)

**Purpose:** Provide foundational helpers used across all domains, such as ID generation, timestamp formatting, and basic validation.

#### A. Base Utils
```typescript
// src/utils/core/base.ts
import { BaseEntity, ID, Timestamp } from '@/types/core';

export const generateId = (prefix: string = 'ID'): ID => {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const createBaseEntity = (): Omit<BaseEntity, 'id'> => ({
  createdAt: new Date(),
  updatedAt: new Date(),
});

export const updateBaseEntity = (entity: BaseEntity): BaseEntity => ({
  ...entity,
  updatedAt: new Date(),
});

export const formatTimestamp = (timestamp: Timestamp): string => {
  return new Date(timestamp).toLocaleString();
};

export const isValidId = (id: string): boolean => {
  return typeof id === 'string' && id.length > 0;
};
```

#### B. Validation Utils
```typescript
// src/utils/core/validation.ts
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

export const validateIdNumber = (idNumber: string): boolean => {
  return typeof idNumber === 'string' && idNumber.length >= 5;
};

export const validateRequired = (value: any): boolean => {
  return value !== null && value !== undefined && value !== '';
};
```

### Step 8.3: Business Utils (property, tenant, visitor, maintenance)

**Purpose:** Encapsulate business logic and calculations for core domain entities. These helpers should:
- Use canonical types from `src/types/business/`
- Be pure and stateless
- Enable reuse in components, services, and state management

#### A. Property Utils
```typescript
// src/utils/business/property.ts
import { Property, Block, Unit, Status } from '@/types/business';

export const getPropertyStats = (property: Property) => {
  const totalBlocks = property.blocks.length;
  const totalUnits = property.blocks.reduce((sum, block) => sum + block.units.length, 0);
  const occupiedUnits = property.blocks.reduce((sum, block) => 
    sum + block.units.filter(unit => unit.tenant).length, 0
  );
  const occupancyRate = totalUnits > 0 ? (occupiedUnits / totalUnits) * 100 : 0;

  return {
    totalBlocks,
    totalUnits,
    occupiedUnits,
    vacantUnits: totalUnits - occupiedUnits,
    occupancyRate: Math.round(occupancyRate * 100) / 100,
  };
};

export const getUnitsByStatus = (property: Property, status: Status) => {
  return property.blocks.flatMap(block => 
    block.units.filter(unit => unit.status === status)
  );
};

export const getPropertyAddress = (property: Property): string => {
  return `${property.physicalAddress}, ${property.city}`;
};

export const calculatePropertyValue = (property: Property): number => {
  return property.blocks.reduce((total, block) => 
    total + block.units.reduce((blockTotal, unit) => 
      blockTotal + (unit.tenant?.rent || 0), 0
    ), 0
  );
};
```

#### B. Tenant Utils
```typescript
// src/utils/business/tenant.ts
import { Tenant, Resident, Status } from '@/types/business';

export const getTenantFullName = (tenant: Tenant): string => {
  return tenant.name;
};

export const getTenantContactInfo = (tenant: Tenant) => {
  return {
    email: tenant.email,
    phone: tenant.phone,
    emergencyContact: tenant.emergencyContact,
  };
};

export const calculateRentArrears = (tenant: Tenant): number => {
  const today = new Date();
  const leaseEnd = new Date(tenant.leaseEnd);
  
  if (today > leaseEnd) {
    const daysOverdue = Math.ceil((today.getTime() - leaseEnd.getTime()) / (1000 * 60 * 60 * 24));
    return (daysOverdue / 30) * tenant.rent; // Monthly calculation
  }
  
  return 0;
};

export const getTenantStatus = (tenant: Tenant): Status => {
  const today = new Date();
  const leaseEnd = new Date(tenant.leaseEnd);
  
  if (today > leaseEnd) return 'inactive';
  if (tenant.status === 'pending') return 'pending';
  return 'active';
};

export const getResidentsByType = (residents: Resident[], type: string): Resident[] => {
  return residents.filter(resident => resident.type === type);
};
```

#### C. Visitor Utils
```typescript
// src/utils/business/visitor.ts
import { Visitor, Pass, Status } from '@/types/business';

export const getVisitorStats = (visitors: Visitor[]) => {
  const total = visitors.length;
  const checkedIn = visitors.filter(v => v.status === 'checked-in').length;
  const checkedOut = visitors.filter(v => v.status === 'checked-out').length;
  const expected = visitors.filter(v => v.status === 'expected').length;

  return {
    total,
    checkedIn,
    checkedOut,
    expected,
    checkedInRate: total > 0 ? (checkedIn / total) * 100 : 0,
  };
};

export const isPassValid = (pass: Pass): boolean => {
  const now = new Date();
  const validFrom = new Date(pass.validFrom);
  const validUntil = new Date(pass.validUntil);
  
  return now >= validFrom && now <= validUntil && pass.status === 'active';
};

export const getExpiringPasses = (passes: Pass[], daysThreshold: number = 7): Pass[] => {
  const now = new Date();
  const threshold = new Date(now.getTime() + daysThreshold * 24 * 60 * 60 * 1000);
  
  return passes.filter(pass => {
    const validUntil = new Date(pass.validUntil);
    return validUntil <= threshold && pass.status === 'active';
  });
};
```

#### D. Maintenance Utils
```typescript
// src/utils/business/maintenance.ts
import { Maintenance, Status } from '@/types/business';

export const getMaintenanceStats = (maintenanceRequests: Maintenance[]) => {
  const total = maintenanceRequests.length;
  const pending = maintenanceRequests.filter(m => m.status === 'pending').length;
  const inProgress = maintenanceRequests.filter(m => m.status === 'in-progress').length;
  const completed = maintenanceRequests.filter(m => m.status === 'completed').length;
  const cancelled = maintenanceRequests.filter(m => m.status === 'cancelled').length;

  return {
    total,
    pending,
    inProgress,
    completed,
    cancelled,
    completionRate: total > 0 ? (completed / total) * 100 : 0,
  };
};

export const getMaintenanceByPriority = (maintenanceRequests: Maintenance[], priority: string) => {
  return maintenanceRequests.filter(m => m.priority === priority);
};

export const calculateMaintenanceCost = (maintenanceRequests: Maintenance[]): number => {
  return maintenanceRequests.reduce((total, request) => total + request.estimatedCost, 0);
};
```

---

### Step 8.4: Auth Utils

#### A. User Utils
```typescript
// src/utils/auth/user.ts
import { User, UserRole } from '@/types/auth';

export const getUserFullName = (user: User): string => {
  const parts = [user.firstName, user.otherNames, user.lastName].filter(Boolean);
  return parts.join(' ');
};

export const getUserInitials = (user: User): string => {
  const firstName = user.firstName.charAt(0).toUpperCase();
  const lastName = user.lastName.charAt(0).toUpperCase();
  return `${firstName}${lastName}`;
};

export const hasPermission = (user: User, permission: string): boolean => {
  return user.permissions.includes(permission);
};

export const hasRole = (user: User, role: UserRole): boolean => {
  return user.role === role;
};

export const isAdmin = (user: User): boolean => {
  return user.isAdmin || user.role === UserRole.ADMIN;
};

export const canManageUsers = (user: User): boolean => {
  return isAdmin(user) || hasPermission(user, 'manage_users');
};
```

#### B. Role Utils
```typescript
// src/utils/auth/role.ts
import { Role, Permission, SubscriptionTier } from '@/types/auth';

export const getRolePermissions = (role: Role): string[] => {
  return role.permissions.map(p => `${p.resource}:${p.action}`);
};

export const hasRolePermission = (role: Role, resource: string, action: string): boolean => {
  return role.permissions.some(p => p.resource === resource && p.action === action);
};

export const getRolesByTier = (roles: Role[], tier: SubscriptionTier): Role[] => {
  return roles.filter(role => role.subscriptionTier === tier);
};

export const canAccessFeature = (role: Role, feature: string): boolean => {
  return role.permissions.some(p => p.resource === feature);
};
```

### Step 8.5: Subscription Utils

#### A. Plan Utils
```typescript
// src/utils/subscription/plan.ts
import { SubscriptionPlan, OrganizationSubscription, SubscriptionTier } from '@/types/subscription';

export const getPlanFeatures = (plan: SubscriptionPlan): string[] => {
  return plan.features;
};

export const isFeatureIncluded = (plan: SubscriptionPlan, feature: string): boolean => {
  return plan.features.includes(feature);
};

export const getPlanPrice = (plan: SubscriptionPlan): number => {
  return plan.price;
};

export const getPlanLimits = (plan: SubscriptionPlan) => {
  return {
    userSeats: plan.userSeats,
    storageGB: plan.storageGB,
    smsMessages: plan.smsMessages,
  };
};

export const isPlanActive = (subscription: OrganizationSubscription): boolean => {
  const now = new Date();
  return subscription.status === 'active' && 
         now >= subscription.startDate && 
         now <= subscription.endDate;
};
```

#### B. Feature Utils
```typescript
// src/utils/subscription/feature.ts
import { Feature, OrganizationSubscription } from '@/types/subscription';

export const getFeatureLimits = (feature: Feature) => {
  return feature.limits;
};

export const isFeatureActive = (feature: Feature): boolean => {
  return feature.isActive;
};

export const canAccessFeature = (subscription: OrganizationSubscription, feature: string): boolean => {
  return subscription.plan.features.includes(feature);
};

export const getUsagePercentage = (current: number, limit: number): number => {
  return limit > 0 ? (current / limit) * 100 : 0;
};

export const isUsageExceeded = (current: number, limit: number): boolean => {
  return current > limit;
};
```

### Step 8.6: Validation Utils

#### A. Form Validation
```typescript
// src/utils/validation/forms.ts
import { FormField, FormFieldValue } from '@/types/ui/forms';

export const validateField = (field: FormField, value: FormFieldValue): string | null => {
  // Required validation
  if (field.required && (!value || value === '')) {
    return `${field.label} is required`;
  }

  // Type-specific validation
  switch (field.type) {
    case 'email':
      if (value && !validateEmail(value as string)) {
        return 'Invalid email format';
      }
      break;
    case 'number':
      if (value && isNaN(Number(value))) {
        return 'Must be a valid number';
      }
      if (field.validation?.min && Number(value) < field.validation.min) {
        return `Minimum value is ${field.validation.min}`;
      }
      if (field.validation?.max && Number(value) > field.validation.max) {
        return `Maximum value is ${field.validation.max}`;
      }
      break;
  }

  return null;
};

export const validateForm = (fields: FormField[], data: Record<string, FormFieldValue>) => {
  const errors: Record<string, string> = {};
  
  fields.forEach(field => {
    const value = data[field.name];
    const error = validateField(field, value);
    if (error) {
      errors[field.name] = error;
    }
  });
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
```

#### B. Business Validation
```typescript
// src/utils/validation/business.ts
import { Property, Tenant, Visitor } from '@/types/business';

export const validateProperty = (property: Partial<Property>) => {
  const errors: string[] = [];
  
  if (!property.name?.trim()) {
    errors.push('Property name is required');
  }
  
  if (!property.physicalAddress?.trim()) {
    errors.push('Physical address is required');
  }
  
  if (!property.city?.trim()) {
    errors.push('City is required');
  }
  
  if (!property.manager?.trim()) {
    errors.push('Manager is required');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
};

export const validateTenant = (tenant: Partial<Tenant>) => {
  const errors: string[] = [];
  
  if (!tenant.name?.trim()) {
    errors.push('Tenant name is required');
  }
  
  if (!tenant.email?.trim() || !validateEmail(tenant.email)) {
    errors.push('Valid email is required');
  }
  
  if (!tenant.phone?.trim()) {
    errors.push('Phone number is required');
  }
  
  if (!tenant.unitId) {
    errors.push('Unit assignment is required');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
};
```

### Step 8.7: Formatting Utils (date, currency, number)

**Purpose:** Standardize all formatting for dates, currency, and numbers across the app. These should:
- Be used in all UI and reporting components
- Use canonical types and locale-aware formatting

#### A. Date/Time Formatting
```typescript
// src/utils/formatting/dates.ts
export const formatDate = (date: Date, format: 'short' | 'long' | 'iso' = 'short'): string => {
  switch (format) {
    case 'short':
      return date.toLocaleDateString();
    case 'long':
      return date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    case 'iso':
      return date.toISOString();
    default:
      return date.toLocaleDateString();
  }
};

export const formatDateTime = (date: Date): string => {
  return date.toLocaleString();
};

export const formatRelativeTime = (date: Date): string => {
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  if (diffInSeconds < 60) return 'Just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
  if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 86400)}d ago`;
  
  return formatDate(date, 'short');
};
```

#### B. Currency/Number Formatting
```typescript
// src/utils/formatting/currency.ts
export const formatCurrency = (amount: number, currency: string = 'USD'): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount);
};

export const formatNumber = (number: number, decimals: number = 2): string => {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(number);
};

export const formatPercentage = (value: number, total: number): string => {
  const percentage = total > 0 ? (value / total) * 100 : 0;
  return `${percentage.toFixed(1)}%`;
};
```

---

### Step 8.8: Create Utils Index
```typescript
// src/utils/index.ts
// Core utils
export * from './core/base';
export * from './core/validation';

// Business utils
export * from './business/property';
export * from './business/tenant';
export * from './business/visitor';
export * from './business/maintenance';

// Auth utils
export * from './auth/user';
export * from './auth/role';

// Subscription utils
export * from './subscription/plan';
export * from './subscription/feature';

// Validation utils
export * from './validation/forms';
export * from './validation/business';

// Formatting utils
export * from './formatting/dates';
export * from './formatting/currency';
```

**Best Practice:**
- Always use named exports in utility files
- Only import what you need from the barrel file for optimal bundle size

---

## 9. Testing & Validation

### Step 9.1: Type Checking
```bash
# Run TypeScript compiler to check for errors
npx tsc --noEmit --strict
```

### Step 8.2: Run Tests
```bash
# Run your test suite
npm test
# or
yarn test
```

### Step 8.3: Manual Testing
- Test critical user flows
- Verify all imports work correctly
- Check that no runtime errors occur

### Step 8.4: Review Imports
- Ensure all imports follow [TYPE_GUIDELINES.md](./TYPE_GUIDELINES.md)
- Verify selective imports are used
- Check that barrel exports work correctly

---

## 10. Ongoing Best Practices

- **Always** import types selectively and group related imports (see [TYPE_GUIDELINES.md](./TYPE_GUIDELINES.md)).
- **Use barrel exports** for each type folder to simplify imports.
- **Document** complex types and update this manual as your system evolves.
- **Regularly audit** for duplicate or obsolete types.
- **Keep** your type structure in sync with business requirements and API changes.
- **Review** and update [TYPE_GUIDELINES.md](./TYPE_GUIDELINES.md) as needed.

---

## References

- [TYPE_GUIDELINES.md](./TYPE_GUIDELINES.md)
- [TYPE_GUIDELINES.md](./TYPE_GUIDELINES.md) (Enhanced with system overview)

---

**Follow this manual step by step for a robust, scalable, and maintainable type system and state management architecture!** 

### 8.9 Testing, Validation, and Best Practices

**Purpose:** Ensure all utility code is robust, type-safe, and maintainable.

#### A. Type Checking
```bash
# Run TypeScript compiler to check for errors
npx tsc --noEmit --strict
```

#### B. Run Tests
```bash
# Run your test suite
npm test
# or
yarn test
```

#### C. Manual Testing
- Test critical user flows that depend on utility functions
- Verify all imports work correctly
- Check that no runtime errors occur

#### D. Review Imports
- Ensure all imports follow [TYPE_GUIDELINES.md](./TYPE_GUIDELINES.md)
- Use selective imports from the utils barrel file
- Check that barrel exports work correctly

#### E. Ongoing Best Practices
- Prefer pure, stateless helpers
- Use canonical types from `src/types/`
- Document complex utilities with JSDoc
- Regularly audit for duplicate or obsolete helpers
- Keep utility structure in sync with business and technical needs

---

</rewritten_file> 