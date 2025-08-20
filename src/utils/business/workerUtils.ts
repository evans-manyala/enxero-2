import { Worker, WorkerSchedule } from '@/types/business';
import { SCHEDULING_CONSTANTS } from '@/constants/scheduling';

// Worker statistics and analytics
export const calculateWorkerStats = (workers: Worker[]) => {
  const totalWorkers = workers.length;
  const activeWorkers = workers.filter(w => w.status === 'active').length;
  const inactiveWorkers = workers.filter(w => w.status === 'inactive').length;
  const suspendedWorkers = workers.filter(w => w.status === 'suspended').length;
  const terminatedWorkers = workers.filter(w => w.status === 'suspended').length;

  // Calculate workers by type
  const workersByType = workers.reduce((acc, worker) => {
    acc[worker.workerType] = (acc[worker.workerType] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Calculate workers by shift
  const workersByShift = workers.reduce((acc, worker) => {
    acc[worker.shift] = (acc[worker.shift] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Calculate workers by location
  const workersByLocation = workers.reduce((acc, worker) => {
    acc[worker.location] = (acc[worker.location] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Calculate salary statistics
  const salaries = workers.map(w => w.salary).filter(s => s > 0);
  const averageSalary = salaries.length > 0 ? salaries.reduce((a, b) => a + b, 0) / salaries.length : 0;
  const minSalary = salaries.length > 0 ? Math.min(...salaries) : 0;
  const maxSalary = salaries.length > 0 ? Math.max(...salaries) : 0;

  // Calculate license expiry alerts
  const now = new Date();
  const expiringLicenses = workers.filter(w => {
    if (!w.licenseExpiry) return false;
    const daysUntilExpiry = Math.ceil((w.licenseExpiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return daysUntilExpiry <= SCHEDULING_CONSTANTS.LICENSE_EXPIRY_WARNING_DAYS;
  }).length;

  // Calculate police clearance expiry alerts
  const expiringPoliceClearances = workers.filter(w => {
    if (!w.policeClearanceExpiry) return false;
    const daysUntilExpiry = Math.ceil((w.policeClearanceExpiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return daysUntilExpiry <= SCHEDULING_CONSTANTS.POLICE_CLEARANCE_EXPIRY_WARNING_DAYS;
  }).length;

  return {
    totalWorkers,
    activeWorkers,
    inactiveWorkers,
    suspendedWorkers,
    terminatedWorkers,
    workersByType,
    workersByShift,
    workersByLocation,
    salaryStats: {
      average: averageSalary,
      min: minSalary,
      max: maxSalary,
      total: salaries.reduce((a, b) => a + b, 0),
    },
    alerts: {
      expiringLicenses,
      expiringPoliceClearances,
    },
  };
};

// Worker validation helpers
export const validateWorkerData = (worker: Partial<Worker>) => {
  const errors: string[] = [];

  // Required field validation
  if (!worker.fullName?.trim()) {
    errors.push('Full name is required');
  }

  if (!worker.email?.trim()) {
    errors.push('Email is required');
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(worker.email)) {
    errors.push('Invalid email format');
  }

  if (!worker.phone?.trim()) {
    errors.push('Phone number is required');
  } else if (worker.phone.length < 10 || worker.phone.length > 15) {
    errors.push('Phone number must be between 10 and 15 digits');
  }

  if (!worker.idNumber?.trim()) {
    errors.push('ID number is required');
  }

  if (!worker.workerType) {
    errors.push('Worker type is required');
  }

  if (!worker.shift) {
    errors.push('Shift is required');
  }

  if (!worker.location?.trim()) {
    errors.push('Location is required');
  }

  // Salary validation
  if (worker.salary !== undefined && worker.salary < 0) {
    errors.push('Salary cannot be negative');
  }

  // Date validation
  if (worker.hireDate && worker.hireDate > new Date()) {
    errors.push('Hire date cannot be in the future');
  }

  if (worker.terminationDate && worker.hireDate && worker.terminationDate < worker.hireDate) {
    errors.push('Termination date cannot be before hire date');
  }

  // License expiry validation
  if (worker.licenseExpiry && worker.licenseExpiry < new Date()) {
    errors.push('License expiry date cannot be in the past');
  }

  // Police clearance expiry validation
  if (worker.policeClearanceExpiry && worker.policeClearanceExpiry < new Date()) {
    errors.push('Police clearance expiry date cannot be in the past');
  }

  // Next of kin validation (if provided)
  if (worker.nextOfKin) {
    if (!worker.nextOfKin.name?.trim()) {
      errors.push('Next of kin name is required');
    }
    if (!worker.nextOfKin.relationship?.trim()) {
      errors.push('Next of kin relationship is required');
    }
    if (!worker.nextOfKin.phone?.trim()) {
      errors.push('Next of kin phone is required');
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

// Worker search and filtering
export const filterWorkers = (workers: Worker[], filters: {
  search?: string;
  workerType?: string[];
  shift?: string[];
  status?: string[];
  location?: string[];
  hasExpiringDocuments?: boolean;
}) => {
  let filteredWorkers = [...workers];

  // Search filter
  if (filters.search) {
    const searchTerm = filters.search.toLowerCase();
    filteredWorkers = filteredWorkers.filter(worker =>
      worker.fullName.toLowerCase().includes(searchTerm) ||
      worker.email.toLowerCase().includes(searchTerm) ||
      worker.phone.includes(searchTerm) ||
      worker.idNumber.includes(searchTerm) ||
      worker.location.toLowerCase().includes(searchTerm)
    );
  }

  // Worker type filter
  if (filters.workerType && filters.workerType.length > 0) {
    filteredWorkers = filteredWorkers.filter(worker =>
      filters.workerType!.includes(worker.workerType)
    );
  }

  // Shift filter
  if (filters.shift && filters.shift.length > 0) {
    filteredWorkers = filteredWorkers.filter(worker =>
      filters.shift!.includes(worker.shift)
    );
  }

  // Status filter
  if (filters.status && filters.status.length > 0) {
    filteredWorkers = filteredWorkers.filter(worker =>
      filters.status!.includes(worker.status)
    );
  }

  // Location filter
  if (filters.location && filters.location.length > 0) {
    filteredWorkers = filteredWorkers.filter(worker =>
      filters.location!.includes(worker.location)
    );
  }

  // Expiring documents filter
  if (filters.hasExpiringDocuments) {
    const now = new Date();
    const warningDays = SCHEDULING_CONSTANTS.LICENSE_EXPIRY_WARNING_DAYS;
    filteredWorkers = filteredWorkers.filter(worker => {
      const licenseExpiring = worker.licenseExpiry && 
        Math.ceil((worker.licenseExpiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)) <= warningDays;
      const policeClearanceExpiring = worker.policeClearanceExpiry && 
        Math.ceil((worker.policeClearanceExpiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)) <= warningDays;
      return licenseExpiring || policeClearanceExpiring;
    });
  }

  return filteredWorkers;
};

// Worker scheduling helpers
export const checkWorkerAvailability = (
  workerId: string, 
  date: Date, 
  shiftId: string, 
  existingSchedules: WorkerSchedule[]
) => {
  // Check if worker has any schedules on the given date
  const workerSchedulesOnDate = existingSchedules.filter(schedule =>
    schedule.workerId === workerId &&
    schedule.date.toDateString() === date.toDateString()
  );

  // Check for conflicts
  const conflicts = workerSchedulesOnDate.filter(schedule => {
    // This is a simplified conflict check - in a real implementation,
    // you would compare actual time slots
    return schedule.shiftId !== shiftId;
  });

  return {
    isAvailable: conflicts.length === 0,
    conflicts,
    existingSchedules: workerSchedulesOnDate,
  };
};

// Worker performance tracking
export const calculateWorkerPerformance = (worker: Worker, schedules: WorkerSchedule[]) => {
  const workerSchedules = schedules.filter(s => s.workerId === worker.id);
  
  const totalSchedules = workerSchedules.length;
  const completedSchedules = workerSchedules.filter(s => s.status === 'completed').length;
  const absentSchedules = workerSchedules.filter(s => s.status === 'absent').length;
  const lateSchedules = workerSchedules.filter(s => s.status === 'late').length;

  const attendanceRate = totalSchedules > 0 ? (completedSchedules / totalSchedules) * 100 : 0;
  const completionRate = totalSchedules > 0 ? (completedSchedules / totalSchedules) * 100 : 0;
  const lateRate = totalSchedules > 0 ? (lateSchedules / totalSchedules) * 100 : 0;

  // Calculate total hours worked (simplified)
  const totalHours = workerSchedules.reduce((total, _schedule) => {
    // This is a simplified calculation - in reality you'd parse actual time slots
    return total + 8; // Assuming 8-hour shifts
  }, 0);

  return {
    totalSchedules,
    completedSchedules,
    absentSchedules,
    lateSchedules,
    attendanceRate,
    completionRate,
    lateRate,
    totalHours,
    performanceScore: attendanceRate * 0.6 + completionRate * 0.4, // Weighted score
  };
};

// Worker sorting utilities
export const sortWorkers = (workers: Worker[], sortBy: keyof Worker, direction: 'asc' | 'desc' = 'asc') => {
  return [...workers].sort((a, b) => {
    const aValue = a[sortBy];
    const bValue = b[sortBy];

    if (typeof aValue === 'string' && typeof bValue === 'string') {
      const comparison = aValue.localeCompare(bValue);
      return direction === 'asc' ? comparison : -comparison;
    }

    if (typeof aValue === 'number' && typeof bValue === 'number') {
      const comparison = aValue - bValue;
      return direction === 'asc' ? comparison : -comparison;
    }

    if (aValue instanceof Date && bValue instanceof Date) {
      const comparison = aValue.getTime() - bValue.getTime();
      return direction === 'asc' ? comparison : -comparison;
    }

    return 0;
  });
};

// Worker export utilities
export const exportWorkerData = (workers: Worker[], format: 'csv' | 'json' | 'excel') => {
  const data = workers.map(worker => ({
    id: worker.id,
    workerId: worker.workerId,
    fullName: worker.fullName,
    email: worker.email,
    phone: worker.phone,
    idNumber: worker.idNumber,
    workerType: worker.workerType,
    shift: worker.shift,
    location: worker.location,
    status: worker.status,
    hireDate: worker.hireDate.toISOString().split('T')[0],
    salary: worker.salary,
    lastActive: worker.lastActive.toISOString(),
  }));

  if (format === 'json') {
    return JSON.stringify(data, null, 2);
  }

  if (format === 'csv') {
    const headers = Object.keys(data[0] || {}).join(',');
    const rows = data.map(row => Object.values(row).join(','));
    return [headers, ...rows].join('\n');
  }

  // For Excel format, you would typically use a library like xlsx
  return data;
};

// Worker data transformation utilities
export const transformWorkerForAPI = (worker: Partial<Worker>) => {
  return {
    ...worker,
    hireDate: worker.hireDate?.toISOString(),
    terminationDate: worker.terminationDate?.toISOString(),
    licenseExpiry: worker.licenseExpiry?.toISOString(),
    policeClearanceExpiry: worker.policeClearanceExpiry?.toISOString(),
    lastActive: worker.lastActive?.toISOString(),
  };
};

export const transformWorkerFromAPI = (worker: Record<string, unknown>): Worker => {
  return {
    ...worker,
    hireDate: new Date(worker.hireDate as string),
    terminationDate: worker.terminationDate ? new Date(worker.terminationDate as string) : undefined,
    licenseExpiry: worker.licenseExpiry ? new Date(worker.licenseExpiry as string) : undefined,
    policeClearanceExpiry: worker.policeClearanceExpiry ? new Date(worker.policeClearanceExpiry as string) : undefined,
    lastActive: new Date(worker.lastActive as string),
    createdAt: new Date(worker.createdAt as string),
    updatedAt: new Date(worker.updatedAt as string),
  } as Worker;
}; 