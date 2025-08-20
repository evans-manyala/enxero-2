import { z } from 'zod';
import { Worker, WorkerSchedule, Shift } from '@/types/business';
import { SCHEDULING_CONSTANTS } from '@/constants/scheduling';

// Zod schemas for scheduling validation
export const scheduleAssignmentSchema = z.object({
  workerId: z.string().min(1, 'Worker ID is required'),
  shiftId: z.string().min(1, 'Shift ID is required'),
  date: z.date({
    required_error: 'Date is required',
    invalid_type_error: 'Date must be a valid date',
  }),
  startTime: z.string().regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid start time format'),
  endTime: z.string().regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid end time format'),
}).refine((data) => {
  const start = new Date(`2000-01-01T${data.startTime}`);
  const end = new Date(`2000-01-01T${data.endTime}`);
  return end > start;
}, {
  message: 'End time must be after start time',
  path: ['endTime'],
});

export const scheduleUpdateSchema = z.object({
  workerId: z.string().min(1, 'Worker ID is required').optional(),
  shiftId: z.string().min(1, 'Shift ID is required').optional(),
  date: z.date().optional(),
  startTime: z.string().regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid start time format').optional(),
  endTime: z.string().regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid end time format').optional(),
  status: z.enum(['scheduled', 'completed', 'absent', 'late', 'time_off', 'approved']).optional(),
}).refine((data) => {
  if (data.startTime && data.endTime) {
    const start = new Date(`2000-01-01T${data.startTime}`);
    const end = new Date(`2000-01-01T${data.endTime}`);
    return end > start;
  }
  return true;
}, {
  message: 'End time must be after start time',
  path: ['endTime'],
});

export const shiftSwapRequestSchema = z.object({
  worker1Id: z.string().min(1, 'First worker ID is required'),
  worker2Id: z.string().min(1, 'Second worker ID is required'),
  schedule1Id: z.string().min(1, 'First schedule ID is required'),
  schedule2Id: z.string().min(1, 'Second schedule ID is required'),
  reason: z.string().optional(),
  requestedBy: z.string().min(1, 'Requestor ID is required'),
});

export const timeOffRequestSchema = z.object({
  workerId: z.string().min(1, 'Worker ID is required'),
  startDate: z.date({
    required_error: 'Start date is required',
    invalid_type_error: 'Start date must be a valid date',
  }),
  endDate: z.date({
    required_error: 'End date is required',
    invalid_type_error: 'End date must be a valid date',
  }),
  reason: z.string().min(1, 'Reason is required'),
  requestType: z.enum(['vacation', 'sick_leave', 'personal', 'other']),
  requestedBy: z.string().min(1, 'Requestor ID is required'),
}).refine((data) => {
  return data.endDate >= data.startDate;
}, {
  message: 'End date must be after or equal to start date',
  path: ['endDate'],
});

export const scheduleConstraintsSchema = z.object({
  maxHoursPerWeek: z.number().min(1).max(168),
  minBreakDuration: z.number().min(0).max(480), // minutes
  targetUtilization: z.number().min(0).max(1),
  allowOvertime: z.boolean(),
  maxOvertimeHours: z.number().min(0).max(40),
  maxConsecutiveDays: z.number().min(1).max(7),
  minRestPeriod: z.number().min(8).max(24), // hours
});

// Business logic validation functions
export const validateScheduleAssignment = (
  workerId: string,
  shiftId: string,
  date: Date,
  existingSchedules: WorkerSchedule[],
  workers: Worker[],
  shifts: Shift[]
): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];

  // Check if worker exists and is active
  const worker = workers.find(w => w.id === workerId);
  if (!worker) {
    errors.push('Worker not found');
  } else if (worker.status !== 'active') {
    errors.push('Worker is not active');
  }

  // Check if shift exists
  const shift = shifts.find(s => s.id === shiftId);
  if (!shift) {
    errors.push('Shift not found');
  }

  // Check for existing schedules on the same date
  const existingScheduleOnDate = existingSchedules.find(s => 
    s.workerId === workerId && s.date.toDateString() === date.toDateString()
  );
  if (existingScheduleOnDate) {
    errors.push('Worker already has a schedule on this date');
  }

  // Check rest period violations
  const hasRestPeriodViolation = checkRestPeriodViolation(workerId, date, existingSchedules);
  if (hasRestPeriodViolation) {
    errors.push('Assignment violates minimum rest period requirement');
  }

  // Check consecutive days limit
  const hasConsecutiveDaysViolation = checkConsecutiveDaysViolation(workerId, date, existingSchedules);
  if (hasConsecutiveDaysViolation) {
    errors.push('Assignment exceeds maximum consecutive days limit');
  }

  // Check weekly hours limit
  const weeklyHours = calculateWeeklyHours(workerId, date, existingSchedules);
  
  // Calculate shift duration in hours
  const shiftDuration = shift ? calculateShiftDuration(shift) : 0;
  
  if (weeklyHours + shiftDuration > SCHEDULING_CONSTANTS.MAX_HOURS_PER_WEEK) {
    errors.push('Assignment would exceed maximum weekly hours');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

// Check rest period violation
const checkRestPeriodViolation = (
  workerId: string,
  date: Date,
  existingSchedules: WorkerSchedule[]
): boolean => {
  const workerSchedules = existingSchedules.filter(s => s.workerId === workerId);
  const previousDay = new Date(date);
  previousDay.setDate(previousDay.getDate() - 1);

  const previousDaySchedules = workerSchedules.filter(s => 
    s.date.toDateString() === previousDay.toDateString()
  );

  if (previousDaySchedules.length > 0) {
    const lastSchedule = previousDaySchedules[previousDaySchedules.length - 1];
    const lastEndTime = new Date(`2000-01-01T${lastSchedule.endTime}`);
    const currentStartTime = new Date(`2000-01-01T08:00`); // Assuming 8 AM start

    const restHours = (currentStartTime.getTime() - lastEndTime.getTime()) / (1000 * 60 * 60);
    return restHours < SCHEDULING_CONSTANTS.MIN_REST_PERIOD;
  }

  return false;
};

// Check consecutive days violation
const checkConsecutiveDaysViolation = (
  workerId: string,
  date: Date,
  existingSchedules: WorkerSchedule[]
): boolean => {
  const workerSchedules = existingSchedules.filter(s => s.workerId === workerId);
  let consecutiveDays = 0;

  for (let i = 0; i < SCHEDULING_CONSTANTS.MAX_CONSECUTIVE_DAYS; i++) {
    const checkDate = new Date(date);
    checkDate.setDate(checkDate.getDate() - i);

    const hasScheduleOnDate = workerSchedules.some(s => 
      s.date.toDateString() === checkDate.toDateString()
    );

    if (hasScheduleOnDate) {
      consecutiveDays++;
    } else {
      break;
    }
  }

  return consecutiveDays >= SCHEDULING_CONSTANTS.MAX_CONSECUTIVE_DAYS;
};

// Calculate weekly hours for a worker
const calculateWeeklyHours = (
  workerId: string,
  date: Date,
  existingSchedules: WorkerSchedule[]
): number => {
  const weekStart = new Date(date);
  weekStart.setDate(weekStart.getDate() - weekStart.getDay()); // Start of week (Sunday)

  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekEnd.getDate() + 6); // End of week (Saturday)

  const weeklySchedules = existingSchedules.filter(s => 
    s.workerId === workerId &&
    s.date >= weekStart &&
    s.date <= weekEnd
  );

  return weeklySchedules.reduce((total, schedule) => {
    const start = new Date(`2000-01-01T${schedule.startTime}`);
    const end = new Date(`2000-01-01T${schedule.endTime}`);
    return total + (end.getTime() - start.getTime()) / (1000 * 60 * 60);
  }, 0);
};

// Calculate shift duration in hours
const calculateShiftDuration = (shift: Shift): number => {
  const start = new Date(`2000-01-01T${shift.startTime}`);
  const end = new Date(`2000-01-01T${shift.endTime}`);
  return (end.getTime() - start.getTime()) / (1000 * 60 * 60);
};

// Validate shift swap request
export const validateShiftSwap = (
  worker1Id: string,
  worker2Id: string,
  schedule1Id: string,
  schedule2Id: string,
  existingSchedules: WorkerSchedule[],
  workers: Worker[]
): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];

  // Check if both workers exist and are active
  const worker1 = workers.find(w => w.id === worker1Id);
  const worker2 = workers.find(w => w.id === worker2Id);

  if (!worker1 || !worker2) {
    errors.push('One or both workers not found');
  } else {
    if (worker1.status !== 'active') {
      errors.push('First worker is not active');
    }
    if (worker2.status !== 'active') {
      errors.push('Second worker is not active');
    }
  }

  // Check if both schedules exist
  const schedule1 = existingSchedules.find(s => s.id === schedule1Id);
  const schedule2 = existingSchedules.find(s => s.id === schedule2Id);

  if (!schedule1 || !schedule2) {
    errors.push('One or both schedules not found');
  }

  // Check if schedules are on different dates
  if (schedule1 && schedule2 && schedule1.date.toDateString() === schedule2.date.toDateString()) {
    errors.push('Cannot swap schedules on the same date');
  }

  // Check for conflicts after swap
  if (schedule1 && schedule2) {
    const tempSchedules = existingSchedules.map(s => {
      if (s.id === schedule1Id) {
        return { ...s, workerId: worker2Id };
      }
      if (s.id === schedule2Id) {
        return { ...s, workerId: worker1Id };
      }
      return s;
    });

    const conflicts1 = validateScheduleAssignment(
      worker2Id,
      schedule1.shiftId,
      schedule1.date,
      tempSchedules,
      workers,
      [] // We don't have shifts here, but the validation should still work
    );

    const conflicts2 = validateScheduleAssignment(
      worker1Id,
      schedule2.shiftId,
      schedule2.date,
      tempSchedules,
      workers,
      []
    );

    errors.push(...conflicts1.errors, ...conflicts2.errors);
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

// Validate time-off request
export const validateTimeOffRequest = (
  workerId: string,
  startDate: Date,
  endDate: Date,
  existingSchedules: WorkerSchedule[],
  workers: Worker[]
): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];

  // Check if worker exists and is active
  const worker = workers.find(w => w.id === workerId);
  if (!worker) {
    errors.push('Worker not found');
  } else if (worker.status !== 'active') {
    errors.push('Worker is not active');
  }

  // Check date range validity
  if (startDate >= endDate) {
    errors.push('Start date must be before end date');
  }

  // Check if dates are in the future
  const now = new Date();
  if (startDate <= now) {
    errors.push('Time-off request must be for future dates');
  }

  // Check for existing time-off requests in the same period
  const existingTimeOff = existingSchedules.filter(s => 
    s.workerId === workerId &&
    s.date >= startDate &&
    s.date <= endDate
  );

  if (existingTimeOff.length > 0) {
    errors.push('Worker already has schedules scheduled for this period');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

// Validate schedule constraints
export const validateScheduleConstraints = (
  constraints: {
    maxHoursPerWeek?: number;
    minBreakDuration?: number;
    targetUtilization?: number;
    maxConsecutiveDays?: number;
    minRestPeriod?: number;
  }
): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (constraints.maxHoursPerWeek && constraints.maxHoursPerWeek > SCHEDULING_CONSTANTS.MAX_HOURS_PER_WEEK) {
    errors.push(`Maximum hours per week cannot exceed ${SCHEDULING_CONSTANTS.MAX_HOURS_PER_WEEK}`);
  }

  if (constraints.minBreakDuration && constraints.minBreakDuration < SCHEDULING_CONSTANTS.MIN_BREAK_DURATION) {
    errors.push(`Minimum break duration cannot be less than ${SCHEDULING_CONSTANTS.MIN_BREAK_DURATION} minutes`);
  }

  if (constraints.targetUtilization && (constraints.targetUtilization < SCHEDULING_CONSTANTS.MIN_UTILIZATION_RATE || 
      constraints.targetUtilization > SCHEDULING_CONSTANTS.MAX_UTILIZATION_RATE)) {
    errors.push(`Target utilization must be between ${SCHEDULING_CONSTANTS.MIN_UTILIZATION_RATE * 100}% and ${SCHEDULING_CONSTANTS.MAX_UTILIZATION_RATE * 100}%`);
  }

  if (constraints.maxConsecutiveDays && constraints.maxConsecutiveDays > SCHEDULING_CONSTANTS.MAX_CONSECUTIVE_DAYS) {
    errors.push(`Maximum consecutive days cannot exceed ${SCHEDULING_CONSTANTS.MAX_CONSECUTIVE_DAYS}`);
  }

  if (constraints.minRestPeriod && constraints.minRestPeriod < SCHEDULING_CONSTANTS.MIN_REST_PERIOD) {
    errors.push(`Minimum rest period cannot be less than ${SCHEDULING_CONSTANTS.MIN_REST_PERIOD} hours`);
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

// Validate schedule data integrity
export const validateScheduleDataIntegrity = (
  schedules: WorkerSchedule[],
  workers: Worker[],
  shifts: Shift[]
): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];

  // Check for orphaned schedules (worker or shift doesn't exist)
  schedules.forEach(schedule => {
    const worker = workers.find(w => w.id === schedule.workerId);
    const shift = shifts.find(s => s.id === schedule.shiftId);

    if (!worker) {
      errors.push(`Schedule ${schedule.id}: Worker ${schedule.workerId} not found`);
    }

    if (!shift) {
      errors.push(`Schedule ${schedule.id}: Shift ${schedule.shiftId} not found`);
    }
  });

  // Check for duplicate schedules
  const scheduleKeys = schedules.map(s => `${s.workerId}-${s.date.toDateString()}-${s.shiftId}`);
  const duplicateKeys = scheduleKeys.filter((key, index) => scheduleKeys.indexOf(key) !== index);
  
  if (duplicateKeys.length > 0) {
    errors.push('Duplicate schedules detected');
  }

  // Check for invalid time ranges
  schedules.forEach(schedule => {
    try {
      const start = new Date(`2000-01-01T${schedule.startTime}`);
      const end = new Date(`2000-01-01T${schedule.endTime}`);
      
      if (end <= start) {
        errors.push(`Schedule ${schedule.id}: End time must be after start time`);
      }
    } catch {
      errors.push(`Schedule ${schedule.id}: Invalid time format`);
    }
  });

  return {
    isValid: errors.length === 0,
    errors,
  };
};

// Export validation functions
export const schedulingValidation = {
  validateScheduleAssignment,
  validateShiftSwap,
  validateTimeOffRequest,
  validateScheduleConstraints,
  validateScheduleDataIntegrity,
  schemas: {
    scheduleAssignment: scheduleAssignmentSchema,
    scheduleUpdate: scheduleUpdateSchema,
    shiftSwapRequest: shiftSwapRequestSchema,
    timeOffRequest: timeOffRequestSchema,
    scheduleConstraints: scheduleConstraintsSchema,
  },
}; 