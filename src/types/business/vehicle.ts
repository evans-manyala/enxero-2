import { BaseEntity } from '../core';

export interface Vehicle extends BaseEntity {
  propertyId: string;
  unitId?: string;
  parkingSpaceId?: string;
  make: string;
  model: string;
  year?: number;
  color?: string;
  licensePlate: string;
  ownerId: string; // Tenant or Resident ID
  ownerType: 'tenant' | 'resident';
  status: 'active' | 'inactive' | 'maintenance';
  notes?: string;
}

export interface VehicleFormData {
  propertyId: string;
  unitId?: string;
  parkingSpaceId?: string;
  make: string;
  model: string;
  year?: number;
  color?: string;
  licensePlate: string;
  ownerId: string;
  ownerType: 'tenant' | 'resident';
  status: 'active' | 'inactive' | 'maintenance';
  notes?: string;
}

export interface VehicleFilters {
  search?: string;
  make?: string;
  model?: string;
  status?: string;
  ownerType?: 'tenant' | 'resident';
  propertyId?: string;
  unitId?: string;
}

// Zod validation schema
import * as z from 'zod';

export const vehicleSchema = z.object({
  propertyId: z.string().min(1, "Property ID is required"),
  unitId: z.string().optional(),
  parkingSpaceId: z.string().optional(),
  make: z.string().min(1, "Make is required"),
  model: z.string().min(1, "Model is required"),
  year: z.number().min(1900).max(new Date().getFullYear() + 1).optional(),
  color: z.string().optional(),
  licensePlate: z.string().min(1, "License plate is required"),
  ownerId: z.string().min(1, "Owner ID is required"),
  ownerType: z.enum(['tenant', 'resident']),
  status: z.enum(['active', 'inactive', 'maintenance']),
  notes: z.string().optional(),
});

export type VehicleZod = z.infer<typeof vehicleSchema>; 