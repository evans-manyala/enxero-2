import { TableFilter, TableAggregation, SortOrder } from '../business/report';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface CreatePropertyRequest {
  name: string;
  location: { lat: number; long: number };
  type: string;
  physicalAddress: string;
  city: string;
  manager: string;
}

export interface UpdatePropertyRequest {
  id: string;
  name?: string;
  location?: { lat: number; long: number };
  type?: string;
  physicalAddress?: string;
  city?: string;
  manager?: string;
  status?: boolean;
}

// Report Designer API Requests
export interface GenerateTableRequest {
  selectedTables: string[];
  columns: string[];
  filters: TableFilter[];
  aggregations: TableAggregation[];
  sortOrder: SortOrder[];
}

export interface CreateWidgetRequest {
  name: string;
  type: string;
  dataSource: string;
  configuration: unknown;
  layout: unknown;
}

export interface SaveDashboardRequest {
  name: string;
  description?: string;
  widgets: string[]; // Widget IDs
  layout: unknown;
  isDefault: boolean;
  isPublic: boolean;
}

export interface UpdateWidgetRequest {
  id: string;
  configuration?: unknown;
  layout?: unknown;
  isActive?: boolean;
}

// Form Builder API Requests
export interface CreateFormRequest {
  title: string;
  description?: string;
  fields: unknown[];
  isPublic: boolean;
}

export interface UpdateFormRequest {
  id: string;
  title?: string;
  description?: string;
  fields?: unknown[];
  status?: 'draft' | 'published';
}

// Worker Management API Requests
export interface CreateWorkerRequest {
  workerId: string;
  fullName: string;
  email: string;
  phone: string;
  idNumber: string;
  workerType: string;
  shift: string;
  location: string;
  salary: number;
}

export interface AssignWorkerToShiftRequest {
  workerId: string;
  shiftId: string;
  date: Date;
  startTime: string;
  endTime: string;
}

// Visitor Management API Requests
export interface CreateVisitorRequest {
  fullName: string;
  phone: string;
  email?: string;
  idNumber: string;
  houseNumber: string;
  numberOfVisitors: number;
  comingFrom: string;
  visitorType: string;
  host: string;
  purpose?: string;
}

export interface CreatePassRequest {
  visitorId: string;
  type: string;
  validFrom: Date;
  validUntil: Date;
}

// Maintenance API Requests - REMOVED
// export interface CreateMaintenanceRequest {
//   title: string;
//   description: string;
//   priority: string;
//   type: string;
//   unit: string;
//   reportedBy: string;
//   propertyId: string;
//   estimatedCost: number;
// }

// export interface UpdateMaintenanceRequest {
//   id: string;
//   title?: string;
//   description?: string;
//   priority?: string;
//   status?: string;
//   assignedTo?: string;
//   estimatedCost?: number;
//   completedAt?: Date;
// } 