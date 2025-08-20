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
  // Additional fields for worker management
  title?: 'Mr.' | 'Mrs.' | 'Ms.' | 'Dr.' | 'Prof.' | 'Hon.';
  workerPicture?: string;
  policeClearanceNumber?: string;
  policeClearanceExpiry?: Date;
  licenseNumber?: string;
  licenseExpiry?: Date;
  lastActive: Date;
  isUser: boolean;
  isEmployee: boolean;
}

export interface WorkerSchedule extends BaseEntity {
  workerId: string;
  shiftId: string;
  date: Date;
  startTime: string;
  endTime: string;
  status: 'scheduled' | 'completed' | 'absent' | 'late';
}

export interface Shift extends BaseEntity {
  name: string;
  startTime: string;
  endTime: string;
  color: string;
  workersRequired: number;
  workersAssigned: number;
  isActive: boolean;
  type: 'Fixed' | 'Rotational';
  // Day-specific schedules
  monday?: DaySchedule;
  tuesday?: DaySchedule;
  wednesday?: DaySchedule;
  thursday?: DaySchedule;
  friday?: DaySchedule;
  saturday?: DaySchedule;
  sunday?: DaySchedule;
  breakOut?: string;
  breakIn?: string;
  status: 'draft' | 'active' | 'inactive';
}

export interface DaySchedule {
  startTime: string;
  endTime: string;
  breakStart?: string;
  breakEnd?: string;
  isActive: boolean;
}

export interface Calendar extends BaseEntity {
  name: string;
  description?: string;
  shiftIds: string[]; // Changed from shifts: Shift[] to shiftIds: string[]
  isActive: boolean;
} 