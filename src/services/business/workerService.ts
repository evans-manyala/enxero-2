import { Worker, WorkerSchedule, Shift } from '@/types/business';
import { CreateWorkerRequest, UpdateWorkerRequest, WorkerSearchRequest, BulkWorkerRequest, WorkerExportRequest, WorkerAnalyticsRequest, ApiResponse, WorkersResponse, WorkerResponse, BulkWorkerResponse, WorkerExportResponse, WorkerAnalyticsResponse } from '@/types/api/worker';
import { workerErrorHandler, WorkerError, WorkerErrorCode } from '@/lib/errors/workerErrors';
import { validateWorkerData } from '@/utils/business/workerUtils';

// Type definitions for API responses
interface OptimizationResult {
  schedules: WorkerSchedule[];
  metrics: {
    totalCost: number;
    utilizationRate: number;
    conflictCount: number;
    fairnessScore: number;
  };
}

interface ScheduleConflict {
  id: string;
  type: 'time_overlap' | 'capacity_exceeded' | 'skill_mismatch' | 'rest_period_violation';
  severity: 'critical' | 'high' | 'medium' | 'low';
  workerId: string;
  shiftId: string;
  date: Date;
  description: string;
}

interface ShiftSwapResult {
  success: boolean;
  message: string;
  swappedSchedules: WorkerSchedule[];
}

interface TimeOffResult {
  success: boolean;
  message: string;
  timeOffPeriod: {
    startDate: Date;
    endDate: Date;
    reason: string;
  };
}

interface CapacityAnalysis {
  currentCapacity: number;
  projectedCapacity: number;
  capacityGaps: {
    date: Date;
    requiredWorkers: number;
    availableWorkers: number;
    gap: number;
  }[];
  recommendations: string[];
}

interface WorkerPerformance {
  workerId: string;
  utilizationRate: number;
  completionRate: number;
  attendanceRate: number;
  averageHours: number;
  totalShifts: number;
  completedShifts: number;
  missedShifts: number;
  lateShifts: number;
}

export class WorkerService {
  private baseUrl: string;
  private apiKey?: string;

  constructor(baseUrl: string = '/api', apiKey?: string) {
    this.baseUrl = baseUrl;
    this.apiKey = apiKey;
  }

  // Helper method for API calls
  private async apiCall<T>(
    endpoint: string, 
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    };

    if (this.apiKey) {
      headers['Authorization'] = `Bearer ${this.apiKey}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw this.handleApiError(response.status, errorData as Record<string, unknown>);
      }

      return await response.json();
    } catch (error) {
      if (error instanceof WorkerError) {
        throw error;
      }
      throw workerErrorHandler.createError(
        WorkerErrorCode.NETWORK_ERROR,
        'Network error occurred',
        { originalError: error }
      );
    }
  }

  // Handle API errors
  private handleApiError(status: number, errorData: Record<string, unknown>): WorkerError {
    switch (status) {
      case 400:
        return workerErrorHandler.createError(
          WorkerErrorCode.VALIDATION_FAILED,
          'Invalid request data',
          errorData
        );
      case 401:
        return workerErrorHandler.createError(
          WorkerErrorCode.INSUFFICIENT_PERMISSIONS,
          'Authentication required',
          errorData
        );
      case 403:
        return workerErrorHandler.createError(
          WorkerErrorCode.INSUFFICIENT_PERMISSIONS,
          'Insufficient permissions',
          errorData
        );
      case 404:
        return workerErrorHandler.createError(
          WorkerErrorCode.WORKER_NOT_FOUND,
          'Worker not found',
          errorData
        );
      case 409:
        return workerErrorHandler.createError(
          WorkerErrorCode.SCHEDULE_CONFLICT,
          'Conflict detected',
          errorData
        );
      case 422:
        return workerErrorHandler.createError(
          WorkerErrorCode.VALIDATION_FAILED,
          'Validation failed',
          errorData
        );
      case 500:
        return workerErrorHandler.createError(
          WorkerErrorCode.SERVER_ERROR,
          'Server error occurred',
          errorData
        );
      default:
        return workerErrorHandler.createError(
          WorkerErrorCode.UNKNOWN_ERROR,
          'An unexpected error occurred',
          errorData
        );
    }
  }

  // CRUD Operations
  async getWorkers(params?: WorkerSearchRequest): Promise<WorkersResponse> {
    const queryParams = new URLSearchParams();
    
    if (params?.query) {
      queryParams.append('query', params.query);
    }
    
    if (params?.page) {
      queryParams.append('page', params.page.toString());
    }
    
    if (params?.pageSize) {
      queryParams.append('pageSize', params.pageSize.toString());
    }
    
    if (params?.sortBy) {
      queryParams.append('sortBy', params.sortBy);
    }
    
    if (params?.sortDirection) {
      queryParams.append('sortDirection', params.sortDirection);
    }
    
    if (params?.filters) {
      queryParams.append('filters', JSON.stringify(params.filters));
    }

    const endpoint = `/workers${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    return this.apiCall<WorkersResponse>(endpoint);
  }

  async getWorker(id: string): Promise<WorkerResponse> {
    return this.apiCall<WorkerResponse>(`/workers/${id}`);
  }

  async createWorker(data: CreateWorkerRequest): Promise<WorkerResponse> {
    // Validate worker data before sending to API
    const validation = validateWorkerData(data);
    if (!validation.isValid) {
      throw workerErrorHandler.createError(
        WorkerErrorCode.VALIDATION_FAILED,
        `Validation failed: ${validation.errors.join(', ')}`,
        { errors: validation.errors }
      );
    }

    return this.apiCall<WorkerResponse>('/workers', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateWorker(id: string, data: UpdateWorkerRequest): Promise<WorkerResponse> {
    // Validate partial worker data
    if (Object.keys(data).length > 0) {
      const validation = validateWorkerData(data as Partial<Worker>);
      if (!validation.isValid) {
        throw workerErrorHandler.createError(
          WorkerErrorCode.VALIDATION_FAILED,
          `Validation failed: ${validation.errors.join(', ')}`,
          { errors: validation.errors }
        );
      }
    }

    return this.apiCall<WorkerResponse>(`/workers/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteWorker(id: string): Promise<ApiResponse<{ deleted: boolean }>> {
    return this.apiCall<ApiResponse<{ deleted: boolean }>>(`/workers/${id}`, {
      method: 'DELETE',
    });
  }

  // Bulk Operations
  async bulkUpdateWorkers(operation: BulkWorkerRequest): Promise<BulkWorkerResponse> {
    return this.apiCall<BulkWorkerResponse>('/workers/bulk', {
      method: 'POST',
      body: JSON.stringify(operation),
    });
  }

  // Export Operations
  async exportWorkers(params: WorkerExportRequest): Promise<WorkerExportResponse> {
    return this.apiCall<WorkerExportResponse>('/workers/export', {
      method: 'POST',
      body: JSON.stringify(params),
    });
  }

  // Analytics Operations
  async getWorkerAnalytics(params: WorkerAnalyticsRequest): Promise<WorkerAnalyticsResponse> {
    return this.apiCall<WorkerAnalyticsResponse>('/workers/analytics', {
      method: 'POST',
      body: JSON.stringify(params),
    });
  }

  // Schedule Operations
  async getSchedules(params?: unknown): Promise<ApiResponse<WorkerSchedule[]>> {
    const queryParams = new URLSearchParams();
    
    const typedParams = params as { dateRange?: unknown; filters?: unknown } | undefined;
    
    if (typedParams?.dateRange) {
      queryParams.append('dateRange', JSON.stringify(typedParams.dateRange));
    }
    
    if (typedParams?.filters) {
      queryParams.append('filters', JSON.stringify(typedParams.filters));
    }

    const endpoint = `/schedules${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    return this.apiCall<ApiResponse<WorkerSchedule[]>>(endpoint);
  }

  async getSchedule(id: string): Promise<ApiResponse<WorkerSchedule>> {
    return this.apiCall<ApiResponse<WorkerSchedule>>(`/schedules/${id}`);
  }

  async createSchedule(data: unknown): Promise<ApiResponse<WorkerSchedule>> {
    return this.apiCall<ApiResponse<WorkerSchedule>>('/schedules', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateSchedule(id: string, data: unknown): Promise<ApiResponse<WorkerSchedule>> {
    return this.apiCall<ApiResponse<WorkerSchedule>>(`/schedules/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteSchedule(id: string): Promise<ApiResponse<{ deleted: boolean }>> {
    return this.apiCall<ApiResponse<{ deleted: boolean }>>(`/schedules/${id}`, {
      method: 'DELETE',
    });
  }

  // Advanced Schedule Operations
  async optimizeSchedule(params: unknown): Promise<ApiResponse<OptimizationResult>> {
    return this.apiCall<ApiResponse<OptimizationResult>>('/schedules/optimize', {
      method: 'POST',
      body: JSON.stringify(params),
    });
  }

  async detectConflicts(scheduleIds: string[]): Promise<ApiResponse<ScheduleConflict[]>> {
    return this.apiCall<ApiResponse<ScheduleConflict[]>>('/schedules/conflicts', {
      method: 'POST',
      body: JSON.stringify({ schedules: scheduleIds }),
    });
  }

  async swapShifts(params: unknown): Promise<ApiResponse<ShiftSwapResult>> {
    return this.apiCall<ApiResponse<ShiftSwapResult>>('/schedules/swap', {
      method: 'POST',
      body: JSON.stringify(params),
    });
  }

  async requestTimeOff(params: unknown): Promise<ApiResponse<TimeOffResult>> {
    return this.apiCall<ApiResponse<TimeOffResult>>('/schedules/time-off', {
      method: 'POST',
      body: JSON.stringify(params),
    });
  }

  async analyzeCapacity(params: unknown): Promise<ApiResponse<CapacityAnalysis>> {
    return this.apiCall<ApiResponse<CapacityAnalysis>>('/schedules/capacity', {
      method: 'POST',
      body: JSON.stringify(params),
    });
  }

  // Utility Methods
  async checkWorkerAvailability(
    workerId: string, 
    date: Date, 
    shiftId: string
  ): Promise<{ available: boolean; conflicts?: unknown[] }> {
    try {
      const schedules = await this.getSchedules({
        filters: { workerIds: [workerId] },
        dateRange: { start: date, end: date }
      });

      const conflicts = schedules.data?.filter(schedule => 
        schedule.shiftId === shiftId
      ) || [];

      return {
        available: conflicts.length === 0,
        conflicts: conflicts.length > 0 ? conflicts : undefined
      };
    } catch (error) {
      throw workerErrorHandler.createError(
        WorkerErrorCode.NETWORK_ERROR,
        'Failed to check worker availability',
        { originalError: error }
      );
    }
  }

  async getWorkerPerformance(workerId: string, dateRange: { start: Date; end: Date }): Promise<WorkerPerformance | null> {
    try {
      const analytics = await this.getWorkerAnalytics({
        dateRange,
        filters: { workerTypes: [] },
        metrics: ['performance']
      });

      // Find the worker in top performers or under performers
      const worker = (analytics.data?.performance?.topPerformers || []).find(w => w.id === workerId) ||
                    (analytics.data?.performance?.underPerformers || []).find(w => w.id === workerId);

      if (!worker) {
        return null;
      }

      // Create a WorkerPerformance object with default values since the analytics don't provide all required fields
      const workerPerformance: WorkerPerformance = {
        workerId: worker.id,
        utilizationRate: analytics.data?.performance?.averagePerformanceScore || 0,
        completionRate: 0, // Default value since not provided by analytics
        attendanceRate: 0, // Default value since not provided by analytics
        averageHours: 0, // Default value since not provided by analytics
        totalShifts: 0, // Default value since not provided by analytics
        completedShifts: 0, // Default value since not provided by analytics
        missedShifts: 0, // Default value since not provided by analytics
        lateShifts: 0, // Default value since not provided by analytics
      };

      return workerPerformance;
    } catch (error) {
      throw workerErrorHandler.createError(
        WorkerErrorCode.NETWORK_ERROR,
        'Failed to get worker performance',
        { originalError: error }
      );
    }
  }

  async getExpiringDocuments(): Promise<Worker[]> {
    try {
      const analytics = await this.getWorkerAnalytics({
        dateRange: {
          start: new Date(),
          end: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days from now
        },
        filters: {},
        metrics: ['compliance']
      });

      const expiringWorkers = [
        ...(analytics.data?.compliance?.expiringLicenses || []),
        ...(analytics.data?.compliance?.expiringPoliceClearances || [])
      ];

      // Remove duplicates
      return Array.from(new Map(expiringWorkers.map(w => [w.id, w])).values());
    } catch (error) {
      throw workerErrorHandler.createError(
        WorkerErrorCode.NETWORK_ERROR,
        'Failed to get expiring documents',
        { originalError: error }
      );
    }
  }

  async getShifts(): Promise<ApiResponse<Shift[]>> {
    try {
      const response = await this.apiCall<ApiResponse<Shift[]>>('/shifts', {
        method: 'GET',
      });
      return response;
    } catch (error) {
      throw workerErrorHandler.createError(
        WorkerErrorCode.NETWORK_ERROR,
        'Failed to get shifts',
        { originalError: error }
      );
    }
  }

  async createShift(shiftData: Omit<Shift, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Shift>> {
    try {
      const response = await this.apiCall<ApiResponse<Shift>>('/shifts', {
        method: 'POST',
        body: JSON.stringify(shiftData),
      });
      return response;
    } catch (error) {
      throw workerErrorHandler.createError(
        WorkerErrorCode.NETWORK_ERROR,
        'Failed to create shift',
        { originalError: error }
      );
    }
  }

  async updateShift(id: string, shiftData: Partial<Shift>): Promise<ApiResponse<Shift>> {
    try {
      const response = await this.apiCall<ApiResponse<Shift>>(`/shifts/${id}`, {
        method: 'PUT',
        body: JSON.stringify(shiftData),
      });
      return response;
    } catch (error) {
      throw workerErrorHandler.createError(
        WorkerErrorCode.NETWORK_ERROR,
        'Failed to update shift',
        { originalError: error }
      );
    }
  }

  async deleteShift(id: string): Promise<ApiResponse<{ deleted: boolean }>> {
    try {
      const response = await this.apiCall<ApiResponse<{ deleted: boolean }>>(`/shifts/${id}`, {
        method: 'DELETE',
      });
      return response;
    } catch (error) {
      throw workerErrorHandler.createError(
        WorkerErrorCode.NETWORK_ERROR,
        'Failed to delete shift',
        { originalError: error }
      );
    }
  }

  // Cache Management
  private cache = new Map<string, { data: unknown; timestamp: number; ttl: number }>();

  private getCached<T>(key: string): T | null {
    const cached = this.cache.get(key);
    if (!cached) return null;

    const now = Date.now();
    if (now - cached.timestamp > cached.ttl) {
      this.cache.delete(key);
      return null;
    }

    return cached.data as T;
  }

  private setCached(key: string, data: unknown, ttl: number = 5 * 60 * 1000): void {
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      ttl
    });
  }

  // Cached version of getWorkers
  async getWorkersCached(params?: WorkerSearchRequest, ttl: number = 5 * 60 * 1000): Promise<WorkersResponse> {
    const cacheKey = `workers:${JSON.stringify(params)}`;
    const cached = this.getCached<WorkersResponse>(cacheKey);
    
    if (cached) {
      return cached;
    }

    const result = await this.getWorkers(params);
    this.setCached(cacheKey, result, ttl);
    return result;
  }

  // Clear cache
  clearCache(): void {
    this.cache.clear();
  }

  // Get cache statistics
  getCacheStats(): { size: number; keys: string[] } {
    return {
      size: this.cache.size,
      keys: Array.from(this.cache.keys())
    };
  }
}

// Export singleton instance
export const workerService = new WorkerService(); 