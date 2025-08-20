import { BaseEntity } from '../core';
import { Worker, Shift } from './worker';

// Advanced scheduling types
export interface ScheduleTemplate extends BaseEntity {
  name: string;
  description?: string;
  shifts: Shift[];
  isRecurring: boolean;
  recurrencePattern?: RecurrencePattern;
  isActive: boolean;
  createdBy: string;
  organizationId: string;
}

export interface RecurrencePattern {
  type: 'daily' | 'weekly' | 'monthly' | 'yearly';
  interval: number;
  daysOfWeek?: number[]; // 0-6 (Sunday-Saturday)
  dayOfMonth?: number;
  monthOfYear?: number;
  endDate?: Date;
  maxOccurrences?: number;
}

export interface ScheduleRequest extends BaseEntity {
  workerId: string;
  shiftId: string;
  date: Date;
  startTime: string;
  endTime: string;
  reason?: string;
  requestedBy: string;
  status: 'pending' | 'approved' | 'rejected';
  reviewedBy?: string;
  reviewedAt?: Date;
  reviewNotes?: string;
}

export interface ScheduleSwap extends BaseEntity {
  requesterId: string;
  targetWorkerId: string;
  requesterShiftId: string;
  targetShiftId: string;
  requesterDate: Date;
  targetDate: Date;
  reason?: string;
  status: 'pending' | 'approved' | 'rejected';
  approvedBy?: string;
  approvedAt?: Date;
  rejectionReason?: string;
}

export interface ScheduleOvertime extends BaseEntity {
  workerId: string;
  shiftId: string;
  date: Date;
  startTime: string;
  endTime: string;
  hours: number;
  rate: number;
  reason?: string;
  approvedBy?: string;
  approvedAt?: Date;
  status: 'pending' | 'approved' | 'rejected';
}

export interface ScheduleBreak extends BaseEntity {
  scheduleId: string;
  startTime: string;
  endTime: string;
  duration: number; // in minutes
  breakType: 'lunch' | 'coffee' | 'rest' | 'other';
  isPaid: boolean;
}

export interface ScheduleNotification extends BaseEntity {
  workerId: string;
  scheduleId: string;
  type: 'reminder' | 'confirmation' | 'change' | 'cancellation';
  message: string;
  sentAt: Date;
  isRead: boolean;
  readAt?: Date;
  deliveryMethod: 'email' | 'sms' | 'push' | 'in-app';
  deliveryStatus: 'pending' | 'sent' | 'delivered' | 'failed';
}

export interface ScheduleReport extends BaseEntity {
  name: string;
  description?: string;
  type: 'worker' | 'shift' | 'department' | 'custom';
  filters: ScheduleReportFilter;
  columns: string[];
  groupBy?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  isRecurring: boolean;
  recurrencePattern?: RecurrencePattern;
  recipients: string[];
  format: 'pdf' | 'excel' | 'csv';
  lastGenerated?: Date;
  nextGeneration?: Date;
  isActive: boolean;
  createdBy: string;
  organizationId: string;
}

export interface ScheduleReportFilter {
  dateRange?: {
    start: Date;
    end: Date;
  };
  workers?: string[];
  shifts?: string[];
  status?: string[];
  departments?: string[];
  locations?: string[];
}

export interface ScheduleAnalytics {
  totalHours: number;
  averageHoursPerWorker: number;
  overtimeHours: number;
  utilizationRate: number;
  coverageRate: number;
  conflictCount: number;
  completionRate: number;
  attendanceRate: number;
  workerStats: {
    workerId: string;
    workerName: string;
    totalHours: number;
    scheduledHours: number;
    actualHours: number;
    overtimeHours: number;
    attendanceRate: number;
    completionRate: number;
  }[];
  shiftStats: {
    shiftId: string;
    shiftName: string;
    totalSchedules: number;
    completedSchedules: number;
    averageWorkers: number;
    utilizationRate: number;
  }[];
  dailyStats: {
    date: Date;
    totalWorkers: number;
    totalHours: number;
    averageUtilization: number;
    conflicts: number;
  }[];
}

export interface ScheduleSettings extends BaseEntity {
  organizationId: string;
  // General settings
  allowOvertime: boolean;
  maxOvertimeHours: number;
  requireApproval: boolean;
  approvalThreshold: number; // hours
  
  // Notification settings
  enableNotifications: boolean;
  reminderTime: number; // minutes before shift
  confirmationRequired: boolean;
  
  // Conflict settings
  allowConflicts: boolean;
  autoResolveConflicts: boolean;
  conflictResolutionStrategy: 'first-come' | 'priority' | 'manual';
  
  // Break settings
  mandatoryBreaks: boolean;
  breakDuration: number; // minutes
  breakAfterHours: number;
  
  // Reporting settings
  autoGenerateReports: boolean;
  reportFrequency: 'daily' | 'weekly' | 'monthly';
  reportRecipients: string[];
  
  // Integration settings
  syncWithCalendar: boolean;
  calendarProvider: 'google' | 'outlook' | 'other';
  webhookUrl?: string;
  
  // Advanced settings
  timezone: string;
  workingDays: number[]; // 0-6 (Sunday-Saturday)
  workingHours: {
    start: string;
    end: string;
  };
  holidays: Date[];
  customFields: Record<string, unknown>;
}

export interface ScheduleAuditLog extends BaseEntity {
  action: 'create' | 'update' | 'delete' | 'approve' | 'reject' | 'swap' | 'overtime';
  entityType: 'schedule' | 'shift' | 'worker' | 'template';
  entityId: string;
  userId: string;
  userName: string;
  changes?: Record<string, unknown>;
  reason?: string;
  ipAddress?: string;
  userAgent?: string;
}

// Utility types for scheduling operations
export interface ScheduleConflict {
  workerId: string;
  workerName: string;
  conflictingSchedules: {
    id: string;
    date: Date;
    startTime: string;
    endTime: string;
    shiftName: string;
  }[];
}

export interface ScheduleCapacity {
  shiftId: string;
  shiftName: string;
  date: Date;
  requiredWorkers: number;
  assignedWorkers: number;
  availableWorkers: number;
  utilizationRate: number;
}

export interface ScheduleOptimization {
  suggestions: {
    type: 'move' | 'swap' | 'add' | 'remove';
    workerId: string;
    shiftId: string;
    date: Date;
    reason: string;
    impact: 'high' | 'medium' | 'low';
  }[];
  metrics: {
    conflictsResolved: number;
    utilizationImproved: number;
    costSavings: number;
  };
}

// Schedule Collection - represents a collection of schedules with metadata
export interface ScheduleCollection extends BaseEntity {
  name: string;
  description?: string;
  workspace: string;
  shifts: Shift[];
  workers: Worker[];
  status: 'draft' | 'published' | 'archived';
  startDate: Date;
  endDate: Date;
  totalWorkers: number;
  totalShifts: number;
  utilizationRate: number;
  createdBy: string;
  organizationId: string;
}

// All types are already exported as interfaces above 