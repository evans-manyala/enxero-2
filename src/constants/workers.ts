export const WORKER_TYPES = {
  CLEANER: 'Cleaner',
  GARDENER: 'Gardener',
  MAINTENANCE: 'Maintenance',
  SECURITY: 'Security',
  OTHER: 'Other',
} as const;

export const SHIFT_TYPES = {
  MORNING: 'Morning',
  AFTERNOON: 'Afternoon',
  NIGHT: 'Night',
  FLEXIBLE: 'Flexible',
} as const;

export const WORKER_STATUSES = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  SUSPENDED: 'suspended',
  TERMINATED: 'terminated',
} as const;

export const SCHEDULE_STATUSES = {
  SCHEDULED: 'scheduled',
  COMPLETED: 'completed',
  ABSENT: 'absent',
  LATE: 'late',
} as const;

export const WORKER_VALIDATION_RULES = {
  MIN_SALARY: 0,
  MAX_SALARY: 1000000,
  MIN_PHONE_LENGTH: 10,
  MAX_PHONE_LENGTH: 15,
  LICENSE_EXPIRY_WARNING_DAYS: 30,
  POLICE_CLEARANCE_EXPIRY_WARNING_DAYS: 30,
} as const;

export const WORKER_PERMISSIONS = {
  CREATE_WORKER: 'worker:create',
  READ_WORKER: 'worker:read',
  UPDATE_WORKER: 'worker:update',
  DELETE_WORKER: 'worker:delete',
  MANAGE_SCHEDULES: 'worker:schedule:manage',
  VIEW_REPORTS: 'worker:reports:view',
  EXPORT_DATA: 'worker:export',
} as const;

export const WORKER_TITLES = {
  MR: 'Mr.',
  MRS: 'Mrs.',
  MS: 'Ms.',
  DR: 'Dr.',
  PROF: 'Prof.',
  HON: 'Hon.',
} as const;

export const WORKER_SORT_FIELDS = {
  FULL_NAME: 'fullName',
  WORKER_ID: 'workerId',
  WORKER_TYPE: 'workerType',
  SHIFT: 'shift',
  LOCATION: 'location',
  STATUS: 'status',
  HIRE_DATE: 'hireDate',
  SALARY: 'salary',
  LAST_ACTIVE: 'lastActive',
} as const;

export const WORKER_FILTER_OPTIONS = {
  STATUS: Object.values(WORKER_STATUSES),
  WORKER_TYPE: Object.values(WORKER_TYPES),
  SHIFT: Object.values(SHIFT_TYPES),
} as const;

export const WORKER_EXPORT_FORMATS = {
  CSV: 'csv',
  JSON: 'json',
  EXCEL: 'excel',
  PDF: 'pdf',
} as const;

export const WORKER_PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZE_OPTIONS: [5, 10, 20, 50, 100],
} as const; 