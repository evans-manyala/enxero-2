import { Worker, WorkerSchedule, Shift } from '@/types/business';
import { SCHEDULING_CONSTANTS } from '@/constants/scheduling';

// Types for scheduling operations
interface ScheduleConflict {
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
}

interface ScheduleConstraints {
  maxHoursPerWeek: number;
  minBreakDuration: number; // minutes
  targetUtilization: number;
  allowOvertime: boolean;
  maxOvertimeHours: number;
  maxConsecutiveDays: number;
  minRestPeriod: number; // hours
}

interface OptimizedSchedule {
  schedules: WorkerSchedule[];
  metrics: {
    totalCost: number;
    utilizationRate: number;
    conflictCount: number;
    fairnessScore: number;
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

interface DateRange {
  start: Date;
  end: Date;
}

interface ScheduleAnalytics {
  totalSchedules: number;
  completedSchedules: number;
  absentSchedules: number;
  lateSchedules: number;
  completionRate: number;
  attendanceRate: number;
  utilizationRate: number;
  conflictCount: number;
  dateRange: DateRange;
}

// Conflict detection and resolution
export const detectScheduleConflicts = (schedules: WorkerSchedule[]): ScheduleConflict[] => {
  const conflicts: ScheduleConflict[] = [];
  const scheduleMap = new Map<string, WorkerSchedule[]>();

  // Group schedules by worker
  schedules.forEach(schedule => {
    if (!scheduleMap.has(schedule.workerId)) {
      scheduleMap.set(schedule.workerId, []);
    }
    scheduleMap.get(schedule.workerId)!.push(schedule);
  });

  // Check for conflicts for each worker
  scheduleMap.forEach((workerSchedules, workerId) => {
    const workerConflicts = checkWorkerScheduleConflicts(workerSchedules);
    if (workerConflicts.length > 0) {
              conflicts.push({
          workerId,
          workerName: 'Unknown Worker', // Worker name would be looked up from workers array
          conflictingSchedules: workerConflicts,
          severity: calculateConflictSeverity(workerConflicts),
          type: determineConflictType(workerConflicts),
        });
    }
  });

  return conflicts;
};

// Check conflicts for a single worker
const checkWorkerScheduleConflicts = (schedules: WorkerSchedule[]) => {
  const conflicts: {
    id: string;
    date: Date;
    startTime: string;
    endTime: string;
    shiftName: string;
  }[] = [];
  
  for (let i = 0; i < schedules.length; i++) {
    for (let j = i + 1; j < schedules.length; j++) {
      const schedule1 = schedules[i];
      const schedule2 = schedules[j];
      
      if (isTimeOverlap(schedule1, schedule2)) {
        conflicts.push({
          id: schedule1.id,
          date: schedule1.date,
          startTime: schedule1.startTime,
          endTime: schedule1.endTime,
          shiftName: schedule1.shiftId,
        });
      }
    }
  }
  
  return conflicts;
};

// Check if two schedules overlap in time
const isTimeOverlap = (schedule1: WorkerSchedule, schedule2: WorkerSchedule): boolean => {
  if (schedule1.date.toDateString() !== schedule2.date.toDateString()) {
    return false;
  }
  
  const start1 = new Date(`2000-01-01T${schedule1.startTime}`);
  const end1 = new Date(`2000-01-01T${schedule1.endTime}`);
  const start2 = new Date(`2000-01-01T${schedule2.startTime}`);
  const end2 = new Date(`2000-01-01T${schedule2.endTime}`);
  
  return start1 < end2 && start2 < end1;
};

// Calculate conflict severity
const calculateConflictSeverity = (conflicts: unknown[]): 'low' | 'medium' | 'high' | 'critical' => {
  if (conflicts.length === 0) return 'low';
  if (conflicts.length <= 2) return 'medium';
  if (conflicts.length <= 5) return 'high';
  return 'critical';
};

// Determine conflict type
const determineConflictType = (_conflicts: unknown[]): 'time_overlap' | 'capacity_exceeded' | 'skill_mismatch' | 'rest_period_violation' => {
  return 'time_overlap'; // Simplified for this implementation
};

export const optimizeSchedule = (
  workers: Worker[], 
  shifts: Shift[], 
  _constraints: ScheduleConstraints
): OptimizedSchedule => {
  // Validate inputs
  if (!workers || workers.length === 0) {
    throw new Error('Workers array is required and cannot be empty');
  }
  
  if (!shifts || shifts.length === 0) {
    throw new Error('Shifts array is required and cannot be empty');
  }
  
  if (_constraints.maxHoursPerWeek <= 0) {
    throw new Error('maxHoursPerWeek must be positive');
  }

  // Simple optimization algorithm - in production, you'd use more sophisticated algorithms
  const optimizedSchedules: WorkerSchedule[] = [];
  let totalCost = 0;
  let totalUtilization = 0;
  let activeWorkerCount = 0;

  // Basic optimization logic
  workers.forEach(worker => {
    if (worker.status === 'active') {
      activeWorkerCount++;
      // Assign worker to available shifts based on constraints
      const workerSchedules = assignWorkerToOptimalShifts(worker, shifts, _constraints);
      optimizedSchedules.push(...workerSchedules);
      
      // Calculate metrics
      totalCost += calculateWorkerCost(worker, workerSchedules);
      totalUtilization += calculateWorkerUtilization(worker, workerSchedules);
    }
  });

  // Calculate final metrics
  const conflicts = detectScheduleConflicts(optimizedSchedules);
  const conflictCount = conflicts.length;
  const utilizationRate = activeWorkerCount > 0 ? totalUtilization / activeWorkerCount : 0;
  const fairnessScore = calculateFairnessScore(optimizedSchedules, workers);

  // Ensure positive values
  const finalTotalCost = Math.max(0, totalCost);
  const finalUtilizationRate = Math.max(0, Math.min(1, utilizationRate));
  const finalConflictCount = Math.max(0, conflictCount);
  const finalFairnessScore = Math.max(0, Math.min(10, fairnessScore));

  return {
    schedules: optimizedSchedules,
    metrics: {
      totalCost: finalTotalCost,
      utilizationRate: finalUtilizationRate,
      conflictCount: finalConflictCount,
      fairnessScore: finalFairnessScore,
    },
  };
};

// Assign worker to optimal shifts
const assignWorkerToOptimalShifts = (
  worker: Worker, 
  shifts: Shift[], 
  _constraints: ScheduleConstraints
): WorkerSchedule[] => {
  const schedules: WorkerSchedule[] = [];
  
  // Simple assignment logic - in production, this would be more sophisticated
  shifts.forEach(shift => {
    if (isWorkerEligibleForShift(worker, shift, _constraints)) {
      schedules.push({
        id: `schedule_${worker.id}_${shift.id}`,
        workerId: worker.id,
        shiftId: shift.id,
        date: new Date(), // This would be calculated based on schedule period
        startTime: shift.startTime,
        endTime: shift.endTime,
        status: 'scheduled',
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    }
  });
  
  return schedules;
};

// Check if worker is eligible for shift
const isWorkerEligibleForShift = (
  worker: Worker, 
  shift: Shift, 
  _constraints: ScheduleConstraints
): boolean => {
  // Basic eligibility check
  return worker.status === 'active' && worker.shift === shift.name;
};

// Calculate worker cost
const calculateWorkerCost = (worker: Worker, schedules: WorkerSchedule[]): number => {
  const hoursWorked = schedules.reduce((total, schedule) => {
    const start = new Date(`2000-01-01T${schedule.startTime}`);
    const end = new Date(`2000-01-01T${schedule.endTime}`);
    return total + (end.getTime() - start.getTime()) / (1000 * 60 * 60);
  }, 0);
  
  // Ensure positive cost calculation
  const hourlyRate = worker.salary / 40; // Assuming 40-hour work week
  return Math.max(0, hourlyRate * hoursWorked);
};

// Calculate worker utilization
const calculateWorkerUtilization = (worker: Worker, schedules: WorkerSchedule[]): number => {
  const hoursWorked = schedules.reduce((total, schedule) => {
    const start = new Date(`2000-01-01T${schedule.startTime}`);
    const end = new Date(`2000-01-01T${schedule.endTime}`);
    return total + (end.getTime() - start.getTime()) / (1000 * 60 * 60);
  }, 0);
  
  // Ensure utilization is between 0 and 1
  return Math.max(0, Math.min(1, hoursWorked / SCHEDULING_CONSTANTS.MAX_HOURS_PER_WEEK));
};

// Calculate fairness score
const calculateFairnessScore = (schedules: WorkerSchedule[], workers: Worker[]): number => {
  if (workers.length === 0) return 0;
  
  const workerHours = new Map<string, number>();
  
  // Calculate hours for each worker
  schedules.forEach(schedule => {
    const hours = calculateScheduleHours(schedule);
    const currentHours = workerHours.get(schedule.workerId) || 0;
    workerHours.set(schedule.workerId, currentHours + hours);
  });
  
  // Calculate fairness based on hour distribution
  const hours = Array.from(workerHours.values());
  if (hours.length === 0) return 0;
  
  const avgHours = hours.reduce((sum, h) => sum + h, 0) / hours.length;
  const variance = hours.reduce((sum, h) => sum + Math.pow(h - avgHours, 2), 0) / hours.length;
  
  // Higher score for more even distribution (lower variance)
  return Math.max(0, Math.min(10, 10 - Math.sqrt(variance)));
};

// Calculate hours for a schedule
const calculateScheduleHours = (schedule: WorkerSchedule): number => {
  const start = new Date(`2000-01-01T${schedule.startTime}`);
  const end = new Date(`2000-01-01T${schedule.endTime}`);
  return Math.max(0, (end.getTime() - start.getTime()) / (1000 * 60 * 60));
};

export const calculateUtilizationRate = (
  schedules: WorkerSchedule[], 
  workers: Worker[]
): number => {
  if (workers.length === 0) return 0;
  
  const activeWorkers = workers.filter(w => w.status === 'active');
  if (activeWorkers.length === 0) return 0;
  
  const totalPossibleHours = activeWorkers.length * SCHEDULING_CONSTANTS.MAX_HOURS_PER_WEEK;
  const totalScheduledHours = schedules.reduce((total, schedule) => {
    return total + calculateScheduleHours(schedule);
  }, 0);
  
  // Ensure utilization is between 0 and 1
  return Math.max(0, Math.min(1, totalScheduledHours / totalPossibleHours));
};

export const generateCapacityAnalysis = (
  workers: Worker[], 
  shifts: Shift[], 
  dateRange: DateRange
): CapacityAnalysis => {
  // Validate date range
  if (dateRange.start >= dateRange.end) {
    throw new Error('Start date must be before end date');
  }
  
  const activeWorkers = workers.filter(w => w.status === 'active');
  const currentCapacity = activeWorkers.length;
  const projectedCapacity = currentCapacity; // Simplified projection
  
  const capacityGaps = calculateCapacityGaps(workers, shifts, dateRange);
  const recommendations = generateCapacityRecommendations(capacityGaps, currentCapacity);
  
  return {
    currentCapacity: Math.max(0, currentCapacity),
    projectedCapacity: Math.max(0, projectedCapacity),
    capacityGaps,
    recommendations,
  };
};

const calculateCapacityGaps = (
  workers: Worker[], 
  shifts: Shift[], 
  dateRange: DateRange
): CapacityAnalysis['capacityGaps'] => {
  const gaps: CapacityAnalysis['capacityGaps'] = [];
  
  // Simplified gap calculation
  const totalRequiredWorkers = shifts.reduce((total, shift) => total + shift.workersRequired, 0);
  const availableWorkers = workers.filter(w => w.status === 'active').length;
  
  if (totalRequiredWorkers > availableWorkers) {
    gaps.push({
      date: dateRange.start,
      requiredWorkers: totalRequiredWorkers,
      availableWorkers,
      gap: totalRequiredWorkers - availableWorkers,
    });
  }
  
  return gaps;
};

const generateCapacityRecommendations = (
  gaps: CapacityAnalysis['capacityGaps'], 
  currentCapacity: number
): string[] => {
  const recommendations: string[] = [];
  
  if (currentCapacity === 0) {
    recommendations.push('No active workers available');
  } else if (gaps.length > 0) {
    recommendations.push('Current capacity is below recommended minimum');
  } else {
    recommendations.push('Capacity is adequate for current requirements');
  }
  
  return recommendations;
};

export const generateRecurringSchedule = (
  template: {
    workerId: string;
    shiftId: string;
    startTime?: string;
    endTime?: string;
  }, 
  startDate: Date, 
  endDate: Date
): WorkerSchedule[] => {
  if (!template || !template.workerId || !template.shiftId) {
    throw new Error('Invalid template: missing required fields');
  }
  
  if (startDate >= endDate) {
    throw new Error('Start date must be before end date');
  }
  
  const schedules: WorkerSchedule[] = [];
  const currentDate = new Date(startDate);
  
  while (currentDate <= endDate) {
    const dailySchedules = applyTemplateToDate(template, currentDate);
    schedules.push(...dailySchedules);
    currentDate.setDate(currentDate.getDate() + 1);
  }
  
  return schedules;
};

const applyTemplateToDate = (template: {
  workerId: string;
  shiftId: string;
  startTime?: string;
  endTime?: string;
}, date: Date): WorkerSchedule[] => {
  return [{
    id: `recurring_${template.workerId}_${date.toISOString().split('T')[0]}`,
    workerId: template.workerId,
    shiftId: template.shiftId,
    date: new Date(date),
    startTime: template.startTime || '08:00',
    endTime: template.endTime || '16:00',
    status: 'scheduled',
    createdAt: new Date(),
    updatedAt: new Date(),
  }];
};

export const validateScheduleAssignment = (
  workerId: string, 
  shiftId: string, 
  date: Date, 
  existingSchedules: WorkerSchedule[]
): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  if (!workerId) {
    errors.push('Worker ID is required');
  }
  
  if (!shiftId) {
    errors.push('Shift ID is required');
  }
  
  if (!date) {
    errors.push('Date is required');
  }
  
  if (date < new Date()) {
    errors.push('Date cannot be in the past');
  }
  
  // Check for conflicts
  const conflictingSchedules = existingSchedules.filter(schedule => 
    schedule.workerId === workerId && 
    schedule.date.toDateString() === date.toDateString()
  );
  
  if (conflictingSchedules.length > 0) {
    errors.push('Worker already has a schedule on this date');
  }
  
  // Check rest period violation
  if (checkRestPeriodViolation(workerId, date, existingSchedules)) {
    errors.push('Assignment violates minimum rest period requirement');
  }
  
  // Check consecutive days violation
  if (checkConsecutiveDaysViolation(workerId, date, existingSchedules)) {
    errors.push('Assignment violates maximum consecutive days requirement');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
};

const checkRestPeriodViolation = (
  workerId: string, 
  date: Date, 
  existingSchedules: WorkerSchedule[]
): boolean => {
  // Simplified rest period check
  const previousDay = new Date(date);
  previousDay.setDate(previousDay.getDate() - 1);
  
  const previousSchedules = existingSchedules.filter(schedule => 
    schedule.workerId === workerId && 
    schedule.date.toDateString() === previousDay.toDateString()
  );
  
  return previousSchedules.length > 0;
};

const checkConsecutiveDaysViolation = (
  _workerId: string, 
  _date: Date, 
  _existingSchedules: WorkerSchedule[]
): boolean => {
  // Simplified consecutive days check
  const consecutiveDays = 1; // This would be calculated based on existing schedules
  return consecutiveDays >= SCHEDULING_CONSTANTS.MAX_CONSECUTIVE_DAYS;
};

export const generateScheduleAnalytics = (
  schedules: WorkerSchedule[], 
  workers: Worker[], 
  dateRange: DateRange
): ScheduleAnalytics => {
  const schedulesInRange = schedules.filter(schedule => 
    schedule.date >= dateRange.start && schedule.date <= dateRange.end
  );
  
  const totalSchedules = schedulesInRange.length;
  const completedSchedules = schedulesInRange.filter(s => s.status === 'completed').length;
  const absentSchedules = schedulesInRange.filter(s => s.status === 'absent').length;
  const lateSchedules = schedulesInRange.filter(s => s.status === 'late').length;
  
  const completionRate = totalSchedules > 0 ? completedSchedules / totalSchedules : 0;
  const attendanceRate = totalSchedules > 0 ? (completedSchedules + lateSchedules) / totalSchedules : 0;
  const utilizationRate = calculateUtilizationRate(schedulesInRange, workers);
  const conflictCount = detectScheduleConflicts(schedulesInRange).length;
  
  return {
    totalSchedules: Math.max(0, totalSchedules),
    completedSchedules: Math.max(0, completedSchedules),
    absentSchedules: Math.max(0, absentSchedules),
    lateSchedules: Math.max(0, lateSchedules),
    completionRate: Math.max(0, Math.min(1, completionRate)),
    attendanceRate: Math.max(0, Math.min(1, attendanceRate)),
    utilizationRate: Math.max(0, Math.min(1, utilizationRate)),
    conflictCount: Math.max(0, conflictCount),
    dateRange,
  };
};

export const exportScheduleData = (
  schedules: WorkerSchedule[], 
  format: 'csv' | 'json' | 'excel'
): string => {
  if (format === 'json') {
    return JSON.stringify(schedules, null, 2);
  } else if (format === 'csv') {
    const headers = ['id', 'workerId', 'shiftId', 'date', 'startTime', 'endTime', 'status'];
    const rows = schedules.map(schedule => [
      schedule.id,
      schedule.workerId,
      schedule.shiftId,
      schedule.date.toISOString(),
      schedule.startTime,
      schedule.endTime,
      schedule.status,
    ]);
    
    return [headers.join(','), ...rows.map(row => row.join(','))].join('\n');
  } else {
    // Excel format - return JSON for simplicity
    return JSON.stringify(schedules, null, 2);
  }
}; 