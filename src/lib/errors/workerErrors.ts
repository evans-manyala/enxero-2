export class WorkerError extends Error {
  constructor(
    message: string,
    public code: WorkerErrorCode,
    public details?: Record<string, unknown>
  ) {
    super(message);
    this.name = 'WorkerError';
  }
}

export enum WorkerErrorCode {
  WORKER_NOT_FOUND = 'WORKER_NOT_FOUND',
  INVALID_WORKER_DATA = 'INVALID_WORKER_DATA',
  SCHEDULE_CONFLICT = 'SCHEDULE_CONFLICT',
  INSUFFICIENT_PERMISSIONS = 'INSUFFICIENT_PERMISSIONS',
  WORKER_ALREADY_EXISTS = 'WORKER_ALREADY_EXISTS',
  INVALID_SCHEDULE = 'INVALID_SCHEDULE',
  EXPORT_FAILED = 'EXPORT_FAILED',
  BULK_OPERATION_FAILED = 'BULK_OPERATION_FAILED',
  VALIDATION_FAILED = 'VALIDATION_FAILED',
  NETWORK_ERROR = 'NETWORK_ERROR',
  SERVER_ERROR = 'SERVER_ERROR',
  UNKNOWN_ERROR = 'UNKNOWN_ERROR',
}

export const workerErrorHandler = {
  handle: (error: unknown) => {
    console.error('Worker Error:', error);
    
    if (error instanceof WorkerError) {
      // Handle known worker errors
      switch (error.code) {
        case WorkerErrorCode.WORKER_NOT_FOUND:
          return {
            type: 'error',
            message: 'Worker not found',
            details: error.details,
          };
        case WorkerErrorCode.INVALID_WORKER_DATA:
          return {
            type: 'error',
            message: 'Invalid worker data provided',
            details: error.details,
          };
        case WorkerErrorCode.SCHEDULE_CONFLICT:
          return {
            type: 'warning',
            message: 'Schedule conflict detected',
            details: error.details,
          };
        case WorkerErrorCode.INSUFFICIENT_PERMISSIONS:
          return {
            type: 'error',
            message: 'Insufficient permissions to perform this action',
            details: error.details,
          };
        case WorkerErrorCode.WORKER_ALREADY_EXISTS:
          return {
            type: 'error',
            message: 'Worker already exists with this information',
            details: error.details,
          };
        case WorkerErrorCode.INVALID_SCHEDULE:
          return {
            type: 'error',
            message: 'Invalid schedule data provided',
            details: error.details,
          };
        case WorkerErrorCode.EXPORT_FAILED:
          return {
            type: 'error',
            message: 'Failed to export worker data',
            details: error.details,
          };
        case WorkerErrorCode.BULK_OPERATION_FAILED:
          return {
            type: 'error',
            message: 'Bulk operation failed',
            details: error.details,
          };
        case WorkerErrorCode.VALIDATION_FAILED:
          return {
            type: 'error',
            message: 'Validation failed',
            details: error.details,
          };
        default:
          return {
            type: 'error',
            message: error.message || 'An unknown error occurred',
            details: error.details,
          };
      }
    }

    // Handle network errors
    if (error instanceof TypeError && error.message.includes('fetch')) {
      return {
        type: 'error',
        message: 'Network error - please check your connection',
        details: { originalError: error.message },
      };
    }

    // Handle server errors
    if (error && typeof error === 'object' && 'status' in error) {
      const status = (error as { status: number }).status;
      if (status >= 500) {
        return {
          type: 'error',
          message: 'Server error - please try again later',
          details: { status, originalError: error },
        };
      }
      if (status >= 400) {
        return {
          type: 'error',
          message: 'Request failed - please check your input',
          details: { status, originalError: error },
        };
      }
    }

    // Handle unknown errors
    return {
      type: 'error',
      message: 'An unexpected error occurred',
      details: { originalError: error },
    };
  },
  
  isWorkerError: (error: unknown): error is WorkerError => {
    return error instanceof WorkerError;
  },
  
  getErrorMessage: (error: WorkerError) => {
    const errorMessages: Record<WorkerErrorCode, string> = {
      [WorkerErrorCode.WORKER_NOT_FOUND]: 'Worker not found',
      [WorkerErrorCode.INVALID_WORKER_DATA]: 'Invalid worker data',
      [WorkerErrorCode.SCHEDULE_CONFLICT]: 'Schedule conflict detected',
      [WorkerErrorCode.INSUFFICIENT_PERMISSIONS]: 'Insufficient permissions',
      [WorkerErrorCode.WORKER_ALREADY_EXISTS]: 'Worker already exists',
      [WorkerErrorCode.INVALID_SCHEDULE]: 'Invalid schedule',
      [WorkerErrorCode.EXPORT_FAILED]: 'Export failed',
      [WorkerErrorCode.BULK_OPERATION_FAILED]: 'Bulk operation failed',
      [WorkerErrorCode.VALIDATION_FAILED]: 'Validation failed',
      [WorkerErrorCode.NETWORK_ERROR]: 'Network error',
      [WorkerErrorCode.SERVER_ERROR]: 'Server error',
      [WorkerErrorCode.UNKNOWN_ERROR]: 'Unknown error',
    };
    
    return errorMessages[error.code] || error.message;
  },

  createError: (code: WorkerErrorCode, message?: string, details?: Record<string, unknown>) => {
    const defaultMessages: Record<WorkerErrorCode, string> = {
      [WorkerErrorCode.WORKER_NOT_FOUND]: 'Worker not found',
      [WorkerErrorCode.INVALID_WORKER_DATA]: 'Invalid worker data provided',
      [WorkerErrorCode.SCHEDULE_CONFLICT]: 'Schedule conflict detected',
      [WorkerErrorCode.INSUFFICIENT_PERMISSIONS]: 'Insufficient permissions to perform this action',
      [WorkerErrorCode.WORKER_ALREADY_EXISTS]: 'Worker already exists with this information',
      [WorkerErrorCode.INVALID_SCHEDULE]: 'Invalid schedule data provided',
      [WorkerErrorCode.EXPORT_FAILED]: 'Failed to export worker data',
      [WorkerErrorCode.BULK_OPERATION_FAILED]: 'Bulk operation failed',
      [WorkerErrorCode.VALIDATION_FAILED]: 'Validation failed',
      [WorkerErrorCode.NETWORK_ERROR]: 'Network error occurred',
      [WorkerErrorCode.SERVER_ERROR]: 'Server error occurred',
      [WorkerErrorCode.UNKNOWN_ERROR]: 'An unknown error occurred',
    };

    return new WorkerError(
      message || defaultMessages[code],
      code,
      details
    );
  },
};

// Validation error utilities
export const createValidationError = (field: string, message: string) => {
  return workerErrorHandler.createError(
    WorkerErrorCode.VALIDATION_FAILED,
    `Validation error for field "${field}": ${message}`,
    { field, message }
  );
};

export const createConflictError = (workerId: string, conflictDetails: unknown) => {
  return workerErrorHandler.createError(
    WorkerErrorCode.SCHEDULE_CONFLICT,
    `Schedule conflict detected for worker ${workerId}`,
    { workerId, conflictDetails }
  );
};

export const createPermissionError = (action: string, requiredPermissions: string[]) => {
  return workerErrorHandler.createError(
    WorkerErrorCode.INSUFFICIENT_PERMISSIONS,
    `Insufficient permissions to ${action}`,
    { action, requiredPermissions }
  );
}; 