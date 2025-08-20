# Property Management Module Documentation

## Overview

The Property Management module is a comprehensive standalone system within the Enxero Platform that enables property managers and administrators to efficiently manage their real estate portfolios. This module provides a complete solution for property lifecycle management, from initial setup to ongoing operations and reporting.

## User Journey & Flow

### 1. **Property Portfolio Overview** (`/workspace/property-management`)

**User Perspective:** As a property manager, you start here to get a bird's-eye view of your entire property portfolio.

**What Users See:**
- **Dashboard Cards**: Quick statistics showing active properties, total units, and occupancy rates
- **Property List**: A searchable table of all properties with key information
- **Add Property Button**: Easy access to create new properties
- **Search & Filter**: Find specific properties by name, address, or manager

**Key Actions:**
- View property status (Active/Inactive)
- Edit existing property details
- Add new properties to the portfolio
- Search and filter properties
- Navigate to detailed property management

**User Flow:**
1. Land on the properties overview page
2. Review portfolio statistics and performance metrics
3. Search for specific properties if needed
4. Click "Add Property" to create new entries
5. Click on any property to access detailed management

### 2. **Individual Property Management** (`/workspace/property-management/[propertyId]`)

**User Perspective:** This is your command center for managing a specific property. Everything about this property is accessible from here.

**Navigation Structure:**
The property layout provides a tabbed navigation system with the following sections:

#### **Property Details** (Main Dashboard)
- **Property Information Card**: Basic details like ID, name, type, status, creation date
- **Location & Contact Card**: Address, city, manager, phone, coordinates, landmarks
- **Quick Actions**: Access to all property management functions

#### **Planimetry** (`/planimetry`)
- **Floor Plans**: Upload and manage building floor plans
- **Scale Management**: Set proper scaling for accurate measurements
- **Visual Layout**: View property layout and structure

#### **Blocks** (`/blocks`)
- **Building Blocks**: Manage different buildings or sections within the property
- **Floor Levels**: Organize units by building blocks and floors
- **Block Status**: Track active/inactive blocks

#### **Units** (`/units`)
- **Unit Management**: Complete unit inventory and details
- **Unit Types**: Apartments, offices, shops, warehouses, studios
- **Unit Status**: Available, occupied, under maintenance
- **Unit Details**: Size, bedrooms, bathrooms, amenities

#### **Parking** (`/parking`)
- **Parking Spaces**: Manage parking allocations
- **Space Types**: Resident parking, visitor parking, commercial parking
- **Parking Status**: Available, assigned, reserved

#### **Residents** (`/tenants`)
- **Tenant Management**: Complete tenant information and lease details
- **Resident Profiles**: Individual and family member details
- **Lease Management**: Start/end dates, rent amounts, payment methods
- **Document Management**: Lease agreements, ID documents, receipts

#### **Access Control** (`/access-controls`)
- **Security Management**: Control access to different areas
- **Access Levels**: Resident access, visitor access, staff access
- **Security Settings**: Door codes, key cards, biometric access

#### **Maintenance** (`/maintenance`)
- **Maintenance Requests**: Track and manage repair requests
- **Work Orders**: Create and assign maintenance tasks
- **Maintenance History**: Complete maintenance records

#### **Reports** (`/reports`)
- **Property Reports**: Generate comprehensive property reports
- **Occupancy Reports**: Track unit occupancy and vacancy rates
- **Financial Reports**: Revenue, expenses, and profitability analysis
- **PDF Export**: Download reports in PDF format

### 3. **Tenant Management** (`/workspace/tenants`)

**User Perspective:** This is a global tenant view that allows you to manage all tenants across all properties from one central location.

**What Users See:**
- **Tenant Dashboard**: Overview of all tenants in the system
- **Tenant Details**: Contact information, lease details, payment history
- **Status Management**: Active, pending, terminated, inactive, suspended
- **Payment Tracking**: Rent payments, deposits, payment methods

**Key Features:**
- **Global Tenant View**: Manage tenants across multiple properties
- **Lease Management**: Track lease start/end dates and renewals
- **Payment Processing**: Record and track rent payments
- **Document Management**: Store and manage tenant documents
- **Communication**: Contact tenants and send notifications

## Data Architecture

### Core Entities

#### **Property**
```typescript
interface Property {
  id: string;
  name: string;
  location: { lat: number; long: number };
  type: 'Residential' | 'Commercial' | 'Industrial' | 'Mixed Use';
  physicalAddress: string;
  nearbyLandmark?: string;
  city: string;
  phoneNumber?: string;
  manager: string;
  status: Status;
  blocks: Block[];
  commonAreas: CommonArea[];
}
```

#### **Block**
```typescript
interface Block {
  propertyId: string;
  name: string;
  description?: string;
  floorLevel: number;
  units: Unit[];
  status: Status;
}
```

#### **Unit**
```typescript
interface Unit {
  blockId: string;
  propertyId: string;
  unitNumber: string;
  type: 'Apartment' | 'Office' | 'Shop' | 'Warehouse' | 'Studio';
  size: number; // square meters
  bedrooms?: number;
  bathrooms?: number;
  status: Status;
  tenant?: Tenant;
  residents: Resident[];
}
```

#### **Tenant**
```typescript
interface Tenant {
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
}
```

#### **Resident**
```typescript
interface Resident {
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
```

## State Management

The Property Management module uses Zustand for state management with dedicated stores:

### **Property Store** (`usePropertyStore`)
- Manages property data and operations
- Handles CRUD operations for properties
- Provides property lookup and filtering

### **Tenant Store** (`useTenantStore`)
- Manages tenant data across all properties
- Handles tenant registration and updates
- Provides tenant search and filtering

### **Worker Store** (`useWorkerStore`)
- Manages property staff and workers
- Handles scheduling and assignments
- Tracks worker performance and availability

## User Interface Components

### **Navigation System**
- **Breadcrumb Navigation**: Clear path indication
- **Tabbed Interface**: Organized property management sections
- **Responsive Design**: Works on desktop and mobile devices

### **Data Tables**
- **Searchable Tables**: Find specific records quickly
- **Sortable Columns**: Organize data by different criteria
- **Pagination**: Handle large datasets efficiently
- **Bulk Actions**: Perform operations on multiple records

### **Forms & Dialogs**
- **Property Creation/Editing**: Comprehensive property forms
- **Tenant Registration**: Complete tenant information capture
- **Unit Management**: Detailed unit configuration
- **Document Upload**: File management for contracts and IDs

### **Dashboard Widgets**
- **Statistics Cards**: Key performance indicators
- **Charts & Graphs**: Visual data representation
- **Status Indicators**: Quick status overview
- **Action Buttons**: Quick access to common tasks

## Key Features from User Perspective

### **1. Property Portfolio Management**
- **Multi-Property Support**: Manage multiple properties from one interface
- **Property Types**: Residential, Commercial, Industrial, Mixed Use
- **Location Management**: GPS coordinates and address tracking
- **Manager Assignment**: Assign property managers to specific properties

### **2. Unit Management**
- **Detailed Unit Information**: Size, type, amenities, status
- **Occupancy Tracking**: Monitor unit availability and occupancy
- **Unit Types**: Apartments, offices, shops, warehouses, studios
- **Unit Status**: Available, occupied, under maintenance, reserved

### **3. Tenant & Resident Management**
- **Comprehensive Tenant Profiles**: Complete tenant information
- **Lease Management**: Track lease terms, renewals, and expirations
- **Payment Processing**: Record and track rent payments
- **Document Management**: Store and manage tenant documents
- **Resident Tracking**: Manage family members and occupants

### **4. Financial Management**
- **Rent Collection**: Track monthly rent payments
- **Deposit Management**: Handle security deposits
- **Payment Methods**: Cash, bank transfer, mobile money, checks
- **Financial Reporting**: Generate revenue and expense reports

### **5. Maintenance & Operations**
- **Maintenance Requests**: Track repair and maintenance needs
- **Work Order Management**: Create and assign maintenance tasks
- **Access Control**: Manage security and access permissions
- **Parking Management**: Allocate and track parking spaces

### **6. Reporting & Analytics**
- **Occupancy Reports**: Track property utilization
- **Financial Reports**: Revenue and expense analysis
- **Tenant Reports**: Tenant activity and payment history
- **PDF Export**: Download reports for external use

## User Workflows

### **New Property Setup Workflow**
1. **Add Property**: Enter basic property information
2. **Configure Blocks**: Set up building blocks and floors
3. **Create Units**: Add individual units with details
4. **Set Up Common Areas**: Configure parking, amenities
5. **Assign Manager**: Designate property manager
6. **Configure Access**: Set up security and access controls

### **Tenant Onboarding Workflow**
1. **Register Tenant**: Enter tenant information
2. **Assign Unit**: Select appropriate unit
3. **Create Lease**: Set lease terms and conditions
4. **Process Payment**: Record initial rent and deposit
5. **Upload Documents**: Store ID and lease documents
6. **Grant Access**: Set up unit access permissions

### **Daily Operations Workflow**
1. **Check Dashboard**: Review property status and alerts
2. **Process Payments**: Record rent payments and deposits
3. **Handle Maintenance**: Address maintenance requests
4. **Manage Access**: Handle visitor access and security
5. **Update Records**: Maintain current tenant information
6. **Generate Reports**: Create reports for stakeholders

## Integration Points

### **Internal Module Integration**
- **Worker Management**: Property staff and maintenance workers
- **Visitor Management**: Guest access and visitor tracking
- **Reporting System**: Generate comprehensive property reports
- **User Management**: Property manager and staff accounts

### **External System Integration**
- **Payment Gateways**: Online rent collection
- **Document Storage**: Cloud document management
- **Communication Systems**: Email and SMS notifications
- **Accounting Systems**: Financial data export

## Security & Access Control

### **User Roles & Permissions**
- **Property Manager**: Full access to assigned properties
- **Administrator**: Access to all properties and system settings
- **Staff**: Limited access based on role and property assignment
- **Tenants**: Access to their own unit and payment information

### **Data Security**
- **Encrypted Storage**: Secure data storage and transmission
- **Access Logging**: Track all system access and changes
- **Backup Systems**: Regular data backup and recovery
- **Audit Trails**: Complete change history and accountability

## Performance & Scalability

### **Data Management**
- **Efficient Queries**: Optimized database queries for large datasets
- **Pagination**: Handle large property portfolios efficiently
- **Caching**: Fast access to frequently used data
- **Offline Support**: Basic functionality when offline

### **User Experience**
- **Responsive Design**: Works on all device types
- **Fast Loading**: Optimized page load times
- **Intuitive Navigation**: Easy-to-use interface
- **Real-time Updates**: Live data updates and notifications

## Future Enhancements

### **Planned Features**
- **Mobile App**: Native mobile application for property managers
- **IoT Integration**: Smart building sensors and automation
- **Advanced Analytics**: Predictive analytics and insights
- **API Integration**: Third-party system integrations
- **Multi-language Support**: International property management

### **Scalability Improvements**
- **Microservices Architecture**: Modular system components
- **Cloud Deployment**: Scalable cloud infrastructure
- **Real-time Collaboration**: Multi-user simultaneous access
- **Advanced Reporting**: Custom report builder and dashboards

---

## Backend Connectivity Preparation

This section provides a comprehensive step-by-step guide to prepare the Property Management module for backend connectivity, following best practices and the established type system architecture.

### **Phase 1: API Layer Enhancement**

#### **Step 1.1: Complete API Client Implementation**

**Current State:** Basic API client exists with authentication support
**Required Actions:**

1. **Enhance Error Handling**
```typescript
// src/services/api/client.ts
class ApiClient {
  // Add request/response interceptors
  private requestInterceptor?: (config: RequestConfig) => RequestConfig;
  private responseInterceptor?: (response: Response) => Response;
  
  // Add retry logic for failed requests
  private async retryRequest<T>(requestFn: () => Promise<ApiResponse<T>>, retries = 3): Promise<ApiResponse<T>> {
    try {
      return await requestFn();
    } catch (error) {
      if (retries > 0 && this.isRetryableError(error)) {
        await this.delay(1000 * (4 - retries)); // Exponential backoff
        return this.retryRequest(requestFn, retries - 1);
      }
      throw error;
    }
  }
  
  private isRetryableError(error: any): boolean {
    return error.status >= 500 || error.status === 429;
  }
  
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
```

2. **Add Request/Response Logging**
```typescript
// src/services/api/middleware/logging.ts
export class ApiLogger {
  static logRequest(method: string, url: string, data?: any) {
    console.log(`[API] ${method} ${url}`, data);
  }
  
  static logResponse(status: number, data: any) {
    console.log(`[API] Response ${status}`, data);
  }
  
  static logError(error: any) {
    console.error(`[API] Error:`, error);
  }
}
```

3. **Implement Request Caching**
```typescript
// src/services/api/cache.ts
export class ApiCache {
  private cache = new Map<string, { data: any; timestamp: number; ttl: number }>();
  
  set(key: string, data: any, ttl: number = 5 * 60 * 1000) {
    this.cache.set(key, { data, timestamp: Date.now(), ttl });
  }
  
  get(key: string): any | null {
    const item = this.cache.get(key);
    if (!item) return null;
    
    if (Date.now() - item.timestamp > item.ttl) {
      this.cache.delete(key);
      return null;
    }
    
    return item.data;
  }
  
  clear() {
    this.cache.clear();
  }
}
```

#### **Step 1.2: Property-Specific API Services**

**Create comprehensive property management services:**

```typescript
// src/services/business/propertyService.ts
import { apiClient } from "../api/client";
import { 
  Property, Block, Unit, Planimetry, CommonArea,
  CreatePropertyRequest, UpdatePropertyRequest,
  PropertyResponse, PropertiesResponse 
} from "@/types";

export class PropertyService {
  // Property CRUD operations
  async getProperties(filters?: PropertyFilters): Promise<PropertiesResponse> {
    const queryParams = this.buildQueryParams(filters);
    return apiClient.get<Property[]>(`/properties${queryParams}`);
  }
  
  async getProperty(id: string): Promise<PropertyResponse> {
    return apiClient.get<Property>(`/properties/${id}`);
  }
  
  async createProperty(data: CreatePropertyRequest): Promise<PropertyResponse> {
    return apiClient.post<Property>('/properties', data);
  }
  
  async updateProperty(id: string, data: UpdatePropertyRequest): Promise<PropertyResponse> {
    return apiClient.put<Property>(`/properties/${id}`, data);
  }
  
  async deleteProperty(id: string): Promise<void> {
    return apiClient.delete<void>(`/properties/${id}`);
  }
  
  // Block operations
  async getBlocks(propertyId: string): Promise<{ data: Block[]; status: number; message: string }> {
    return apiClient.get<Block[]>(`/properties/${propertyId}/blocks`);
  }
  
  async createBlock(propertyId: string, data: CreateBlockRequest): Promise<{ data: Block; status: number; message: string }> {
    return apiClient.post<Block>(`/properties/${propertyId}/blocks`, data);
  }
  
  // Unit operations
  async getUnits(propertyId: string, blockId?: string): Promise<{ data: Unit[]; status: number; message: string }> {
    const endpoint = blockId 
      ? `/properties/${propertyId}/blocks/${blockId}/units`
      : `/properties/${propertyId}/units`;
    return apiClient.get<Unit[]>(endpoint);
  }
  
  async createUnit(propertyId: string, blockId: string, data: CreateUnitRequest): Promise<{ data: Unit; status: number; message: string }> {
    return apiClient.post<Unit>(`/properties/${propertyId}/blocks/${blockId}/units`, data);
  }
  
  // Planimetry operations
  async getPlanimetry(propertyId: string): Promise<{ data: Planimetry[]; status: number; message: string }> {
    return apiClient.get<Planimetry[]>(`/properties/${propertyId}/planimetry`);
  }
  
  async uploadPlanimetry(propertyId: string, file: File): Promise<{ data: Planimetry; status: number; message: string }> {
    const formData = new FormData();
    formData.append('file', file);
    return apiClient.upload<Planimetry>(`/properties/${propertyId}/planimetry`, formData);
  }
  
  // Common areas operations
  async getCommonAreas(propertyId: string): Promise<{ data: CommonArea[]; status: number; message: string }> {
    return apiClient.get<CommonArea[]>(`/properties/${propertyId}/common-areas`);
  }
  
  private buildQueryParams(filters?: PropertyFilters): string {
    if (!filters) return '';
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        params.append(key, String(value));
      }
    });
    return params.toString() ? `?${params.toString()}` : '';
  }
}

export const propertyService = new PropertyService();
```

#### **Step 1.3: Tenant Management API Services**

```typescript
// src/services/business/tenantService.ts
import { apiClient } from "../api/client";
import { 
  Tenant, Resident, Document, 
  CreateTenantRequest, UpdateTenantRequest,
  TenantResponse, TenantsResponse 
} from "@/types";

export class TenantService {
  // Global tenant operations
  async getTenants(filters?: TenantFilters): Promise<TenantsResponse> {
    const queryParams = this.buildQueryParams(filters);
    return apiClient.get<Tenant[]>(`/tenants${queryParams}`);
  }
  
  async getTenant(id: string): Promise<TenantResponse> {
    return apiClient.get<Tenant>(`/tenants/${id}`);
  }
  
  async createTenant(data: CreateTenantRequest): Promise<TenantResponse> {
    return apiClient.post<Tenant>('/tenants', data);
  }
  
  async updateTenant(id: string, data: UpdateTenantRequest): Promise<TenantResponse> {
    return apiClient.put<Tenant>(`/tenants/${id}`, data);
  }
  
  async deleteTenant(id: string): Promise<void> {
    return apiClient.delete<void>(`/tenants/${id}`);
  }
  
  // Property-specific tenant operations
  async getPropertyTenants(propertyId: string, filters?: TenantFilters): Promise<TenantsResponse> {
    const queryParams = this.buildQueryParams(filters);
    return apiClient.get<Tenant[]>(`/properties/${propertyId}/tenants${queryParams}`);
  }
  
  // Unit-specific tenant operations
  async getUnitTenant(propertyId: string, unitId: string): Promise<TenantResponse> {
    return apiClient.get<Tenant>(`/properties/${propertyId}/units/${unitId}/tenant`);
  }
  
  // Resident operations
  async getResidents(tenantId: string): Promise<{ data: Resident[]; status: number; message: string }> {
    return apiClient.get<Resident[]>(`/tenants/${tenantId}/residents`);
  }
  
  async addResident(tenantId: string, data: CreateResidentRequest): Promise<{ data: Resident; status: number; message: string }> {
    return apiClient.post<Resident>(`/tenants/${tenantId}/residents`, data);
  }
  
  // Document operations
  async getTenantDocuments(tenantId: string): Promise<{ data: Document[]; status: number; message: string }> {
    return apiClient.get<Document[]>(`/tenants/${tenantId}/documents`);
  }
  
  async uploadDocument(tenantId: string, file: File, type: string): Promise<{ data: Document; status: number; message: string }> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', type);
    return apiClient.upload<Document>(`/tenants/${tenantId}/documents`, formData);
  }
  
  // Lease management
  async renewLease(tenantId: string, data: LeaseRenewalRequest): Promise<TenantResponse> {
    return apiClient.post<Tenant>(`/tenants/${tenantId}/renew-lease`, data);
  }
  
  async terminateLease(tenantId: string, data: LeaseTerminationRequest): Promise<TenantResponse> {
    return apiClient.post<Tenant>(`/tenants/${tenantId}/terminate-lease`, data);
  }
  
  private buildQueryParams(filters?: TenantFilters): string {
    if (!filters) return '';
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        params.append(key, String(value));
      }
    });
    return params.toString() ? `?${params.toString()}` : '';
  }
}

export const tenantService = new TenantService();
```

### **Phase 2: Business Logic Utils Implementation**

#### **Step 2.1: Create Property Management Utils**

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

export const validatePropertyData = (data: Partial<Property>) => {
  const errors: string[] = [];
  
  if (!data.name?.trim()) {
    errors.push('Property name is required');
  }
  
  if (!data.physicalAddress?.trim()) {
    errors.push('Physical address is required');
  }
  
  if (!data.city?.trim()) {
    errors.push('City is required');
  }
  
  if (!data.manager?.trim()) {
    errors.push('Manager is required');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
};

export const formatPropertyCoordinates = (location: { lat: number; long: number }): string => {
  return `${location.lat.toFixed(6)}, ${location.long.toFixed(6)}`;
};

export const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
  const R = 6371; // Earth's radius in kilometers
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
};
```

#### **Step 2.2: Create Tenant Management Utils**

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

export const validateTenantData = (data: Partial<Tenant>) => {
  const errors: string[] = [];
  
  if (!data.name?.trim()) {
    errors.push('Tenant name is required');
  }
  
  if (!data.email?.trim() || !validateEmail(data.email)) {
    errors.push('Valid email is required');
  }
  
  if (!data.phone?.trim()) {
    errors.push('Phone number is required');
  }
  
  if (!data.unitId) {
    errors.push('Unit assignment is required');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
};

export const calculateLeaseDuration = (tenant: Tenant): number => {
  const start = new Date(tenant.leaseStart);
  const end = new Date(tenant.leaseEnd);
  const diffTime = Math.abs(end.getTime() - start.getTime());
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

export const isLeaseExpiringSoon = (tenant: Tenant, daysThreshold: number = 30): boolean => {
  const today = new Date();
  const leaseEnd = new Date(tenant.leaseEnd);
  const diffTime = leaseEnd.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays <= daysThreshold && diffDays > 0;
};

export const formatLeasePeriod = (tenant: Tenant): string => {
  const start = new Date(tenant.leaseStart);
  const end = new Date(tenant.leaseEnd);
  return `${start.toLocaleDateString()} - ${end.toLocaleDateString()}`;
};
```

#### **Step 2.3: Create Validation Utils**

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
```

### **Phase 3: State Management Enhancement**

#### **Step 3.1: Update Property Store with API Integration**

```typescript
// src/hooks/use-property-store.ts
import { create } from "zustand";
import { Property, PropertyStore } from "@/types";
import { propertyService } from "@/services/business/propertyService";

export const usePropertyStore = create<PropertyStore>((set, get) => ({
  properties: [],
  isLoading: false,
  error: null,
  
  // API-integrated actions
  loadProperties: async (filters?: PropertyFilters) => {
    set({ isLoading: true, error: null });
    try {
      const response = await propertyService.getProperties(filters);
      set({ properties: response.data, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },
  
  addProperty: async (property: Omit<Property, "id">) => {
    set({ isLoading: true, error: null });
    try {
      const response = await propertyService.createProperty(property);
      set((state) => ({
        properties: [...state.properties, response.data],
        isLoading: false,
      }));
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },
  
  updateProperty: async (id: string, property: Partial<Property>) => {
    set({ isLoading: true, error: null });
    try {
      const response = await propertyService.updateProperty(id, property);
      set((state) => ({
        properties: state.properties.map((p) =>
          p.id === id ? { ...p, ...response.data } : p
        ),
        isLoading: false,
      }));
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },
  
  deleteProperty: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      await propertyService.deleteProperty(id);
      set((state) => ({
        properties: state.properties.filter((p) => p.id !== id),
        isLoading: false,
      }));
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },
  
  getProperty: (id: string) => {
    return get().properties.find((p) => p.id === id);
  },
  
  clearError: () => set({ error: null }),
}));
```

#### **Step 3.2: Update Tenant Store with API Integration**

```typescript
// src/hooks/use-tenant-store.ts
import { create } from "zustand";
import { Tenant, TenantStore } from "@/types";
import { tenantService } from "@/services/business/tenantService";

export const useTenantStore = create<TenantStore>((set, get) => ({
  tenants: [],
  isLoading: false,
  error: null,
  
  // API-integrated actions
  loadTenants: async (filters?: TenantFilters) => {
    set({ isLoading: true, error: null });
    try {
      const response = await tenantService.getTenants(filters);
      set({ tenants: response.data, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },
  
  addTenant: async (tenant: Omit<Tenant, "id">) => {
    set({ isLoading: true, error: null });
    try {
      const response = await tenantService.createTenant(tenant);
      set((state) => ({
        tenants: [...state.tenants, response.data],
        isLoading: false,
      }));
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },
  
  updateTenant: async (id: string, tenant: Partial<Tenant>) => {
    set({ isLoading: true, error: null });
    try {
      const response = await tenantService.updateTenant(id, tenant);
      set((state) => ({
        tenants: state.tenants.map((t) =>
          t.id === id ? { ...t, ...response.data } : t
        ),
        isLoading: false,
      }));
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },
  
  deleteTenant: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      await tenantService.deleteTenant(id);
      set((state) => ({
        tenants: state.tenants.filter((t) => t.id !== id),
        isLoading: false,
      }));
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },
  
  getTenant: (id: string) => {
    return get().tenants.find((t) => t.id === id);
  },
  
  clearError: () => set({ error: null }),
}));
```

### **Phase 4: Error Handling & Middleware**

#### **Step 4.1: Create Error Handling Middleware**

```typescript
// src/services/api/middleware/errorHandler.ts
import { ApiResponse, ErrorResponse } from '@/types/api/responses';

export class ApiErrorHandler {
  static handleError(error: any): ErrorResponse {
    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response;
      
      switch (status) {
        case 400:
          return {
            error: {
              code: 'VALIDATION_ERROR',
              message: data.message || 'Invalid request data',
              details: data.details,
            },
            status,
          };
          
        case 401:
          return {
            error: {
              code: 'AUTHENTICATION_ERROR',
              message: 'Authentication required',
            },
            status,
          };
          
        case 403:
          return {
            error: {
              code: 'AUTHORIZATION_ERROR',
              message: 'Insufficient permissions',
              requiredPermissions: data.requiredPermissions,
            },
            status,
          };
          
        case 404:
          return {
            error: {
              code: 'NOT_FOUND',
              message: 'Resource not found',
            },
            status,
          };
          
        case 500:
          return {
            error: {
              code: 'SERVER_ERROR',
              message: 'Internal server error',
            },
            status,
          };
          
        default:
          return {
            error: {
              code: 'UNKNOWN_ERROR',
              message: data.message || 'An unexpected error occurred',
            },
            status,
          };
      }
    } else if (error.request) {
      // Network error
      return {
        error: {
          code: 'NETWORK_ERROR',
          message: 'Network connection failed',
        },
        status: 0,
      };
    } else {
      // Other error
      return {
        error: {
          code: 'UNKNOWN_ERROR',
          message: error.message || 'An unexpected error occurred',
        },
        status: 0,
      };
    }
  }
  
  static isRetryableError(error: any): boolean {
    const status = error.response?.status || 0;
    return status >= 500 || status === 429;
  }
}
```

#### **Step 4.2: Create Authentication Middleware**

```typescript
// src/services/api/middleware/auth.ts
import { apiClient } from '../client';

export class AuthMiddleware {
  static async handleAuthError(error: any): Promise<boolean> {
    if (error.response?.status === 401) {
      // Try to refresh token
      try {
        const response = await apiClient.post('/auth/refresh', {});
        if (response.data?.token) {
          apiClient.setToken(response.data.token);
          return true; // Retry original request
        }
      } catch (refreshError) {
        // Refresh failed, redirect to login
        window.location.href = '/login';
        return false;
      }
    }
    return false;
  }
  
  static addAuthHeaders(headers: HeadersInit): HeadersInit {
    const token = localStorage.getItem('auth_token');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
  }
}
```

### **Phase 5: Type Definitions Enhancement**

#### **Step 5.1: Add API Request/Response Types**

```typescript
// src/types/api/requests.ts
export interface CreatePropertyRequest {
  name: string;
  location: { lat: number; long: number };
  type: 'Residential' | 'Commercial' | 'Industrial' | 'Mixed Use';
  physicalAddress: string;
  nearbyLandmark?: string;
  city: string;
  phoneNumber?: string;
  manager: string;
}

export interface UpdatePropertyRequest {
  name?: string;
  location?: { lat: number; long: number };
  type?: 'Residential' | 'Commercial' | 'Industrial' | 'Mixed Use';
  physicalAddress?: string;
  nearbyLandmark?: string;
  city?: string;
  phoneNumber?: string;
  manager?: string;
  status?: Status;
}

export interface CreateBlockRequest {
  name: string;
  description?: string;
  floorLevel: number;
}

export interface CreateUnitRequest {
  unitNumber: string;
  type: 'Apartment' | 'Office' | 'Shop' | 'Warehouse' | 'Studio';
  size: number;
  bedrooms?: number;
  bathrooms?: number;
}

export interface CreateTenantRequest {
  unitId: string;
  propertyId: string;
  name: string;
  email: string;
  phone: string;
  idNumber: string;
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
}

export interface UpdateTenantRequest {
  name?: string;
  email?: string;
  phone?: string;
  rent?: number;
  deposit?: number;
  paymentMethod?: 'Cash' | 'Bank Transfer' | 'Mobile Money' | 'Check';
  status?: Status;
}

export interface PropertyFilters {
  type?: string;
  status?: string;
  city?: string;
  manager?: string;
  search?: string;
}

export interface TenantFilters {
  status?: string;
  type?: string;
  propertyId?: string;
  unitId?: string;
  search?: string;
}
```

#### **Step 5.2: Add Store State Types**

```typescript
// src/types/state/stores.ts
export interface PropertyStore {
  properties: Property[];
  isLoading: boolean;
  error: string | null;
  
  // Actions
  loadProperties: (filters?: PropertyFilters) => Promise<void>;
  addProperty: (property: Omit<Property, "id">) => Promise<void>;
  updateProperty: (id: string, property: Partial<Property>) => Promise<void>;
  deleteProperty: (id: string) => Promise<void>;
  getProperty: (id: string) => Property | undefined;
  clearError: () => void;
}

export interface TenantStore {
  tenants: Tenant[];
  isLoading: boolean;
  error: string | null;
  
  // Actions
  loadTenants: (filters?: TenantFilters) => Promise<void>;
  addTenant: (tenant: Omit<Tenant, "id">) => Promise<void>;
  updateTenant: (id: string, tenant: Partial<Tenant>) => Promise<void>;
  deleteTenant: (id: string) => Promise<void>;
  getTenant: (id: string) => Tenant | undefined;
  clearError: () => void;
}
```

### **Phase 6: Component Integration**

#### **Step 6.1: Update Property Management Components**

```typescript
// src/app/workspace/property-management/page.tsx
"use client";

import { useEffect } from "react";
import { usePropertyStore } from "@/hooks/use-property-store";
import { getPropertyStats, validatePropertyData } from "@/utils/business/property";

export default function PropertiesPage() {
  const { 
    properties, 
    isLoading, 
    error, 
    loadProperties, 
    addProperty, 
    clearError 
  } = usePropertyStore();

  useEffect(() => {
    loadProperties();
  }, [loadProperties]);

  const handleAddProperty = async (formData: CreatePropertyRequest) => {
    const validation = validatePropertyData(formData);
    if (!validation.isValid) {
      // Show validation errors
      return;
    }
    
    await addProperty(formData);
  };

  const stats = properties.length > 0 ? getPropertyStats(properties[0]) : {
    totalBlocks: 0,
    totalUnits: 0,
    occupiedUnits: 0,
    vacantUnits: 0,
    occupancyRate: 0,
  };

  return (
    <div>
      {/* Component JSX with API integration */}
    </div>
  );
}
```

#### **Step 6.2: Update Tenant Management Components**

```typescript
// src/app/workspace/tenants/page.tsx
"use client";

import { useEffect } from "react";
import { useTenantStore } from "@/hooks/use-tenant-store";
import { 
  getTenantStatus, 
  calculateRentArrears, 
  validateTenantData 
} from "@/utils/business/tenant";

export default function TenantsPage() {
  const { 
    tenants, 
    isLoading, 
    error, 
    loadTenants, 
    addTenant, 
    clearError 
  } = useTenantStore();

  useEffect(() => {
    loadTenants();
  }, [loadTenants]);

  const handleAddTenant = async (formData: CreateTenantRequest) => {
    const validation = validateTenantData(formData);
    if (!validation.isValid) {
      // Show validation errors
      return;
    }
    
    await addTenant(formData);
  };

  return (
    <div>
      {/* Component JSX with API integration */}
    </div>
  );
}
```

### **Phase 7: Testing & Validation**

#### **Step 7.1: Create API Mock Service**

```typescript
// src/services/api/mockService.ts
import { Property, Tenant } from '@/types/business';

export class MockApiService {
  private static delay(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  static async getProperties(): Promise<{ data: Property[]; status: number; message: string }> {
    await this.delay(500);
    return {
      data: [
        {
          id: "1",
          name: "Sunset Apartments",
          location: { lat: 34.0522, long: -118.2437 },
          type: "Residential",
          physicalAddress: "123 Sunset Blvd, Los Angeles, CA 90028",
          city: "Los Angeles",
          manager: "John Smith",
          status: "active",
          createdAt: new Date(),
          updatedAt: new Date(),
          blocks: [],
          commonAreas: [],
        },
      ],
      status: 200,
      message: "Properties retrieved successfully",
    };
  }

  static async getTenants(): Promise<{ data: Tenant[]; status: number; message: string }> {
    await this.delay(500);
    return {
      data: [
        {
          id: "1",
          propertyId: "1",
          unitId: "UNIT-101",
          name: "John Doe",
          email: "john@example.com",
          phone: "123-456-7890",
          idNumber: "ID12345",
          status: "active",
          type: "Individual",
          leaseStart: new Date("2024-01-01"),
          leaseEnd: new Date("2024-12-31"),
          rent: 1500,
          deposit: 1500,
          paymentMethod: "Bank Transfer",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      status: 200,
      message: "Tenants retrieved successfully",
    };
  }
}
```

#### **Step 7.2: Environment Configuration**

```typescript
// src/constants/config.ts
export const APP_CONFIG = {
  name: "Enxero",
  description: "Your business management solution",
  version: "1.0.0",
  api: {
    baseUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api",
    timeout: 10000,
    retryAttempts: 3,
    retryDelay: 1000,
  },
  auth: {
    tokenKey: "auth_token",
    refreshTokenKey: "refresh_token",
    tokenExpiry: 24 * 60 * 60 * 1000, // 24 hours
  },
  features: {
    propertyManagement: true,
    tenantManagement: true,
    visitorManagement: true,
    maintenanceManagement: true,
    reporting: true,
  },
  validation: {
    password: {
      minLength: 8,
      requireUppercase: true,
      requireLowercase: true,
      requireNumber: true,
      requireSpecial: true,
    },
  },
} as const;
```

### **Phase 8: Deployment Preparation**

#### **Step 8.1: Environment Variables**

```bash
# .env.local
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_APP_NAME=Enxero Platform
NEXT_PUBLIC_APP_VERSION=1.0.0

# .env.production
NEXT_PUBLIC_API_URL=https://api.enxero.com
NEXT_PUBLIC_APP_NAME=Enxero Platform
NEXT_PUBLIC_APP_VERSION=1.0.0
```

#### **Step 8.2: Build Configuration**

```json
// package.json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "type-check": "tsc --noEmit",
    "test": "jest",
    "test:watch": "jest --watch"
  }
}
```

### **Summary of Implementation Steps**

1. **API Layer Enhancement** - Complete API client with error handling, caching, and retry logic
2. **Business Logic Utils** - Create comprehensive utility functions for property and tenant management
3. **State Management Enhancement** - Update stores with API integration and error handling
4. **Error Handling & Middleware** - Implement robust error handling and authentication middleware
5. **Type Definitions** - Add comprehensive API request/response types
6. **Component Integration** - Update components to use API services and utilities
7. **Testing & Validation** - Create mock services and validation utilities
8. **Deployment Preparation** - Configure environment variables and build settings

This comprehensive preparation ensures the Property Management module is ready for backend connectivity with proper error handling, type safety, and maintainable code structure.

---

This Property Management module provides a comprehensive solution for managing real estate portfolios, from individual properties to complex multi-property operations. The system is designed to be user-friendly while providing powerful management capabilities for property managers and administrators. 