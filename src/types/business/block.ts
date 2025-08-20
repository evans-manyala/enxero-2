import { BaseEntity } from '../core';

export interface Block extends BaseEntity {
  propertyId: string;
  name: string;
  description?: string;
  floorLevel: number;
  type: 'Residential' | 'Commercial' | 'Industrial' | 'Mixed Use';
  accessCode?: string;
  numberOfFloors: number;
  completionDate?: Date;
  notes?: string;
  status: 'active' | 'inactive' | 'maintenance' | 'construction';
  units: Unit[];
}

export interface BlockFormData {
  propertyId: string;
  name: string;
  description?: string;
  floorLevel: number;
  type: 'Residential' | 'Commercial' | 'Industrial' | 'Mixed Use';
  accessCode?: string;
  numberOfFloors: number;
  completionDate?: string;
  notes?: string;
  status: 'active' | 'inactive' | 'maintenance' | 'construction';
}

export interface BlockFilters {
  searchQuery: string;
  typeFilter?: 'all' | 'Residential' | 'Commercial' | 'Industrial' | 'Mixed Use';
  statusFilter?: 'all' | 'active' | 'inactive' | 'maintenance' | 'construction';
  floorLevelFilter?: number;
}

// Import Unit type to avoid circular dependency
export interface Unit {
  id: string;
  blockId: string;
  propertyId: string;
  unitNumber: string;
  type: 'Apartment' | 'Office' | 'Shop' | 'Warehouse' | 'Studio';
  size: number;
  bedrooms?: number;
  bathrooms?: number;
  status: 'available' | 'occupied' | 'maintenance' | 'reserved';
  tenant?: unknown;
  residents: unknown[];
}

export interface BlockStats {
  total: number;
  active: number;
  inactive: number;
  maintenance: number;
  construction: number;
  byType: {
    residential: number;
    commercial: number;
    industrial: number;
    mixedUse: number;
  };
  occupancyRate: number;
  totalUnits: number;
  occupiedUnits: number;
} 