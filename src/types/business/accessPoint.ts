import { BaseEntity, Status } from '../core';

export interface AccessPoint extends BaseEntity {
  propertyId: string;
  name: string;
  type: 'main_entrance' | 'parking_entrance' | 'service_entrance' | 'emergency_exit';
  location: string;
  status: Status;
  accessMethods: ('key_card' | 'pass_code' | 'biometric' | 'remote_access')[];
  authorizedUsers: string[]; // User IDs
  lastUsed?: Date;
  notes?: string;
}

export interface PropertyPass extends BaseEntity {
  propertyId: string;
  accessPointId: string;
  passNumber: string;
  passType: 'resident' | 'visitor' | 'contractor' | 'service';
  issuedTo: string; // Tenant/Resident/Visitor ID
  validFrom: Date;
  validUntil: Date;
  status: 'active' | 'expired' | 'revoked';
  qrCode?: string;
  usageCount: number;
  lastUsed?: Date;
  notes?: string;
}

export interface AccessPointFormData {
  propertyId: string;
  name: string;
  type: 'main_entrance' | 'parking_entrance' | 'service_entrance' | 'emergency_exit';
  location: string;
  status: Status;
  accessMethods: ('key_card' | 'pass_code' | 'biometric' | 'remote_access')[];
  authorizedUsers: string[];
  notes?: string;
}

export interface PropertyPassFormData {
  propertyId: string;
  accessPointId: string;
  passNumber: string;
  passType: 'resident' | 'visitor' | 'contractor' | 'service';
  issuedTo: string;
  validFrom: string;
  validUntil: string;
  status: 'active' | 'expired' | 'revoked';
  notes?: string;
}

export interface AccessPointFilters {
  search?: string;
  type?: string;
  status?: string;
  propertyId?: string;
}

export interface PropertyPassFilters {
  search?: string;
  passType?: string;
  status?: string;
  propertyId?: string;
  accessPointId?: string;
}

// Zod validation schemas
import * as z from 'zod';

export const accessPointSchema = z.object({
  propertyId: z.string().min(1, "Property ID is required"),
  name: z.string().min(1, "Name is required"),
  type: z.enum(['main_entrance', 'parking_entrance', 'service_entrance', 'emergency_exit']),
  location: z.string().min(1, "Location is required"),
  status: z.enum(['active', 'inactive', 'maintenance']),
  accessMethods: z.array(z.enum(['key_card', 'pass_code', 'biometric', 'remote_access'])).min(1, "At least one access method is required"),
  authorizedUsers: z.array(z.string()),
  notes: z.string().optional(),
});

export const propertyPassSchema = z.object({
  propertyId: z.string().min(1, "Property ID is required"),
  accessPointId: z.string().min(1, "Access point ID is required"),
  passNumber: z.string().min(1, "Pass number is required"),
  passType: z.enum(['resident', 'visitor', 'contractor', 'service']),
  issuedTo: z.string().min(1, "Issued to is required"),
  validFrom: z.string().min(1, "Valid from date is required"),
  validUntil: z.string().min(1, "Valid until date is required"),
  status: z.enum(['active', 'expired', 'revoked']),
  notes: z.string().optional(),
});

export type AccessPointZod = z.infer<typeof accessPointSchema>;
export type PropertyPassZod = z.infer<typeof propertyPassSchema>; 