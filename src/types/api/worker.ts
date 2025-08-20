import { Worker, WorkerSchedule } from '@/types/business';

// Base API response types
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  timestamp: Date;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrevious: boolean;
  };
}

// Worker API Types
export interface CreateWorkerRequest {
  propertyId: string;
  workerId: string;
  fullName: string;
  email: string;
  phone: string;
  idNumber: string;
  workerType: 'Cleaner' | 'Gardener' | 'Maintenance' | 'Security' | 'Other';
  shift: 'Morning' | 'Afternoon' | 'Night' | 'Flexible';
  location: string;
  hireDate: Date;
  salary: number;
  nextOfKin?: {
    name: string;
    relationship: string;
    phone: string;
  };
  title?: 'Mr.' | 'Mrs.' | 'Ms.' | 'Dr.' | 'Prof.' | 'Hon.';
  workerPicture?: string;
  policeClearanceNumber?: string;
  policeClearanceExpiry?: Date;
  licenseNumber?: string;
  licenseExpiry?: Date;
  isUser: boolean;
  isEmployee: boolean;
}

export interface UpdateWorkerRequest {
  fullName?: string;
  email?: string;
  phone?: string;
  idNumber?: string;
  workerType?: 'Cleaner' | 'Gardener' | 'Maintenance' | 'Security' | 'Other';
  shift?: 'Morning' | 'Afternoon' | 'Night' | 'Flexible';
  location?: string;
  status?: 'active' | 'inactive' | 'suspended' | 'terminated';
  terminationDate?: Date;
  salary?: number;
  nextOfKin?: {
    name: string;
    relationship: string;
    phone: string;
  };
  title?: 'Mr.' | 'Mrs.' | 'Ms.' | 'Dr.' | 'Prof.' | 'Hon.';
  workerPicture?: string;
  policeClearanceNumber?: string;
  policeClearanceExpiry?: Date;
  licenseNumber?: string;
  licenseExpiry?: Date;
  isUser?: boolean;
  isEmployee?: boolean;
}

export interface WorkerResponse extends ApiResponse<Worker> {}
export interface WorkersResponse extends PaginatedResponse<Worker> {}

// Worker Search and Filter Types
export interface WorkerSearchRequest {
  query?: string;
  filters?: {
    workerType?: string[];
    shift?: string[];
    status?: string[];
    location?: string[];
    hasExpiringDocuments?: boolean;
    salaryRange?: {
      min: number;
      max: number;
    };
    hireDateRange?: {
      start: Date;
      end: Date;
    };
  };
  sortBy?: keyof Worker;
  sortDirection?: 'asc' | 'desc';
  page?: number;
  pageSize?: number;
}

export interface WorkerSearchResponse extends PaginatedResponse<Worker> {
  searchStats: {
    total: number;
    filtered: number;
    appliedFilters: boolean;
  };
}

// Worker Bulk Operations
export interface BulkWorkerRequest {
  operation: 'update' | 'delete' | 'activate' | 'deactivate';
  workerIds: string[];
  updates?: Partial<UpdateWorkerRequest>;
}

export interface BulkWorkerResponse extends ApiResponse<{
  success: string[];
  failed: Array<{
    workerId: string;
    error: string;
  }>;
}> {}

// Worker Export Types
export interface WorkerExportRequest {
  format: 'csv' | 'json' | 'excel' | 'pdf';
  filters?: WorkerSearchRequest['filters'];
  fields?: (keyof Worker)[];
}

export interface WorkerExportResponse extends ApiResponse<{
  downloadUrl: string;
  expiresAt: Date;
  recordCount: number;
}> {}

// Worker Analytics Types
export interface WorkerAnalyticsRequest {
  dateRange: {
    start: Date;
    end: Date;
  };
  filters?: {
    workerTypes?: string[];
    locations?: string[];
    statuses?: string[];
  };
  metrics: ('attendance' | 'performance' | 'compliance' | 'utilization')[];
}

export interface WorkerAnalyticsResponse extends ApiResponse<{
  attendance: {
    totalWorkers: number;
    present: number;
    absent: number;
    late: number;
    attendanceRate: number;
    dailyBreakdown: Array<{
      date: string;
      present: number;
      absent: number;
      late: number;
    }>;
  };
  performance: {
    averagePerformanceScore: number;
    topPerformers: Worker[];
    underPerformers: Worker[];
    performanceDistribution: Array<{
      range: string;
      count: number;
      percentage: number;
    }>;
  };
  compliance: {
    expiringLicenses: Worker[];
    expiringPoliceClearances: Worker[];
    missingDocuments: Worker[];
    complianceRate: number;
  };
  utilization: {
    averageUtilization: number;
    utilizationByWorker: Array<{
      workerId: string;
      workerName: string;
      utilizationRate: number;
      hoursWorked: number;
    }>;
  };
}> {}

// Schedule API Types
export interface CreateScheduleRequest {
  workerId: string;
  shiftId: string;
  date: Date;
  startTime: string;
  endTime: string;
  notes?: string;
}

export interface UpdateScheduleRequest {
  startTime?: string;
  endTime?: string;
  status?: 'scheduled' | 'completed' | 'absent' | 'late';
  notes?: string;
}

export interface ScheduleResponse extends ApiResponse<WorkerSchedule> {}
export interface SchedulesResponse extends PaginatedResponse<WorkerSchedule> {}

// Schedule Search and Filter Types
export interface ScheduleSearchRequest {
  dateRange?: {
    start: Date;
    end: Date;
  };
  filters?: {
    workerIds?: string[];
    shiftIds?: string[];
    status?: string[];
  };
  sortBy?: keyof WorkerSchedule;
  sortDirection?: 'asc' | 'desc';
  page?: number;
  pageSize?: number;
}

export interface ScheduleSearchResponse extends PaginatedResponse<WorkerSchedule> {}

// Schedule Optimization Types
export interface ScheduleOptimizationRequest {
  workers: string[];
  shifts: string[];
  constraints: {
    maxHoursPerWeek: number;
    minBreakDuration: number;
    targetUtilization: number;
    allowOvertime: boolean;
    maxOvertimeHours: number;
    maxConsecutiveDays: number;
    minRestPeriod: number;
  };
  objectives: ('minimize_cost' | 'maximize_utilization' | 'minimize_conflicts' | 'ensure_fairness')[];
}

export interface ScheduleOptimizationResponse extends ApiResponse<{
  schedules: WorkerSchedule[];
  metrics: {
    totalCost: number;
    utilizationRate: number;
    conflictCount: number;
    fairnessScore: number;
  };
  conflicts: Array<{
    workerId: string;
    workerName: string;
    conflictingSchedules: string[];
    severity: 'low' | 'medium' | 'high' | 'critical';
    type: 'time_overlap' | 'capacity_exceeded' | 'skill_mismatch' | 'rest_period_violation';
  }>;
}> {}

// Schedule Conflict Types
export interface ScheduleConflictRequest {
  schedules: string[];
  includeResolved?: boolean;
}

export interface ScheduleConflictResponse extends ApiResponse<Array<{
  workerId: string;
  workerName: string;
  conflictingSchedules: Array<{
    id: string;
    date: Date;
    startTime: string;
    endTime: string;
    shiftName: string;
  }>;
  severity: 'low' | 'medium' | 'high' | 'critical';
  type: 'time_overlap' | 'capacity_exceeded' | 'skill_mismatch' | 'rest_period_violation';
}>> {}

// Shift Swap Types
export interface ShiftSwapRequest {
  worker1Id: string;
  worker2Id: string;
  schedule1Id: string;
  schedule2Id: string;
  reason?: string;
  requestedBy: string;
}

export interface ShiftSwapResponse extends ApiResponse<{
  success: boolean;
  message: string;
  updatedSchedules: WorkerSchedule[];
}> {}

// Time-off Request Types
export interface TimeOffRequest {
  workerId: string;
  startDate: Date;
  endDate: Date;
  reason: string;
  requestType: 'vacation' | 'sick_leave' | 'personal' | 'other';
  requestedBy: string;
}

export interface TimeOffResponse extends ApiResponse<{
  success: boolean;
  message: string;
  affectedSchedules: WorkerSchedule[];
}> {}

// Capacity Planning Types
export interface CapacityAnalysisRequest {
  dateRange: {
    start: Date;
    end: Date;
  };
  includeProjections?: boolean;
}

export interface CapacityAnalysisResponse extends ApiResponse<{
  currentCapacity: number;
  projectedCapacity: number;
  capacityGaps: Array<{
    date: Date;
    requiredWorkers: number;
    availableWorkers: number;
    gap: number;
  }>;
  recommendations: string[];
}> {}

// API Error Types
export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
  timestamp: Date;
}

export interface ValidationError extends ApiError {
  code: 'VALIDATION_ERROR';
  fieldErrors: Array<{
    field: string;
    message: string;
  }>;
}

export interface ConflictError extends ApiError {
  code: 'CONFLICT_ERROR';
  conflicts: Array<{
    type: string;
    details: Record<string, unknown>;
  }>;
}

export interface PermissionError extends ApiError {
  code: 'PERMISSION_ERROR';
  requiredPermissions: string[];
  userPermissions: string[];
}

// API Endpoint Types
export interface WorkerEndpoints {
  // CRUD Operations
  'GET /api/workers': {
    request: WorkerSearchRequest;
    response: WorkersResponse;
  };
  'GET /api/workers/:id': {
    request: { id: string };
    response: WorkerResponse;
  };
  'POST /api/workers': {
    request: CreateWorkerRequest;
    response: WorkerResponse;
  };
  'PUT /api/workers/:id': {
    request: { id: string; data: UpdateWorkerRequest };
    response: WorkerResponse;
  };
  'DELETE /api/workers/:id': {
    request: { id: string };
    response: ApiResponse<{ deleted: boolean }>;
  };

  // Bulk Operations
  'POST /api/workers/bulk': {
    request: BulkWorkerRequest;
    response: BulkWorkerResponse;
  };

  // Export
  'POST /api/workers/export': {
    request: WorkerExportRequest;
    response: WorkerExportResponse;
  };

  // Analytics
  'POST /api/workers/analytics': {
    request: WorkerAnalyticsRequest;
    response: WorkerAnalyticsResponse;
  };
}

export interface ScheduleEndpoints {
  // CRUD Operations
  'GET /api/schedules': {
    request: ScheduleSearchRequest;
    response: SchedulesResponse;
  };
  'GET /api/schedules/:id': {
    request: { id: string };
    response: ScheduleResponse;
  };
  'POST /api/schedules': {
    request: CreateScheduleRequest;
    response: ScheduleResponse;
  };
  'PUT /api/schedules/:id': {
    request: { id: string; data: UpdateScheduleRequest };
    response: ScheduleResponse;
  };
  'DELETE /api/schedules/:id': {
    request: { id: string };
    response: ApiResponse<{ deleted: boolean }>;
  };

  // Optimization
  'POST /api/schedules/optimize': {
    request: ScheduleOptimizationRequest;
    response: ScheduleOptimizationResponse;
  };

  // Conflicts
  'POST /api/schedules/conflicts': {
    request: ScheduleConflictRequest;
    response: ScheduleConflictResponse;
  };

  // Shift Swap
  'POST /api/schedules/swap': {
    request: ShiftSwapRequest;
    response: ShiftSwapResponse;
  };

  // Time-off
  'POST /api/schedules/time-off': {
    request: TimeOffRequest;
    response: TimeOffResponse;
  };

  // Capacity Analysis
  'POST /api/schedules/capacity': {
    request: CapacityAnalysisRequest;
    response: CapacityAnalysisResponse;
  };
}

// Combined API Types
export type WorkerApi = WorkerEndpoints & ScheduleEndpoints; 