import { BaseEntity } from '../core';

export interface Resident extends BaseEntity {
  propertyId: string;
  name: string;
  email: string;
  phone: string;
  unitId: string;
  status: "active" | "inactive" | "pending" | "suspended";
  type: "Individual" | "Corporate" | "Student";
  leaseStart: Date;
  leaseEnd: Date;
  rent: number;
  idNumber: string;
  deposit: number;
  paymentMethod: "Cash" | "Bank Transfer" | "Mobile Money" | "Check";
  contractHolder?: boolean;
  emergencyContact?: string;
  emergencyPhone?: string;
  moveInDate?: Date;
  moveOutDate?: Date;
  notes?: string;
}

export interface ResidentFormData {
  propertyId: string;
  name: string;
  email: string;
  phone: string;
  unitId: string;
  status: "active" | "inactive" | "pending" | "suspended";
  type: "Individual" | "Corporate" | "Student";
  leaseStart: string;
  leaseEnd: string;
  rent: number;
  idNumber: string;
  deposit: number;
  paymentMethod: "Cash" | "Bank Transfer" | "Mobile Money" | "Check";
  contractHolder?: boolean;
  emergencyContact?: string;
  emergencyPhone?: string;
  moveInDate?: string;
  moveOutDate?: string;
  notes?: string;
}

export interface ResidentFilters {
  searchQuery: string;
  statusFilter: "all" | "active" | "inactive" | "pending" | "suspended";
  unitFilter?: string;
  typeFilter?: "all" | "Individual" | "Corporate" | "Student";
} 