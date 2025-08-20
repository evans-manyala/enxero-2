import { BaseEntity, Status } from '../core';
import { Tenant } from './tenant';
import { Resident } from './resident';
import { Vehicle } from './vehicle';
import { AccessPoint, PropertyPass } from './accessPoint';

// Zod schema for validation (keeping for backward compatibility)
import * as z from "zod";

export const propertySchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, "Property name is required"),
  location: z.object({
    lat: z.number(),
    long: z.number()
  }),
  type: z.enum(["Residential", "Commercial", "Industrial", "Mixed Use"]),
  physicalAddress: z.string().min(1, "Physical address is required"),
  nearbyLandmark: z.string().optional(),
  city: z.string().min(1, "City is required"),
  phoneNumber: z.string().optional(),
  manager: z.string().min(1, "Manager is required"),
  status: z.boolean(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
});

// Enhanced Property interface with cross-entity relationships
export interface Property extends BaseEntity {
  name: string;
  location: { lat: number; long: number };
  type: 'Residential' | 'Commercial' | 'Industrial' | 'Mixed Use';
  physicalAddress: string;
  nearbyLandmark?: string;
  city: string;
  phoneNumber?: string;
  manager: string;
  status: Status;
  planimetry?: Planimetry[];
  blocks: Block[];
  commonAreas: CommonArea[];
  // Cross-entity relationships
  tenants?: Tenant[];
  residents?: Resident[];
  vehicles?: Vehicle[];
  accessPoints?: AccessPoint[];
  propertyPasses?: PropertyPass[];
}

export interface Block extends BaseEntity {
  propertyId: string;
  name: string;
  description?: string;
  floorLevel: number;
  type: 'Residential' | 'Commercial' | 'Industrial' | 'Mixed Use';
  units: Unit[];
  status: Status;
  // Enhanced relationships
  tenants?: Tenant[];
  residents?: Resident[];
  vehicles?: Vehicle[];
}

export interface Unit extends BaseEntity {
  blockId: string;
  propertyId: string;
  unitNumber: string;
  type: 'Apartment' | 'Office' | 'Shop' | 'Warehouse' | 'Studio';
  size: number; // in square meters
  bedrooms?: number;
  bathrooms?: number;
  status: "Occupied" | "Vacant" | "Reserved" | "Under contract" | "Under maintenance" | "Under renovation";
  tenant?: Tenant;
  residents: Resident[];
  // Enhanced relationships
  vehicles?: Vehicle[];
  parkingSpaces?: ParkingSpace[];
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

export interface ParkingSpace extends BaseEntity {
  propertyId: string;
  blockId?: string;
  unitId?: string;
  spaceNumber: string;
  type: "Covered" | "Open Air" | "Underground" | "Visitor" | "Handicap";
  status: "Available" | "Assigned" | "Reserved" | "Maintenance";
  assignedTo?: string;
  notes?: string;
  // Enhanced relationships
  vehicles?: Vehicle[];
}

// Keep the Zod inferred type for backward compatibility
export type PropertyZod = z.infer<typeof propertySchema>; 