import { BaseEntity } from '../core';

export interface Unit extends BaseEntity {
  propertyId: string;
  blockId: string;
  unitNumber: string;
  type: "Studio" | "1 Bedroom" | "2 Bedroom" | "3 Bedroom" | "Commercial" | "Office" | "Shop" | "Warehouse";
  size: number; // in square meters
  bedrooms?: number;
  bathrooms?: number;
  status: "Occupied" | "Vacant" | "Reserved" | "Under contract" | "Under maintenance" | "Under renovation";
  tenureType: "Owner Occupied" | "Rental" | "Leased" | "Shared Ownership";
  usageType: "Residential" | "Short Term Rental" | "Commercial" | "Mixed Use" | "Institutional";
  tenant?: string;
  rent: number;
  maintenanceIssues: number;
  parkingSpace?: string;
  floorLevel: number;
  notes?: string;
}

export interface UnitFormData {
  propertyId: string;
  blockId: string;
  unitNumber: string;
  type: "Studio" | "1 Bedroom" | "2 Bedroom" | "3 Bedroom" | "Commercial" | "Office" | "Shop" | "Warehouse";
  size: number;
  bedrooms?: number;
  bathrooms?: number;
  status: "Occupied" | "Vacant" | "Reserved" | "Under contract" | "Under maintenance" | "Under renovation";
  tenureType: "Owner Occupied" | "Rental" | "Leased" | "Shared Ownership";
  usageType: "Residential" | "Short Term Rental" | "Commercial" | "Mixed Use" | "Institutional";
  tenant?: string;
  rent: number;
  parkingSpace?: string;
  floorLevel: number;
  notes?: string;
}

export interface UnitFilters {
  searchQuery: string;
  blockFilter?: string;
  statusFilter: "all" | "Occupied" | "Vacant" | "Reserved" | "Under contract" | "Under maintenance" | "Under renovation";
  typeFilter: "all" | "Studio" | "1 Bedroom" | "2 Bedroom" | "3 Bedroom" | "Commercial" | "Office" | "Shop" | "Warehouse";
  tenureFilter: "all" | "Owner Occupied" | "Rental" | "Leased" | "Shared Ownership";
  usageFilter: "all" | "Residential" | "Short Term Rental" | "Commercial" | "Mixed Use" | "Institutional";
}

export interface UnitStats {
  total: number;
  occupied: number;
  vacant: number;
  reserved: number;
  underContract: number;
  underMaintenance: number;
  underRenovation: number;
  byType: {
    studio: number;
    oneBedroom: number;
    twoBedroom: number;
    threeBedroom: number;
    commercial: number;
  };
  byTenure: {
    ownerOccupied: number;
    rental: number;
    leased: number;
    sharedOwnership: number;
  };
  occupancyRate: number;
  averageRent: number;
  totalRevenue: number;
} 