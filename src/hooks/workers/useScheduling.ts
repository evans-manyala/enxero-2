import { useState, useCallback, useMemo } from 'react';
import { WorkerSchedule } from '@/types/business';
import { useWorkerStore } from '@/hooks/stores/useWorkerStore';
import { detectScheduleConflicts, optimizeSchedule, generateCapacityAnalysis, validateScheduleAssignment, generateScheduleAnalytics, exportScheduleData } from '@/utils/business/schedulingUtils';
import { SCHEDULING_CONSTANTS } from '@/constants/scheduling';

interface ScheduleConstraints {
  maxHoursPerWeek: number;
  minBreakDuration: number;
  targetUtilization: number;
  allowOvertime: boolean;
  maxOvertimeHours: number;
  maxConsecutiveDays: number;
  minRestPeriod: number;
}

interface DateRange {
  start: Date;
  end: Date;
}

interface OptimizationResult {
  schedules: WorkerSchedule[];
  metrics: {
    totalCost: number;
    utilizationRate: number;
    conflictCount: number;
    fairnessScore: number;
  };
}

interface ScheduleAnalytics {
  totalSchedules: number;
  completionRate: number;
  attendanceRate: number;
  utilizationRate: number;
  conflictCount: number;
}

// Import the ScheduleConflict type from schedulingUtils
type ScheduleConflict = {
  workerId: string;
  workerName: string;
  conflictingSchedules: {
    id: string;
    date: Date;
    startTime: string;
    endTime: string;
    shiftName: string;
  }[];
  severity: 'low' | 'medium' | 'high' | 'critical';
  type: 'time_overlap' | 'capacity_exceeded' | 'skill_mismatch' | 'rest_period_violation';
};

// Core scheduling management hook
export const useScheduleManagement = () => {
  const {
    workers,
    schedules,
    shifts,
    createSchedule,
    updateSchedule,
    deleteSchedule,
    assignWorkerToShift,
    removeWorkerFromShift,
    checkConflicts,
    resolveConflicts,
  } = useWorkerStore();

  const [isOptimizing] = useState(false);
  const [optimizationProgress] = useState(0);

  // Create a new schedule
  const createNewSchedule = useCallback(async (scheduleData: Omit<WorkerSchedule, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      // Validate the schedule assignment
      const validation = validateScheduleAssignment(
        scheduleData.workerId,
        scheduleData.shiftId,
        scheduleData.date,
        schedules
      );

      if (!validation.isValid) {
        throw new Error(`Schedule validation failed: ${validation.errors.join(', ')}`);
      }

      await createSchedule(scheduleData);
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to create schedule' 
      };
    }
  }, [createSchedule, schedules]);

  // Update an existing schedule
  const updateExistingSchedule = useCallback(async (id: string, updates: Partial<WorkerSchedule>) => {
    try {
      await updateSchedule(id, updates);
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to update schedule' 
      };
    }
  }, [updateSchedule]);

  // Delete a schedule
  const deleteExistingSchedule = useCallback(async (id: string) => {
    try {
      await deleteSchedule(id);
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to delete schedule' 
      };
    }
  }, [deleteSchedule]);

  // Assign worker to shift with conflict detection
  const assignWorkerToShiftWithValidation = useCallback(async (
    workerId: string, 
    shiftId: string, 
    date: Date
  ) => {
    try {
      // Check for conflicts first
      const conflicts = await checkConflicts(workerId, date, shiftId);
      
      if (conflicts.length > 0) {
        return { 
          success: false, 
          error: 'Schedule conflict detected',
          conflicts 
        };
      }

      await assignWorkerToShift(workerId, shiftId, date);
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to assign worker to shift' 
      };
    }
  }, [assignWorkerToShift, checkConflicts]);

  // Get schedules for a specific date range
  const getSchedulesForDateRange = useCallback((dateRange: DateRange) => {
    return schedules.filter(schedule => 
      schedule.date >= dateRange.start && schedule.date <= dateRange.end
    );
  }, [schedules]);

  // Get schedules for a specific worker
  const getSchedulesForWorker = useCallback((workerId: string) => {
    return schedules.filter(schedule => schedule.workerId === workerId);
  }, [schedules]);

  // Get schedules for a specific shift
  const getSchedulesForShift = useCallback((shiftId: string) => {
    return schedules.filter(schedule => schedule.shiftId === shiftId);
  }, [schedules]);

  // Get available workers for a specific date and shift
  const getAvailableWorkers = useCallback((date: Date, shiftId: string) => {
    const assignedWorkerIds = schedules
      .filter(s => s.date.toDateString() === date.toDateString() && s.shiftId === shiftId)
      .map(s => s.workerId);

    return workers.filter(worker => 
      worker.status === 'active' && !assignedWorkerIds.includes(worker.id)
    );
  }, [workers, schedules]);

  return {
    // State
    schedules,
    shifts,
    workers,
    
    // Loading states
    isOptimizing,
    optimizationProgress,
    
    // Actions
    createNewSchedule,
    updateExistingSchedule,
    deleteExistingSchedule,
    assignWorkerToShiftWithValidation,
    removeWorkerFromShift,
    
    // Queries
    getSchedulesForDateRange,
    getSchedulesForWorker,
    getSchedulesForShift,
    getAvailableWorkers,
    
    // Conflict management
    checkConflicts,
    resolveConflicts,
  };
};

// Schedule optimization and planning hook
export const useScheduleOptimization = () => {
  const { workers, shifts } = useWorkerStore();
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizationResult, setOptimizationResult] = useState<OptimizationResult | null>(null);

  // Optimize schedule with constraints
  const optimizeScheduleWithConstraints = useCallback(async (
    constraints: ScheduleConstraints
  ) => {
    setIsOptimizing(true);
    setOptimizationResult(null);

    try {
      // Simulate optimization progress
      for (let i = 0; i <= 100; i += 10) {
        await new Promise(resolve => setTimeout(resolve, 100));
        // In a real implementation, you would update progress based on actual optimization steps
      }

      const result = optimizeSchedule(workers, shifts, constraints);
      setOptimizationResult(result);
      
      return { success: true, result };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Optimization failed' 
      };
    } finally {
      setIsOptimizing(false);
    }
  }, [workers, shifts]);

  // Generate capacity analysis
  const generateCapacityAnalysisForRange = useCallback((dateRange: DateRange) => {
    return generateCapacityAnalysis(workers, shifts, dateRange);
  }, [workers, shifts]);

  // Get optimization metrics
  const getOptimizationMetrics = useMemo(() => {
    if (!optimizationResult) return null;

    return {
      totalCost: optimizationResult.metrics.totalCost,
      utilizationRate: optimizationResult.metrics.utilizationRate * 100,
      conflictCount: optimizationResult.metrics.conflictCount,
      fairnessScore: optimizationResult.metrics.fairnessScore * 100,
    };
  }, [optimizationResult]);

  // Get default constraints
  const getDefaultConstraints = useCallback((): ScheduleConstraints => {
    return {
      maxHoursPerWeek: SCHEDULING_CONSTANTS.MAX_HOURS_PER_WEEK,
      minBreakDuration: SCHEDULING_CONSTANTS.MIN_BREAK_DURATION,
      targetUtilization: SCHEDULING_CONSTANTS.TARGET_UTILIZATION_RATE,
      allowOvertime: true,
      maxOvertimeHours: SCHEDULING_CONSTANTS.MAX_OVERTIME_HOURS,
      maxConsecutiveDays: SCHEDULING_CONSTANTS.MAX_CONSECUTIVE_DAYS,
      minRestPeriod: SCHEDULING_CONSTANTS.MIN_REST_PERIOD,
    };
  }, []);

  return {
    // State
    isOptimizing,
    optimizationResult,
    
    // Actions
    optimizeScheduleWithConstraints,
    generateCapacityAnalysisForRange,
    
    // Computed values
    optimizationMetrics: getOptimizationMetrics,
    defaultConstraints: getDefaultConstraints(),
  };
};

// Schedule analytics and reporting hook
export const useScheduleAnalytics = () => {
  const { schedules, workers } = useWorkerStore();
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [analyticsData, setAnalyticsData] = useState<ScheduleAnalytics | null>(null);

  // Generate analytics for date range
  const generateAnalyticsForRange = useCallback(async (dateRange: DateRange) => {
    setIsGeneratingReport(true);
    
    try {
      const analytics = generateScheduleAnalytics(schedules, workers, dateRange);
      setAnalyticsData(analytics);
      
      return { success: true, analytics };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to generate analytics' 
      };
    } finally {
      setIsGeneratingReport(false);
    }
  }, [schedules, workers]);

  // Export schedule data
  const exportScheduleDataForRange = useCallback(async (
    dateRange: DateRange, 
    format: 'csv' | 'json' | 'excel'
  ) => {
    try {
      const schedulesInRange = schedules.filter(schedule => 
        schedule.date >= dateRange.start && schedule.date <= dateRange.end
      );
      
      const exportedData = exportScheduleData(schedulesInRange, format);
      
      return { success: true, data: exportedData };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to export data' 
      };
    }
  }, [schedules]);

  // Get analytics summary
  const getAnalyticsSummary = useMemo(() => {
    if (!analyticsData) return null;

    return {
      totalSchedules: analyticsData.totalSchedules,
      completionRate: analyticsData.completionRate,
      attendanceRate: analyticsData.attendanceRate,
      utilizationRate: analyticsData.utilizationRate * 100,
      conflictCount: analyticsData.conflictCount,
    };
  }, [analyticsData]);

  // Get schedule trends
  const getScheduleTrends = useMemo(() => {
    if (!analyticsData) return null;

    // Calculate trends based on analytics data
    return {
      completionTrend: 'stable', // This would be calculated based on historical data
      attendanceTrend: 'improving',
      utilizationTrend: 'stable',
      conflictTrend: 'decreasing',
    };
  }, [analyticsData]);

  return {
    // State
    isGeneratingReport,
    analyticsData,
    
    // Actions
    generateAnalyticsForRange,
    exportScheduleDataForRange,
    
    // Computed values
    analyticsSummary: getAnalyticsSummary,
    scheduleTrends: getScheduleTrends,
  };
};

// Schedule conflict management hook
export const useScheduleConflicts = () => {
  const { schedules } = useWorkerStore();
  const [conflicts, setConflicts] = useState<ScheduleConflict[]>([]);
  const [isDetectingConflicts, setIsDetectingConflicts] = useState(false);

  // Detect all conflicts
  const detectAllConflicts = useCallback(async () => {
    setIsDetectingConflicts(true);
    
    try {
      const detectedConflicts = detectScheduleConflicts(schedules);
      setConflicts(detectedConflicts);
      
      return { success: true, conflicts: detectedConflicts };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to detect conflicts' 
      };
    } finally {
      setIsDetectingConflicts(false);
    }
  }, [schedules]);

  // Get conflicts by severity
  const getConflictsBySeverity = useMemo(() => {
    const conflictsBySeverity = {
      critical: conflicts.filter(c => c.severity === 'critical'),
      high: conflicts.filter(c => c.severity === 'high'),
      medium: conflicts.filter(c => c.severity === 'medium'),
      low: conflicts.filter(c => c.severity === 'low'),
    };

    return conflictsBySeverity;
  }, [conflicts]);

  // Get conflicts by type
  const getConflictsByType = useMemo(() => {
    const conflictsByType = {
      time_overlap: conflicts.filter(c => c.type === 'time_overlap'),
      capacity_exceeded: conflicts.filter(c => c.type === 'capacity_exceeded'),
      skill_mismatch: conflicts.filter(c => c.type === 'skill_mismatch'),
      rest_period_violation: conflicts.filter(c => c.type === 'rest_period_violation'),
    };

    return conflictsByType;
  }, [conflicts]);

  // Get conflict statistics
  const getConflictStatistics = useMemo(() => {
    return {
      totalConflicts: conflicts.length,
      criticalConflicts: conflicts.filter(c => c.severity === 'critical').length,
      highConflicts: conflicts.filter(c => c.severity === 'high').length,
      mediumConflicts: conflicts.filter(c => c.severity === 'medium').length,
      lowConflicts: conflicts.filter(c => c.severity === 'low').length,
    };
  }, [conflicts]);

  return {
    // State
    conflicts,
    isDetectingConflicts,
    
    // Actions
    detectAllConflicts,
    
    // Computed values
    conflictsBySeverity: getConflictsBySeverity,
    conflictsByType: getConflictsByType,
    conflictStatistics: getConflictStatistics,
  };
}; 