import { BaseEntity, Status } from '../core';
import { Property, Unit } from './property';

// Zod schema for validation (keeping for backward compatibility)
import * as z from "zod";

export const tenantSchema = z.object({
  id: z.string().optional(),
  propertyId: z.string().min(1, "Property ID is required"),
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(1, "Phone number is required"),
  unitId: z.string().min(1, "Unit is required"),
  status: z.enum(["active", "inactive", "pending", "suspended"]),
  type: z.enum(["Individual", "Corporate", "Student"]),
  leaseStart: z.string().min(1, "Lease start date is required"),
  leaseEnd: z.string().min(1, "Lease end date is required"),
  rent: z.number().min(0, "Rent must be a positive number"),
  deposit: z.number().min(0, "Deposit must be a positive number"),
  paymentMethod: z.enum(["Cash", "Bank Transfer", "Mobile Money", "Check"]),
  idNumber: z.string().min(1, "ID number is required"),
});

// Extended Tenant interface with hierarchical structure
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
  residents?: unknown[]; // Associated residents - using any to avoid circular dependency
  documents?: Document[]; // Associated documents
}

// Tenant view types for different contexts
export interface GlobalTenantView extends Tenant {
  property: Property;
  unit: Unit;
  residents: unknown[]; // Using any to avoid circular dependency
  documents: Document[];
}

export interface PropertyTenantView extends Tenant {
  unit: Unit;
  residents: unknown[]; // Using any to avoid circular dependency
  documents: Document[];
}

export interface UnitTenantView extends Tenant {
  residents: unknown[]; // Using any to avoid circular dependency
  documents: Document[];
}

// Resident interface moved to resident.ts to avoid conflicts

export interface Document extends BaseEntity {
  tenantId: string;
  propertyId: string;
  name: string;
  type: 'Lease Agreement' | 'ID Document' | 'Payment Receipt' | 'Maintenance Request' | 'Other';
  fileUrl: string;
  fileSize: number;
  mimeType: string;
  description?: string;
  isVerified: boolean;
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

// Keep the Zod inferred type for backward compatibility
export type TenantZod = z.infer<typeof tenantSchema>; 