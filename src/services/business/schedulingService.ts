import { Worker, WorkerSchedule, Shift } from '@/types/business';
import { 
  detectScheduleConflicts, 
  optimizeSchedule, 
  generateCapacityAnalysis,
  validateScheduleAssignment,
  generateScheduleAnalytics,
  generateRecurringSchedule,
  exportScheduleData
} from '@/utils/business/schedulingUtils';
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

// Use the correct ScheduleConflict type from schedulingUtils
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

interface ComprehensiveReport {
  summary: {
    totalSchedules: number;
    totalConflicts: number;
    currentCapacity: number;
    utilizationRate: number;
  };
  details: {
    analytics: unknown;
    conflicts: ScheduleConflict[];
    capacityAnalysis: CapacityAnalysis;
  };
  recommendations: string[];
  dateRange: DateRange;
  generatedAt: Date;
}

interface ScheduleReport {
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

interface ServiceStatistics {
  totalWorkers: number;
  activeWorkers: number;
  totalSchedules: number;
  totalShifts: number;
  averageUtilization: number;
  conflictRate: number;
  completionRate: number;
}

// Type for schedule template
interface ScheduleTemplate {
  workerId: string;
  shiftId: string;
  startTime?: string;
  endTime?: string;
}

// Type for schedule parameters
interface ScheduleParameters {
  startDate: Date;
  endDate: Date;
}

export class SchedulingService {
  private workers: Worker[] = [];
  private schedules: WorkerSchedule[] = [];
  private shifts: Shift[] = [];

  constructor(workers: Worker[], schedules: WorkerSchedule[], shifts: Shift[]) {
    this.workers = workers;
    this.schedules = schedules;
    this.shifts = shifts;
  }

  // Advanced scheduling algorithms
  async optimizeSchedule(
    workers: Worker[], 
    shifts: Shift[], 
    constraints: ScheduleConstraints
  ): Promise<OptimizationResult> {
    try {
      // Update internal state
      this.workers = workers;
      this.shifts = shifts;

      // Perform optimization
      const result = optimizeSchedule(workers, shifts, constraints);
      
      return result;
    } catch (error) {
      throw new Error(`Schedule optimization failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  // Conflict detection and resolution
  async detectConflicts(schedules: WorkerSchedule[]): Promise<ScheduleConflict[]> {
    try {
      this.schedules = schedules;
      const conflicts = detectScheduleConflicts(schedules);
      return conflicts;
    } catch (error) {
      throw new Error(`Conflict detection failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  // Capacity planning
  async calculateCapacity(
    workers: Worker[], 
    shifts: Shift[], 
    dateRange: DateRange
  ): Promise<CapacityAnalysis> {
    try {
      this.workers = workers;
      this.shifts = shifts;
      
      const analysis = generateCapacityAnalysis(workers, shifts, dateRange);
      return analysis;
    } catch (error) {
      throw new Error(`Capacity calculation failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  // Schedule generation from templates
  async generateSchedule(
    template: ScheduleTemplate, 
    parameters: ScheduleParameters
  ): Promise<WorkerSchedule[]> {
    try {
      const { startDate, endDate } = parameters;
      const schedules = generateRecurringSchedule(template, startDate, endDate);
      return schedules;
    } catch (error) {
      throw new Error(`Schedule generation failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  // Analytics and reporting
  async generateScheduleReport(
    filters: unknown
  ): Promise<ScheduleReport> {
    try {
      const { dateRange } = filters as { dateRange: DateRange };
      const analytics = generateScheduleAnalytics(this.schedules, this.workers, dateRange) as {
        totalSchedules: number;
        completedSchedules: number;
        absentSchedules: number;
        lateSchedules: number;
        completionRate: number;
        attendanceRate: number;
        utilizationRate: number;
        conflictCount: number;
        dateRange: DateRange;
      };
      
      return {
        totalSchedules: analytics.totalSchedules,
        completedSchedules: analytics.completedSchedules,
        absentSchedules: analytics.absentSchedules,
        lateSchedules: analytics.lateSchedules,
        completionRate: analytics.completionRate,
        attendanceRate: analytics.attendanceRate,
        utilizationRate: analytics.utilizationRate,
        conflictCount: analytics.conflictCount,
        dateRange: analytics.dateRange,
      };
    } catch (error) {
      throw new Error(`Report generation failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  // Real-time schedule updates
  async updateScheduleRealTime(
    scheduleId: string, 
    updates: Partial<WorkerSchedule>
  ): Promise<WorkerSchedule> {
    try {
      // Find and update the schedule
      const scheduleIndex = this.schedules.findIndex(s => s.id === scheduleId);
      if (scheduleIndex === -1) {
        throw new Error('Schedule not found');
      }

      const updatedSchedule = {
        ...this.schedules[scheduleIndex],
        ...updates,
        updatedAt: new Date(),
      };

      this.schedules[scheduleIndex] = updatedSchedule;

      // Check for conflicts after update
      const conflicts = await this.detectConflicts(this.schedules);
      if (conflicts.length > 0) {
        console.warn('Conflicts detected after schedule update:', conflicts);
      }

      return updatedSchedule;
    } catch (error) {
      throw new Error(`Real-time update failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  // Integration with external calendar systems
  async syncWithExternalCalendar(
    externalCalendarData: unknown
  ): Promise<WorkerSchedule[]> {
    try {
      // Convert external calendar data to internal schedule format
      const convertedSchedules: WorkerSchedule[] = (externalCalendarData as Array<{
        id: string;
        workerId?: string;
        shiftId?: string;
        start: string | Date;
        end: string | Date;
      }>).map((event) => ({
        id: `external_${event.id}`,
        workerId: event.workerId || 'unknown',
        shiftId: event.shiftId || 'unknown',
        date: new Date(event.start),
        startTime: new Date(event.start).toTimeString().split(' ')[0],
        endTime: new Date(event.end).toTimeString().split(' ')[0],
        status: 'scheduled' as const,
        createdAt: new Date(),
        updatedAt: new Date(),
      }));

      // Merge with existing schedules
      this.schedules = [...this.schedules, ...convertedSchedules];

      return convertedSchedules;
    } catch (error) {
      throw new Error(`Calendar sync failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  // Schedule approval workflows
  async approveSchedule(
    scheduleId: string, 
    _approverId: string, 
    _comments?: string
  ): Promise<WorkerSchedule> {
    try {
      const schedule = this.schedules.find(s => s.id === scheduleId);
      if (!schedule) {
        throw new Error('Schedule not found');
      }

      // Update schedule with approval information
      const approvedSchedule: WorkerSchedule = {
        ...schedule,
        status: 'scheduled' as const,
        updatedAt: new Date(),
      };

      // Update in schedules array
      const scheduleIndex = this.schedules.findIndex(s => s.id === scheduleId);
      this.schedules[scheduleIndex] = approvedSchedule;

      return approvedSchedule;
    } catch (error) {
      throw new Error(`Schedule approval failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  // Shift swap management
  async processShiftSwap(
    requestId: string,
    worker1Id: string,
    worker2Id: string,
    schedule1Id: string,
    schedule2Id: string
  ): Promise<{ success: boolean; message: string }> {
    try {
      // Find the schedules to swap
      const schedule1 = this.schedules.find(s => s.id === schedule1Id);
      const schedule2 = this.schedules.find(s => s.id === schedule2Id);

      if (!schedule1 || !schedule2) {
        throw new Error('One or both schedules not found');
      }

      // Validate the swap
      const validation1 = validateScheduleAssignment(worker2Id, schedule1.shiftId, schedule1.date, this.schedules);
      const validation2 = validateScheduleAssignment(worker1Id, schedule2.shiftId, schedule2.date, this.schedules);

      if (!validation1.isValid || !validation2.isValid) {
        const errors = [...validation1.errors, ...validation2.errors];
        throw new Error(`Shift swap validation failed: ${errors.join(', ')}`);
      }

      // Perform the swap
      const updatedSchedule1: WorkerSchedule = {
        ...schedule1,
        workerId: worker2Id,
        updatedAt: new Date(),
      };

      const updatedSchedule2: WorkerSchedule = {
        ...schedule2,
        workerId: worker1Id,
        updatedAt: new Date(),
      };

      // Update schedules array
      const schedule1Index = this.schedules.findIndex(s => s.id === schedule1Id);
      const schedule2Index = this.schedules.findIndex(s => s.id === schedule2Id);

      this.schedules[schedule1Index] = updatedSchedule1;
      this.schedules[schedule2Index] = updatedSchedule2;

      return {
        success: true,
        message: 'Shift swap completed successfully',
      };
    } catch (error) {
      return {
        success: false,
        message: error instanceof Error ? error.message : 'Shift swap failed',
      };
    }
  }

  // Time-off request management
  async processTimeOffRequest(
    requestId: string,
    workerId: string,
    startDate: Date,
    endDate: Date,
    _reason: string
  ): Promise<{ success: boolean; message: string }> {
    try {
      // Find schedules that conflict with time-off request
      const conflictingSchedules = this.schedules.filter(schedule => 
        schedule.workerId === workerId &&
        schedule.date >= startDate &&
        schedule.date <= endDate
      );

      if (conflictingSchedules.length > 0) {
        // Update conflicting schedules to show time-off
        conflictingSchedules.forEach(schedule => {
          const scheduleIndex = this.schedules.findIndex(s => s.id === schedule.id);
          this.schedules[scheduleIndex] = {
            ...schedule,
            status: 'absent' as const,
            updatedAt: new Date(),
          };
        });
      }

      return {
        success: true,
        message: `Time-off request processed. ${conflictingSchedules.length} schedules updated.`,
      };
    } catch (error) {
      return {
        success: false,
        message: error instanceof Error ? error.message : 'Time-off request processing failed',
      };
    }
  }

  // Schedule analytics and reporting
  async generateComprehensiveReport(
    dateRange: DateRange,
    _filters?: unknown
  ): Promise<ComprehensiveReport> {
    try {
      const analytics = generateScheduleAnalytics(this.schedules, this.workers, dateRange) as {
        totalSchedules: number;
        completedSchedules: number;
        absentSchedules: number;
        lateSchedules: number;
        completionRate: number;
        attendanceRate: number;
        utilizationRate: number;
        conflictCount: number;
        dateRange: DateRange;
      };
      const conflicts = await this.detectConflicts(this.schedules);
      const capacityAnalysis = await this.calculateCapacity(this.workers, this.shifts, dateRange);

      return {
        summary: {
          totalSchedules: analytics.totalSchedules,
          totalConflicts: conflicts.length,
          currentCapacity: capacityAnalysis.currentCapacity,
          utilizationRate: analytics.utilizationRate,
        },
        details: {
          analytics,
          conflicts,
          capacityAnalysis,
        },
        recommendations: capacityAnalysis.recommendations,
        dateRange,
        generatedAt: new Date(),
      };
    } catch (error) {
      throw new Error(`Comprehensive report generation failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  // Export data in multiple formats
  async exportScheduleData(
    dateRange: DateRange,
    format: 'csv' | 'json' | 'excel'
  ): Promise<string> {
    try {
      const schedulesInRange = this.schedules.filter(schedule => 
        schedule.date >= dateRange.start && schedule.date <= dateRange.end
      );

      const exportedData = exportScheduleData(schedulesInRange, format);
      return exportedData;
    } catch (error) {
      throw new Error(`Data export failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  // Get service statistics
  getServiceStatistics(): ServiceStatistics {
    return {
      totalWorkers: this.workers.length,
      activeWorkers: this.workers.filter(w => w.status === 'active').length,
      totalSchedules: this.schedules.length,
      totalShifts: this.shifts.length,
      averageUtilization: Math.max(0, Math.min(1, this.calculateAverageUtilization())),
      conflictRate: Math.max(0, Math.min(1, this.schedules.length > 0 ? this.schedules.length / 100 : 0)),
      completionRate: Math.max(0, Math.min(1, this.schedules.length > 0 ? this.schedules.filter(s => s.status === 'completed').length / this.schedules.length : 0)),
    };
  }

  // Calculate average utilization
  private calculateAverageUtilization(): number {
    const activeWorkers = this.workers.filter(w => w.status === 'active');
    if (activeWorkers.length === 0) return 0;

    const totalPossibleHours = activeWorkers.length * SCHEDULING_CONSTANTS.MAX_HOURS_PER_WEEK;
    const totalScheduledHours = this.schedules.reduce((total, schedule) => {
      const start = new Date(`2000-01-01T${schedule.startTime}`);
      const end = new Date(`2000-01-01T${schedule.endTime}`);
      return total + Math.max(0, (end.getTime() - start.getTime()) / (1000 * 60 * 60));
    }, 0);

    return Math.max(0, Math.min(1, totalScheduledHours / totalPossibleHours));
  }
} 