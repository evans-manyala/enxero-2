import { User } from '../auth/unifiedUser';
import { Property } from '../business/property';
import { ChartWidget, Dashboard, GeneratedTable, DatabaseTable } from '../business/report';

export interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
}

export interface UserResponse extends ApiResponse<User> {}
export interface PropertyResponse extends ApiResponse<Property> {}
export interface PropertiesResponse extends ApiResponse<Property[]> {}

// Report Designer API Responses
export interface DatabaseTablesResponse extends ApiResponse<DatabaseTable[]> {}
export interface GeneratedTableResponse extends ApiResponse<GeneratedTable> {}
export interface WidgetResponse extends ApiResponse<ChartWidget> {}
export interface WidgetsResponse extends ApiResponse<ChartWidget[]> {}
export interface DashboardResponse extends ApiResponse<Dashboard> {}
export interface DashboardsResponse extends ApiResponse<Dashboard[]> {}

// Form Builder API Responses
export interface FormResponse extends ApiResponse<unknown> {}
export interface FormsResponse extends ApiResponse<unknown[]> {}

// Worker Management API Responses
export interface WorkerResponse extends ApiResponse<unknown> {}
export interface WorkersResponse extends ApiResponse<unknown[]> {}

// Visitor Management API Responses
export interface VisitorResponse extends ApiResponse<unknown> {}
export interface VisitorsResponse extends ApiResponse<unknown[]> {}
export interface PassResponse extends ApiResponse<unknown> {}
export interface PassesResponse extends ApiResponse<unknown[]> {}

// Maintenance API Responses - REMOVED
// export interface MaintenanceResponse extends ApiResponse<any> {}
// export interface MaintenancesResponse extends ApiResponse<any[]> {}

// Error Responses
export interface ErrorResponse {
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
  status: number;
}

export interface ValidationErrorResponse extends ErrorResponse {
  error: {
    code: 'VALIDATION_ERROR';
    message: string;
    details: Record<string, string[]>;
  };
}

export interface AuthenticationErrorResponse extends ErrorResponse {
  error: {
    code: 'AUTHENTICATION_ERROR';
    message: string;
  };
}

export interface AuthorizationErrorResponse extends ErrorResponse {
  error: {
    code: 'AUTHORIZATION_ERROR';
    message: string;
    requiredPermissions?: string[];
  };
} 