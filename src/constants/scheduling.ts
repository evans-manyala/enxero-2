export const SCHEDULING_CONSTANTS = {
  // Time and duration limits
  MAX_HOURS_PER_WEEK: 40,
  MAX_HOURS_PER_DAY: 8,
  MIN_BREAK_DURATION: 30, // minutes
  MAX_OVERTIME_HOURS: 10,
  
  // Conflict thresholds
  CONFLICT_THRESHOLD: 15, // minutes
  MIN_SHIFT_GAP: 8, // hours between shifts
  
  // Utilization targets
  TARGET_UTILIZATION_RATE: 0.85,
  MIN_UTILIZATION_RATE: 0.60,
  MAX_UTILIZATION_RATE: 0.95,
  
  // Optimization parameters
  OPTIMIZATION_ITERATIONS: 1000,
  GENETIC_POPULATION_SIZE: 100,
  CROSSOVER_RATE: 0.8,
  MUTATION_RATE: 0.1,
  
  // Business rules
  MAX_CONSECUTIVE_DAYS: 6,
  MIN_REST_PERIOD: 11, // hours
  WEEKEND_PREMIUM_RATE: 1.5,
  HOLIDAY_PREMIUM_RATE: 2.0,
  
  // Document expiry warning days
  LICENSE_EXPIRY_WARNING_DAYS: 30,
  POLICE_CLEARANCE_EXPIRY_WARNING_DAYS: 30,
} as const;

export const SCHEDULING_PERMISSIONS = {
  CREATE_SCHEDULE: 'schedule:create',
  UPDATE_SCHEDULE: 'schedule:update',
  DELETE_SCHEDULE: 'schedule:delete',
  APPROVE_SCHEDULE: 'schedule:approve',
  OPTIMIZE_SCHEDULE: 'schedule:optimize',
  VIEW_REPORTS: 'schedule:reports:view',
  EXPORT_SCHEDULE: 'schedule:export',
} as const; 