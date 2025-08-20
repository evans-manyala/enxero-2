# Workspace Pages Documentation

## Section 1: Core Workspace Pages

---

### 1. `/workspace/page.tsx` (Main Dashboard)

**Purpose:**
Subscription management dashboard, toggling features, managing delegates, storage, user seats, and SMS bundles.

**Props/State:**
| Name                    | Type                                 | Description                                      |
|-------------------------|--------------------------------------|--------------------------------------------------|
| workspaceItems          | WorkspaceItems                       | State for enabled/disabled workspace features     |
| isUpdateDialogOpen      | boolean                              | Dialog state for delegate update                  |
| selectedDelegate        | Delegate \| null                     | Currently selected delegate                      |
| form                   | UseFormReturn<DelegateFormData>      | React Hook Form instance for delegate form        |
| isStorageDialogOpen     | boolean                              | Dialog state for storage plan update              |
| selectedStorage        | StorageOption                        | Currently selected storage plan                   |
| storageForm            | UseFormReturn<StorageFormData>       | React Hook Form instance for storage form         |
| isUserSeatsDialogOpen   | boolean                              | Dialog state for user seats update                |
| selectedUserSeats      | UserSeatsOption                      | Currently selected user seats plan                |
| userSeatsForm          | UseFormReturn<UserSeatsFormData>     | React Hook Form instance for user seats form      |
| isSSMSBundleDialogOpen  | boolean                              | Dialog state for SMS bundle update                |
| selectedSSMSBundle     | SMSBundleOption                      | Currently selected SMS bundle                     |
| ssmsBundleForm         | UseFormReturn<SMSBundleFormData>     | React Hook Form instance for SMS bundle form      |

**Linked Files:**
| File                                      | Purpose for This Page                                      |
|--------------------------------------------|------------------------------------------------------------|
| `@/context/auth-context`                   | Provides user authentication context                        |
| `@/types`                                 | Type definitions for workspace, delegates, etc.             |
| `@/utils/subscription-utils`               | Utility functions for cost calculation, validation, etc.     |
| `@/components/ui/*`                        | UI components (Card, Button, Dialog, etc.)                  |
| `react-hook-form`                          | Form state management                                      |

---

### 2. `/workspace/layout.tsx` (Workspace Layout)

**Purpose:**
Wraps all workspace pages in the `DashboardLayout` (sidebar, header, etc.).

**Props:**
| Name     | Type              | Description                  |
|----------|-------------------|------------------------------|
| children | React.ReactNode   | Nested workspace page content|

**Linked Files:**
| File                                      | Purpose for This Page                                      |
|--------------------------------------------|------------------------------------------------------------|
| `@/components/layouts/DashboardLayout`     | Provides the main workspace layout (sidebar, header, etc.)  |

---

### 3. `/workspace/dashboard/page.tsx` (Widget Dashboard)

**Purpose:**
User-customizable dashboard for adding/removing widgets.

**Props/State:**
| Name            | Type              | Description                                 |
|-----------------|-------------------|---------------------------------------------|
| widgets         | Widget[]          | List of dashboard widgets                   |
| showAddWidget   | boolean           | State for add widget dialog                 |

**Linked Files:**
| File                                      | Purpose for This Page                                      |
|--------------------------------------------|------------------------------------------------------------|
| `@/components/ui/card`                     | Card UI for widgets and dashboard sections                  |
| `@/components/ui/button`                   | Button UI for actions                                     |
| `lucide-react`                             | Icon components                                           | 

## Section 2: User Management Pages

---

### 1. `/workspace/users/page.tsx` (User List & Management)

**Purpose:**
Displays a list of users, allows searching, filtering, and adding new users via dialog.

**Props/State:**
| Name         | Type      | Description                                 |
|--------------|-----------|---------------------------------------------|
| users        | User[]    | List of users (local state)                 |
| searchQuery  | string    | Search input for filtering users            |
| statusFilter | string    | Filter for user status                      |
| isDialogOpen | boolean   | State for add user dialog                   |
| editingUser  | User|null | Currently editing user (if any)             |

**Linked Files:**
| File                        | Purpose for This Page                                 |
|-----------------------------|------------------------------------------------------|
| `@/components/ui/*`         | UI components (Card, Input, Button, Dialog, etc.)     |
| `lucide-react`              | Icon components                                      |

---

### 2. `/workspace/users/add/page.tsx` (Add User Form)

**Purpose:**
Form for adding a new user, with validation and submission logic.

**Props/State:**
| Name     | Type                    | Description                        |
|----------|-------------------------|------------------------------------|
| form     | UseFormReturn<UserFormData> | React Hook Form instance           |
| isLoading| boolean                 | Loading state for form submission  |

**Linked Files:**
| File                        | Purpose for This Page                                 |
|-----------------------------|------------------------------------------------------|
| `@/components/ui/*`         | UI components (Input, Button, Form, etc.)             |
| `react-hook-form`           | Form state management                                 |
| `zod`                       | Validation schema                                     |

---

### 3. `/workspace/users/roles/page.tsx` (Role Management)

**Purpose:**
Manage user roles, including adding, editing, and deleting roles.

**Props/State:**
| Name         | Type         | Description                                 |
|--------------|--------------|---------------------------------------------|
| roles        | Role[]       | List of roles (local state)                 |
| editingId    | number|null  | ID of the role being edited                 |
| editedRole   | Role|null    | Role object being edited                    |
| isAddingRole | boolean      | State for add role dialog                   |
| isEditingRole| boolean      | State for edit role dialog                  |
| searchQuery  | string       | Search input for filtering roles            |
| newRole      | Role         | State for new role being added              |

**Linked Files:**
| File                        | Purpose for This Page                                 |
|-----------------------------|------------------------------------------------------|
| `@/components/ui/*`         | UI components (Input, Button, Dialog, etc.)           |
| `react-hook-form`           | Form state management                                 |
| `zod`                       | Validation schema                                     |

---

### 4. `/workspace/users/permissions/page.tsx` (Permission Management)

**Purpose:**
Manage user permissions, including enabling/disabling and categorizing permissions.

**Props/State:**
| Name             | Type         | Description                                 |
|------------------|--------------|---------------------------------------------|
| permissions      | Permission[] | List of permissions (local state)           |
| categories       | string[]     | List of permission categories               |
| selectedCategory | string       | Currently selected category                 |

**Linked Files:**
| File                        | Purpose for This Page                                 |
|-----------------------------|------------------------------------------------------|
| `@/components/ui/*`         | UI components (Input, Button, Dialog, etc.)           |
| `react-hook-form`           | Form state management                                 |
| `zod`                       | Validation schema                                     | 

## Section 3: Property Management Pages

---

### 1. `/workspace/property-management/page.tsx` (Property List)

**Purpose:**
Displays a list of all properties, allows searching, filtering, and adding/editing properties.

**Props/State:**
| Name           | Type                | Description                                 |
|----------------|---------------------|---------------------------------------------|
| properties     | Property[]          | List of properties (local state)            |
| searchQuery    | string              | Search input for filtering properties       |
| isDialogOpen   | boolean             | State for add/edit property dialog          |
| editingProperty| Property \| null    | Currently editing property (if any)         |
| formData       | PropertyFormData    | Form state for property creation/editing    |

**Linked Files:**
| File                        | Purpose for This Page                                 |
|-----------------------------|------------------------------------------------------|
| `@/components/ui/*`         | UI components (Card, Input, Button, Dialog, etc.)     |
| `@/hooks/use-property-store`| Zustand store for property state management           |
| `@/types/business/property` | Property type definitions                             |

---

### 2. `/workspace/property-management/tenants/page.tsx` (Global Tenant Management)

**Purpose:**
Displays and manages tenants across all properties.

**Props/State:**
| Name         | Type        | Description                                 |
|--------------|-------------|---------------------------------------------|
| tenants      | Tenant[]    | List of tenants (local state)               |
| searchQuery  | string      | Search input for filtering tenants          |
| statusFilter | string      | Filter for tenant status                    |
| isDialogOpen | boolean     | State for add/edit tenant dialog            |
| editingTenant| Tenant|null | Currently editing tenant (if any)           |

**Linked Files:**
| File                        | Purpose for This Page                                 |
|-----------------------------|------------------------------------------------------|
| `@/components/ui/*`         | UI components (Card, Input, Button, Dialog, etc.)     |
| `@/hooks/use-tenant-store`  | Zustand store for tenant state management             |
| `@/types/business/tenant`   | Tenant type definitions                               |

---

### 3. `/workspace/property-management/[propertyId]/page.tsx` (Property Details)

**Purpose:**
Displays details for a specific property, fetched by propertyId.

**Props/State:**
| Name        | Type                | Description                                 |
|-------------|---------------------|---------------------------------------------|
| propertyId  | string              | Property ID from route params               |
| property    | Property \| undefined| Property data (fetched from store)          |

**Linked Files:**
| File                        | Purpose for This Page                                 |
|-----------------------------|------------------------------------------------------|
| `@/hooks/use-property-store`| Zustand store for property state management           |
| `@/types/business/property` | Property type definitions                             |

---

### 4. `/workspace/property-management/[propertyId]/units/page.tsx` (Units List)

**Purpose:**
Displays a list of units for a specific property.

**Props/State:**
| Name        | Type                | Description                                 |
|-------------|---------------------|---------------------------------------------|
| units       | Unit[]              | List of units (local state)                 |
| searchQuery | string              | Search input for filtering units            |
| statusFilter| string              | Filter for unit status                      |
| isDialogOpen| boolean             | State for add/edit unit dialog              |
| editingUnit | Unit \| null        | Currently editing unit (if any)             |

**Linked Files:**
| File                        | Purpose for This Page                                 |
|-----------------------------|------------------------------------------------------|
| `@/components/ui/*`         | UI components (Card, Input, Button, Dialog, etc.)     |
| `@/types/business/property` | Unit type definitions                                 |

---

### 5. `/workspace/property-management/[propertyId]/units/[unitId]/page.tsx` (Unit Details)

**Purpose:**
Displays details for a specific unit within a property.

**Props/State:**
| Name      | Type      | Description                                 |
|-----------|-----------|---------------------------------------------|
| unitId    | string    | Unit ID from route params                   |
| unit      | Unit      | Unit data (fetched from state or API)       |

**Linked Files:**
| File                        | Purpose for This Page                                 |
|-----------------------------|------------------------------------------------------|
| `@/types/business/property` | Unit type definitions                                 |

---

### 6. `/workspace/property-management/[propertyId]/blocks/page.tsx` (Blocks Management)

**Purpose:**
Displays and manages blocks within a property.

**Props/State:**
| Name        | Type        | Description                                 |
|-------------|-------------|---------------------------------------------|
| blocks      | Block[]     | List of blocks (local state)                |
| isDialogOpen| boolean     | State for add/edit block dialog             |
| editingBlock| Block|null  | Currently editing block (if any)            |

**Linked Files:**
| File                        | Purpose for This Page                                 |
|-----------------------------|------------------------------------------------------|
| `@/types/business/property` | Block type definitions                                 |

---

### 7. `/workspace/property-management/[propertyId]/planimetry/page.tsx` (Floor Plans)

**Purpose:**
Displays and manages floor plans for a property.

**Props/State:**
| Name            | Type      | Description                                 |
|-----------------|-----------|---------------------------------------------|
| floorPlans      | any[]     | List of floor plans (local state)           |
| selectedFile    | File|null | File selected for upload                    |
| showUploadForm  | boolean   | State for upload form                       |

**Linked Files:**
| File                        | Purpose for This Page                                 |
|-----------------------------|------------------------------------------------------|
| `@/types/business/property` | Planimetry type definitions                             |

---

### 8. `/workspace/property-management/[propertyId]/parking/page.tsx` (Parking Management)

**Purpose:**
Displays and manages parking spaces for a property.

**Props/State:**
| Name            | Type      | Description                                 |
|-----------------|-----------|---------------------------------------------|
| parkingSpaces   | any[]     | List of parking spaces (local state)        |
| isDialogOpen    | boolean   | State for add/edit parking dialog           |
| editingParking  | any|null  | Currently editing parking (if any)          |

**Linked Files:**
| File                        | Purpose for This Page                                 |
|-----------------------------|------------------------------------------------------|
| `@/types/business/property` | Parking type definitions                                 |

---

### 9. `/workspace/property-management/[propertyId]/tenants/page.tsx` (Property-Specific Tenants)

**Purpose:**
Displays and manages tenants for a specific property.

**Props/State:**
| Name         | Type        | Description                                 |
|--------------|-------------|---------------------------------------------|
| tenants      | Tenant[]    | List of tenants (local state)               |
| searchQuery  | string      | Search input for filtering tenants          |
| statusFilter | string      | Filter for tenant status                    |
| isDialogOpen | boolean     | State for add/edit tenant dialog            |
| editingTenant| Tenant|null | Currently editing tenant (if any)           |

**Linked Files:**
| File                        | Purpose for This Page                                 |
|-----------------------------|------------------------------------------------------|
| `@/hooks/use-tenant-store`  | Zustand store for tenant state management             |
| `@/types/business/tenant`   | Tenant type definitions                               |

---

### 10. `/workspace/property-management/[propertyId]/access-controls/page.tsx` (Access Control)

**Purpose:**
Displays and manages access control points for a property.

**Props/State:**
| Name            | Type      | Description                                 |
|-----------------|-----------|---------------------------------------------|
| accessPoints    | any[]     | List of access points (local state)         |
| isDialogOpen    | boolean   | State for add/edit access point dialog      |
| editingAccess   | any|null  | Currently editing access point (if any)     |

**Linked Files:**
| File                        | Purpose for This Page                                 |
|-----------------------------|------------------------------------------------------|
| `@/types/business/property` | Access control type definitions                         |

---

### 11. `/workspace/property-management/[propertyId]/settings/page.tsx` (Property Settings)

**Purpose:**
Displays and manages settings for a specific property.

**Props/State:**
| Name            | Type      | Description                                 |
|-----------------|-----------|---------------------------------------------|
| settings        | any       | Property settings (local state)             |

**Linked Files:**
| File                        | Purpose for This Page                                 |
|-----------------------------|------------------------------------------------------|
| `@/types/business/property` | Property settings type definitions                     |

---

### 12. `/workspace/property-management/[propertyId]/reports/page.tsx` (Property Reports)

**Purpose:**
Displays and generates reports for a property.

**Props/State:**
| Name            | Type      | Description                                 |
|-----------------|-----------|---------------------------------------------|
| selectedReport  | string|null| Currently selected report type              |

**Linked Files:**
| File                        | Purpose for This Page                                 |
|-----------------------------|------------------------------------------------------|
| `@/components/pdf/PropertyReportPDF` | PDF generation for property reports         |

---

### 13. `/workspace/property-management/[propertyId]/reports/PropertyReportPDF.tsx` (Property Report PDF)

**Purpose:**
Component for generating property report PDFs.

**Props:**
| Name            | Type      | Description                                 |
|-----------------|-----------|---------------------------------------------|
| maintenanceData | any       | Data for maintenance issues                  |
| ...             | ...       | Other report data props                     |

**Linked Files:**
| File                        | Purpose for This Page                                 |
|-----------------------------|------------------------------------------------------|
| `@/types/business/report`   | Report type definitions                                 | 

## Section 4: Visitor Management System (VMS) Pages

---

### 1. `/workspace/vms/layout.tsx` (VMS Layout)

**Purpose:**
Wraps all VMS pages in a layout with navigation and context provider.

**Props:**
| Name     | Type              | Description                  |
|----------|-------------------|------------------------------|
| children | React.ReactNode   | Nested VMS page content      |

**Linked Files:**
| File                        | Purpose for This Page                                 |
|-----------------------------|------------------------------------------------------|
| `@/context/vms-context`     | Provides VMS context (current view, etc.)             |
| `@/components/ui/command`   | Command palette for quick navigation                  |

---

### 2. `/workspace/vms/visitors/page.tsx` (Visitor Management)

**Purpose:**
Displays and manages visitors, including check-in/out, verification, and blacklisting.

**Props/State:**
| Name               | Type        | Description                                 |
|--------------------|-------------|---------------------------------------------|
| visitors           | Visitor[]   | List of visitors (from store)               |
| open               | boolean     | State for add/edit visitor dialog           |
| searchQuery        | string      | Search input for filtering visitors         |
| statusFilter       | string      | Filter for visitor status                   |
| currentPage        | number      | Current page for pagination                 |
| verifyingVisitor   | Visitor|null| Visitor being verified                      |
| verificationCode   | string      | Code for visitor verification               |
| verificationDialogOpen | boolean | State for verification dialog               |
| editingVisitor     | Visitor|null| Currently editing visitor (if any)          |

**Linked Files:**
| File                        | Purpose for This Page                                 |
|-----------------------------|------------------------------------------------------|
| `@/hooks/use-visitor-store` | Zustand store for visitor state management            |
| `@/lib/validations/visitor` | Zod schema for visitor validation                     |
| `@/components/ui/*`         | UI components (Table, Dialog, Input, etc.)            |

---

### 3. `/workspace/vms/passes/page.tsx` (Pass Management)

**Purpose:**
Displays and manages visitor passes, including creation, status updates, and QR code generation.

**Props/State:**
| Name               | Type        | Description                                 |
|--------------------|-------------|---------------------------------------------|
| passes             | Pass[]      | List of passes (from store)                 |
| visitors           | Visitor[]   | List of visitors (from store)               |
| open               | boolean     | State for add/edit pass dialog              |
| qrDialogOpen       | boolean     | State for QR code dialog                    |
| searchQuery        | string      | Search input for filtering passes           |
| statusFilter       | string      | Filter for pass status                      |
| currentPage        | number      | Current page for pagination                 |
| editingPass        | Pass|null   | Currently editing pass (if any)             |

**Linked Files:**
| File                        | Purpose for This Page                                 |
|-----------------------------|------------------------------------------------------|
| `@/hooks/use-visitor-store` | Zustand store for visitor/pass state management       |
| `@/lib/validations/vms`     | Zod schema for pass validation                        |
| `qrcode.react`              | QR code generation for passes                         |
| `@/components/ui/*`         | UI components (Table, Dialog, Input, etc.)            |

---

### 4. `/workspace/vms/settings/page.tsx` (VMS Settings)

**Purpose:**
Displays and manages VMS settings (e.g., auto-expire passes, notifications, blacklist, etc.).

**Props/State:**
| Name               | Type        | Description                                 |
|--------------------|-------------|---------------------------------------------|
| settings           | VMSSettings | VMS settings (local state or from store)    |
| isSaving           | boolean     | State for saving settings                   |

**Linked Files:**
| File                        | Purpose for This Page                                 |
|-----------------------------|------------------------------------------------------|
| `@/lib/validations/vms`     | Zod schema for VMS settings validation                |
| `@/components/ui/*`         | UI components (Switch, Input, Button, etc.)           | 

## Section 5: Worker Management System

The Worker Management System provides comprehensive worker administration, scheduling, and assignment capabilities using a centralized Zustand store.

### 5.1 Worker Management Overview (`/workspace/workers/addworker/page.tsx`)

**Purpose**: Main worker management interface with CRUD operations, filtering, and statistics.

**Store Integration**:
```typescript
const {
  workers,
  isLoading,
  addWorker,
  updateWorker,
  deleteWorker,
  getWorker,
} = useWorkerStore();
```

**Key Features**:
- **Worker CRUD**: Add, edit, delete workers with full validation
- **Real-time Statistics**: Total workers, active workers, on-duty workers, expiring licenses
- **Advanced Filtering**: Search by name, ID, email; filter by status
- **Pagination**: Efficient handling of large worker lists
- **Form Validation**: Comprehensive Zod schema validation

**State Management**:
- Uses centralized `useWorkerStore` for all worker data
- Local UI state for dialogs, search, pagination
- Real-time computed statistics from store data

### 5.2 Scheduling System (`/workspace/workers/schedules/page.tsx`)

**Purpose**: Advanced scheduling interface with shift management and worker assignments.

**Store Integration**:
```typescript
const {
  shifts,
  schedules,
  workers,
  selectedDate,
  scheduleStats,
  addShift,
  updateShift,
  deleteShift,
  assignWorkerToShift,
  removeWorkerFromShift,
  checkWorkerAvailability,
  checkShiftCapacity,
  detectConflicts,
} = useWorkerStore();
```

**Key Features**:
- **Shift Management**: Create, edit, delete shifts with time configurations
- **Worker Assignment**: Assign/remove workers with conflict detection
- **Capacity Management**: Real-time capacity checking and validation
- **Conflict Detection**: Prevents double-booking and scheduling conflicts
- **Statistics Dashboard**: Schedule completion rates and attendance tracking

**Advanced Scheduling Logic**:
- **Availability Checking**: `checkWorkerAvailability(workerId, date, shiftId)`
- **Capacity Validation**: `checkShiftCapacity(shiftId, date)`
- **Conflict Detection**: `detectConflicts(workerId, date, shiftId)`
- **Bulk Operations**: `bulkAssignWorkers()`, `bulkRemoveWorkers()`

### 5.3 Worker Assignment Dialog (`/workspace/workers/schedules/components/WorkerAssignmentDialog.tsx`)

**Purpose**: Advanced worker assignment interface with filtering and conflict detection.

**Store Integration**:
```typescript
const {
  workers,
  selectedDate,
  checkWorkerAvailability,
  detectConflicts,
} = useWorkerStore();
```

**Key Features**:
- **Real-time Filtering**: Search, department, role filtering
- **Availability Display**: Shows only available workers for selected date
- **Conflict Detection**: Visual indicators for scheduling conflicts
- **Virtual Scrolling**: Efficient rendering of large worker lists
- **Capacity Management**: Enforces maximum worker limits

**Advanced UI Features**:
- **Virtual Scrolling**: Uses `@tanstack/react-virtual` for performance
- **Debounced Search**: Optimized search with 300ms debounce
- **Tab Interface**: Available workers vs selected workers
- **Conflict Badges**: Visual indicators for scheduling conflicts

### 5.4 State Management Architecture

**Store Structure** (`src/hooks/use-worker-store.ts`):

```typescript
interface SchedulingState {
  // Core entities
  workers: Worker[];
  shifts: Shift[];
  schedules: WorkerSchedule[];
  calendars: Calendar[];
  
  // UI state
  selectedCalendar: Calendar | null;
  selectedDate: Date;
  selectedShift: Shift | null;
  
  // Computed data
  availableWorkers: Worker[];
  assignedWorkers: Worker[];
  unassignedWorkers: Worker[];
  shiftConflicts: WorkerSchedule[];
  scheduleStats: ScheduleStats;
}
```

**Key Actions**:
- **Worker Management**: `addWorker()`, `updateWorker()`, `deleteWorker()`
- **Shift Management**: `addShift()`, `updateShift()`, `deleteShift()`
- **Assignment Management**: `assignWorkerToShift()`, `removeWorkerFromShift()`
- **Conflict Detection**: `checkWorkerAvailability()`, `detectConflicts()`
- **Computed Data**: `updateComputedData()`, `calculateScheduleStats()`

**Performance Optimizations**:
- **Computed Data**: Pre-calculated available/assigned workers
- **Conflict Caching**: Efficient conflict detection algorithms
- **Virtual Scrolling**: Handles large datasets efficiently
- **Debounced Updates**: Prevents excessive re-renders

### 5.5 Data Flow

**Worker Management Flow**:
1. **Add Worker**: Form → Validation → Store Action → UI Update
2. **Edit Worker**: Select → Load Data → Form → Store Action → UI Update
3. **Delete Worker**: Confirm → Store Action → UI Update
4. **Search/Filter**: Input → Local State → Computed Filter → UI Update

**Scheduling Flow**:
1. **Create Shift**: Form → Validation → Store Action → UI Update
2. **Assign Workers**: Select Workers → Conflict Check → Store Action → UI Update
3. **Remove Workers**: Select → Store Action → UI Update
4. **View Schedules**: Date Selection → Store Query → UI Update

**Conflict Resolution**:
1. **Availability Check**: Worker ID + Date + Shift → Boolean
2. **Capacity Check**: Shift ID + Date → Current/Max Capacity
3. **Conflict Detection**: Worker ID + Date + Shift → Conflict List
4. **Assignment Validation**: Pre-assignment validation with error handling

### 5.6 Type Safety

**Worker Types** (`src/types/business/worker.ts`):
```typescript
export interface Worker extends BaseEntity {
  propertyId: string;
  workerId: string;
  fullName: string;
  email: string;
  phone: string;
  workerType: 'Cleaner' | 'Gardener' | 'Maintenance' | 'Security' | 'Other';
  shift: 'Morning' | 'Afternoon' | 'Night' | 'Flexible';
  status: Status;
  // ... additional fields
}

export interface Shift extends BaseEntity {
  name: string;
  startTime: string;
  endTime: string;
  workersRequired: number;
  workersAssigned: number;
  // ... day-specific schedules
}

export interface WorkerSchedule extends BaseEntity {
  workerId: string;
  shiftId: string;
  date: Date;
  status: 'scheduled' | 'completed' | 'absent' | 'late';
}
```

**Form Validation**:
- **Worker Form**: Comprehensive Zod schema with all required fields
- **Shift Form**: Time validation, capacity requirements
- **Assignment Validation**: Conflict detection, capacity checking

### 5.7 Performance Considerations

**Optimizations Implemented**:
- **Virtual Scrolling**: Efficient rendering of large worker lists
- **Computed Data**: Pre-calculated statistics and filtered lists
- **Debounced Search**: Prevents excessive API calls during typing
- **Conflict Caching**: Efficient conflict detection algorithms
- **Pagination**: Handles large datasets without performance issues

**Memory Management**:
- **Store Cleanup**: Automatic cleanup of computed data
- **Component Unmounting**: Proper cleanup of subscriptions
- **Virtual Scrolling**: Only renders visible items

### 5.8 New Scheduling System Components

**Recently Added Components**:

#### 5.8.1 Validation System (`src/lib/validations/worker.ts`)
**Purpose**: Comprehensive validation schemas for all scheduling entities

**Key Schemas**:
- `workerSchema` - Complete worker validation with all fields
- `workerScheduleSchema` - Schedule assignment validation
- `shiftSchema` - Shift configuration with day-specific schedules
- `calendarSchema` - Calendar management validation
- `scheduleAssignmentSchema` - Assignment validation
- `scheduleConflictSchema` - Conflict detection validation

**Features**:
- **Type Safety**: Full TypeScript support with Zod inference
- **Comprehensive Validation**: All required fields and business rules
- **Error Messages**: User-friendly validation error messages
- **Nested Validation**: Complex object validation (nextOfKin, day schedules)

#### 5.8.2 Advanced Scheduling Types (`src/types/business/scheduling.ts`)
**Purpose**: Advanced scheduling functionality for templates, reports, and analytics

**Key Types**:
- `ScheduleTemplate` - Reusable schedule templates
- `ScheduleRequest` - Schedule change requests with approval workflow
- `ScheduleSwap` - Worker shift swap requests
- `ScheduleOvertime` - Overtime tracking and approval
- `ScheduleReport` - Automated scheduling reports
- `ScheduleAnalytics` - Comprehensive scheduling analytics
- `ScheduleSettings` - System-wide scheduling configuration

**Advanced Features**:
- **Recurrence Patterns**: Daily, weekly, monthly, yearly schedules
- **Approval Workflows**: Request, approve, reject scheduling changes
- **Analytics**: Utilization rates, completion rates, attendance tracking
- **Notifications**: Real-time scheduling notifications
- **Audit Logging**: Complete audit trail for all scheduling actions

#### 5.8.3 Worker Service (`src/services/business/workerService.ts`)
**Purpose**: Centralized API service for all worker and scheduling operations

**Core Operations**:
- **Worker Management**: CRUD operations for workers
- **Schedule Management**: Assignment, conflict detection, statistics
- **Shift Management**: Shift creation, updates, capacity management
- **Calendar Management**: Calendar creation and management
- **Bulk Operations**: Mass assignments and updates
- **Export Operations**: Schedule exports in multiple formats

**Advanced Features**:
- **Conflict Detection**: Server-side conflict checking
- **Capacity Management**: Real-time capacity validation
- **Statistics**: Comprehensive scheduling analytics
- **Bulk Operations**: Efficient mass operations
- **Export Support**: CSV, Excel, PDF exports

#### 5.8.4 Enhanced Type System Integration

**Updated Exports**:
- `src/types/business/index.ts` - Added scheduling types export
- `src/services/index.ts` - Added worker service export
- `src/lib/validations/` - Added worker validation schemas

**Type Relationships**:
```typescript
// Core scheduling entities
Worker → WorkerSchedule → Shift → Calendar

// Advanced scheduling features
ScheduleTemplate → RecurrencePattern
ScheduleRequest → Approval Workflow
ScheduleReport → Analytics → Export
ScheduleSettings → System Configuration
```

### 5.9 Future Enhancements

**Planned Features**:
- **Real API Integration**: Replace mock data with actual API calls
- **Bulk Operations**: Mass worker assignment/removal
- **Advanced Conflicts**: Complex conflict resolution algorithms
- **Calendar Integration**: Full calendar view with drag-and-drop
- **Reporting**: Advanced scheduling reports and analytics
- **Notifications**: Real-time scheduling notifications
- **Mobile Support**: Responsive design for mobile devices

**API Integration Points**:
- **Worker Endpoints**: CRUD operations for workers
- **Shift Endpoints**: CRUD operations for shifts
- **Schedule Endpoints**: Assignment and scheduling operations
- **Conflict Endpoints**: Server-side conflict detection
- **Statistics Endpoints**: Real-time statistics and analytics
- **Advanced Scheduling Endpoints**: Templates, reports, analytics, optimization

## Section 6: Patrol Management System Pages

---

### 1. `/workspace/patrols/page.tsx` (Patrol Dashboard)

**Purpose:**
Main dashboard for patrols, including QR scanning, camera preview, and patrol data entry.

**Props/State:**
| Name           | Type                    | Description                                 |
|----------------|-------------------------|---------------------------------------------|
| patrolData     | PatrolData              | Data for current patrol (local state)       |
| showScanner    | boolean                 | State for showing QR scanner                |
| showCamera     | boolean                 | State for showing camera preview            |
| qrScanner      | Ref<Html5Qrcode|null>   | Ref for QR scanner instance                 |
| videoRef       | Ref<HTMLVideoElement|null>| Ref for video element                      |
| streamRef      | Ref<MediaStream|null>   | Ref for camera stream                       |

**Linked Files:**
| File                        | Purpose for This Page                                 |
|-----------------------------|------------------------------------------------------|
| `html5-qrcode`              | QR code scanning for patrols                          |
| `@/components/ui/*`         | UI components (Button, Dialog, etc.)                  |

---

### 2. `/workspace/patrols/complete-rounds/page.tsx` (Complete Rounds)

**Purpose:**
Displays a list of completed and in-progress patrol rounds, allows PDF report generation.

**Props/State:**
| Name               | Type                    | Description                                 |
|--------------------|-------------------------|---------------------------------------------|
| searchQuery        | string                  | Search input for filtering rounds           |
| statusFilter       | string                  | Filter for round status                     |
| locationFilter     | string                  | Filter for round location                   |
| selectedRound      | CompleteRound|null      | Currently selected round                    |
| showConfirmDialog  | boolean                 | State for confirmation dialog               |
| isGeneratingPDF    | boolean                 | State for PDF generation                    |
| downloadingReport  | string|null             | ID of report being downloaded               |

**Linked Files:**
| File                        | Purpose for This Page                                 |
|-----------------------------|------------------------------------------------------|
| `@/components/pdf/PatrolReport` | PDF generation for patrol rounds                |
| `react-pdf/renderer`       | PDF rendering and download                           |
| `@/components/ui/*`         | UI components (Table, Dialog, etc.)                  |

---

### 3. `/workspace/patrols/patrol-reports/page.tsx` (Patrol Reports)

**Purpose:**
Displays a list of patrol reports, allows filtering and viewing details.

**Props/State:**
| Name               | Type                    | Description                                 |
|--------------------|-------------------------|---------------------------------------------|
| reports            | PatrolReport[]          | List of patrol reports (local state)        |
| searchQuery        | string                  | Search input for filtering reports          |
| dateFilter         | string                  | Filter for report date                      |
| officerFilter      | string                  | Filter for officer name                     |
| selectedReport     | PatrolReport|null       | Currently selected report                   |

**Linked Files:**
| File                        | Purpose for This Page                                 |
|-----------------------------|------------------------------------------------------|
| `@/components/ui/*`         | UI components (Table, Dialog, etc.)                  | 

## 7. Studio System (Design Tools)

The Studio System provides advanced design tools for creating forms, reports, and briefs. This section covers the form builder and report designer components.

### 7.1 Studio Layout (`/workspace/studio/layout.tsx`)

**Purpose**: Provides a consistent layout wrapper for all studio tools with a clean, focused design environment.

**Props**:
- `children: React.ReactNode` - Studio page content

**Linked Files**:
- All studio subpages inherit this layout
- Provides container styling and responsive design

**Data Flow**:
- Simple layout wrapper with no state management
- Uses flexbox for responsive design
- Provides consistent padding and container styling

### 7.2 Form Builder System

#### 7.2.1 Forms Overview (`/workspace/studio/create-form/forms/page.tsx`)

**Purpose**: Displays a grid of created forms with search, filtering, and management capabilities.

**Props**: None (uses internal state)

**State Management**:
```typescript
interface FormCard {
  id: string;
  name: string;
  createdDate: string;
  status: 'active' | 'inactive';
  lastModified: string;
  usageCount: number;
  tags: string[];
}
```

**Key Features**:
- Search functionality with real-time filtering
- Form status management (active/inactive)
- Usage statistics tracking
- Tag-based organization
- Preview and edit actions for each form

**Data Flow**:
- Loads mock form data (replace with API calls)
- Filters forms based on search query
- Handles navigation to create, preview, and edit forms

**Linked Files**:
- `src/components/ui/button.tsx` - Action buttons
- `src/components/ui/card.tsx` - Form cards
- `src/components/ui/input.tsx` - Search input

#### 7.2.2 Form Builder (`/workspace/studio/create-form/new/page.tsx`)

**Purpose**: Advanced drag-and-drop form builder with field configuration and preview capabilities.

**Props**: None (uses internal state)

**State Management**:
```typescript
interface FormField {
  id: string;
  type: string;
  label: string;
  required: boolean;
  placeholder?: string;
  options?: string[];
  validation?: {
    min?: number;
    max?: number;
    pattern?: string;
  };
  tooltip?: string;
  defaultValue?: string;
  buttonType?: 'submit' | 'reset' | 'button';
}
```

**Key Features**:
- Drag-and-drop field reordering
- 12 field types (text, number, email, phone, date, textarea, dropdown, radio, checkbox, file, signature, submit)
- Field settings panel with validation rules
- Real-time form preview
- Form publishing with API integration
- Field validation and error handling

**Data Flow**:
- Manages form fields array with drag-and-drop reordering
- Updates field properties through settings panel
- Handles form publishing to API
- Provides real-time preview rendering

**Linked Files**:
- `src/components/forms/FieldSettingsPanel.tsx` - Field configuration
- `@hello-pangea/dnd` - Drag and drop functionality
- `src/components/ui/use-toast.ts` - Toast notifications
- `src/components/ui/select.tsx` - Dropdown components

#### 7.2.3 Form Preview (`/workspace/studio/create-form/[id]/preview/page.tsx`)

**Purpose**: Displays a functional preview of the created form with data collection capabilities.

**Props**: None (uses mock data)

**State Management**:
```typescript
interface FormData {
  id: string;
  title: string;
  description?: string;
  fields: FormField[];
}

type FormFieldValue = string | number | string[];
```

**Key Features**:
- Functional form rendering with all field types
- Form data collection and validation
- Submit handling with API integration
- Responsive design for all field types
- Date picker integration

**Data Flow**:
- Loads form configuration from mock data
- Collects form data in real-time
- Validates required fields
- Submits data to API endpoint

**Linked Files**:
- `src/components/ui/date-picker.tsx` - Date selection
- `src/components/ui/textarea.tsx` - Multi-line text
- `src/components/ui/select.tsx` - Dropdown fields

#### 7.2.4 Form Edit (`/workspace/studio/create-form/[id]/edit/page.tsx`)

**Purpose**: Allows editing of existing forms with the same builder interface.

**Props**: None (uses URL parameter for form ID)

**State Management**: Similar to form builder with pre-loaded form data

**Key Features**:
- Loads existing form configuration
- Same builder interface as new form creation
- Save and update functionality
- Version control and change tracking

**Data Flow**:
- Fetches form data by ID from API
- Populates builder with existing configuration
- Handles updates and saves

### 7.3 Report Designer System

#### 7.3.1 Reports Overview (`/workspace/studio/design-reports/page.tsx`)

**Purpose**: Manages saved reports and briefs with search, pagination, and organization features.

**Props**: None (uses internal state)

**State Management**:
```typescript
// Mock data structures
const savedReports = [
  { id: number, name: string, description: string, date: string }
];

const savedBriefs = [
  { id: number, name: string, description: string, date: string }
];
```

**Key Features**:
- Tabbed interface for reports and briefs
- Search functionality for both types
- Pagination with configurable items per page
- Create new report/brief actions
- View and edit existing items

**Data Flow**:
- Loads mock report and brief data
- Filters based on search queries
- Handles pagination calculations
- Navigates to create pages

**Linked Files**:
- `src/components/ui/tabs.tsx` - Tab interface
- `src/components/ui/pagination.tsx` - Pagination controls
- `src/components/ui/card.tsx` - Report cards

#### 7.3.2 Report Builder (`/workspace/studio/design-reports/create/page.tsx`)

**Purpose**: Advanced report builder with table selection, query building, and dashboard creation capabilities.

**Props**: None (uses internal state)

**State Management**:
```typescript
interface DashboardItem {
  i: string;
  x: number;
  y: number;
  w: number;
  h: number;
  config: ChartConfig;
  data: TableRow[];
  columns?: string[];
}

interface FilterConfig {
  column: string;
  operator: "=" | "!=" | ">" | "<" | "LIKE";
  value: string;
}

interface CalculatedField {
  name: string;
  formula: string;
  type: 'number' | 'string' | 'date';
}
```

**Key Features**:
- Table selection and column filtering
- Advanced query builder with filters, joins, and aggregations
- Calculated fields and conditional formatting
- Chart builder integration
- Responsive grid layout for dashboard widgets
- Data preview and export capabilities

**Data Flow**:
- Manages table selection and column filtering
- Builds complex queries with multiple conditions
- Generates sample data for preview
- Handles chart creation and widget management
- Saves dashboard configurations

**Linked Files**:
- `src/components/charts/ChartBuilderDialog.tsx` - Chart creation
- `src/components/charts/DashboardWidget.tsx` - Widget components
- `react-grid-layout` - Dashboard layout
- `src/app/workspace/studio/design-reports/sampleData.ts` - Sample data

#### 7.3.3 Brief Creator (`/workspace/studio/design-reports/briefs/create/page.tsx`)

**Purpose**: Creates executive briefs with drag-and-drop sections, charts, and PDF export capabilities.

**Props**: None (uses internal state)

**State Management**:
```typescript
interface Section {
  id: string;
  type: 'chart' | 'text';
  title: string;
  content: string;
  chartData?: ChartConfig;
  x: number;
  y: number;
  w: number;
  h: number;
}

interface ChartWidget {
  id: string;
  title: string;
  type: string;
  data: ChartConfig;
}
```

**Key Features**:
- Drag-and-drop section management
- Text and chart section types
- Real-time chart rendering with ECharts
- PDF export functionality
- Responsive grid layout
- Section editing and content management

**Data Flow**:
- Manages sections array with drag-and-drop
- Handles chart data configuration
- Renders charts with ECharts library
- Exports to PDF using jsPDF and html2canvas

**Linked Files**:
- `src/app/workspace/studio/design-reports/briefs/create/components/GridLayoutWrapper.tsx` - Grid layout
- `react-dnd` - Drag and drop functionality
- `echarts-for-react` - Chart rendering
- `jspdf` and `html2canvas` - PDF export

### 7.4 Studio System Data Flow

**State Management**:
- Uses Zustand stores for complex state management
- `useReportDesignerStore` for report building state
- Local component state for form builders
- Mock data for development (replace with API calls)

**Key Patterns**:
- Drag-and-drop interfaces for intuitive design
- Real-time preview capabilities
- Modular component architecture
- Responsive design for all screen sizes
- Export functionality (PDF, data formats)

**Integration Points**:
- Chart components from `src/components/charts/`
- UI components from `src/components/ui/`
- Form validation from `src/lib/validations/`
- API services from `src/services/`

**File Organization**:
- Form builder: `/workspace/studio/create-form/`
- Report designer: `/workspace/studio/design-reports/`
- Shared components: `src/components/charts/`
- Sample data: `src/app/workspace/studio/design-reports/sampleData.ts` 

## 8. Tenant Management System

The Tenant Management System provides comprehensive tenant information and management capabilities.

### 8.1 Tenant Details (`/workspace/tenants/page.tsx`)

**Purpose**: Displays detailed tenant information with contact details, lease information, payment status, and management actions.

**Props**: None (uses mock data)

**State Management**:
```typescript
interface Payment {
  id: string;
  date: Date;
  amount: number;
  status: 'paid' | 'pending' | 'failed';
  description: string;
}

// Uses Tenant type from @/types/business
const sampleTenant: Tenant = {
  id: '1',
  propertyId: 'PROP-001',
  unitId: 'UNIT-101',
  name: 'John Doe',
  email: 'john@example.com',
  phone: '123-456-7890',
  idNumber: 'ID12345',
  status: 'active',
  type: 'Individual',
  leaseStart: new Date('2024-01-01'),
  leaseEnd: new Date('2024-12-31'),
  rent: 1500,
  deposit: 1500,
  paymentMethod: 'Bank Transfer',
  createdAt: new Date('2024-01-01'),
  updatedAt: new Date('2024-01-01'),
};
```

**Key Features**:
- Tenant status badges (active, pending, terminated, inactive, suspended)
- Payment status tracking with visual indicators
- Lease information display with expiry countdown
- Contact information management
- Action buttons for lease viewing and payment recording
- Responsive card layout for key metrics

**Data Flow**:
- Loads tenant data from mock sample (replace with API)
- Calculates days until lease expiry
- Formats dates and currency values
- Handles status badge rendering

**Linked Files**:
- `src/types/business/tenant.ts` - Tenant type definitions
- `src/components/ui/badge.tsx` - Status badges
- `src/components/ui/card.tsx` - Information cards
- `date-fns` - Date formatting utilities

## 9. Settings System

The Settings System provides comprehensive configuration options for company settings, theme customization, and system preferences.

### 9.1 Settings Layout (`/workspace/settings/layout.tsx`)

**Purpose**: Provides a consistent layout wrapper for all settings pages with clean, organized design.

**Props**:
- `children: React.ReactNode` - Settings page content

**Linked Files**:
- All settings subpages inherit this layout
- Provides container styling and responsive design

**Data Flow**:
- Simple layout wrapper with no state management
- Uses flexbox for responsive design
- Provides consistent padding and container styling

### 9.2 Company Settings (`/workspace/settings/company/page.tsx`)

**Purpose**: Manages company information, logo upload, and invoice details configuration.

**Props**: None (uses internal state)

**State Management**:
```typescript
const [logo, setLogo] = useState<string | null>(null);
const [logoFile, setLogoFile] = useState<File | null>(null);
const [sameAsCompanyAddress, setSameAsCompanyAddress] = useState(false);
```

**Key Features**:
- Company logo upload with preview and removal
- Company information management (name, address, contact details)
- Invoice details configuration (tax ID, billing information)
- Tabbed interface for general and invoice settings
- File upload validation and requirements display
- Country selection dropdown

**Data Flow**:
- Handles logo file upload and preview
- Manages form state for company information
- Validates file uploads (size, format, dimensions)
- Saves settings to API (to be implemented)

**Linked Files**:
- `src/components/ui/tabs.tsx` - Tab interface
- `src/components/ui/input.tsx` - Form inputs
- `src/components/ui/select.tsx` - Country dropdown
- `next/image` - Logo image handling

### 9.3 Theme Settings (`/workspace/settings/theme/page.tsx`)

**Purpose**: Provides theme customization with color picker, mode selection, and real-time preview.

**Props**: None (uses internal state and theme context)

**State Management**:
```typescript
const { theme, setTheme } = useTheme();
const [primaryColor, setPrimaryColor] = useState("#000000");
const [secondaryColor, setSecondaryColor] = useState("#ffffff");
const [isSaving, setIsSaving] = useState(false);
```

**Key Features**:
- Theme mode selection (light, dark, system)
- Color picker for primary and secondary colors
- Theme presets (Default, Blue, Forest, Ocean, Green, Purple)
- Real-time theme preview
- Save and reset functionality
- Toast notifications for user feedback

**Data Flow**:
- Integrates with `next-themes` for theme management
- Updates colors in real-time
- Saves theme settings to API
- Provides reset to default functionality

**Linked Files**:
- `src/components/theme/ColorPicker.tsx` - Color selection
- `src/components/theme/ThemePreview.tsx` - Theme preview
- `next-themes` - Theme management
- `src/components/ui/use-toast.ts` - Toast notifications

### 9.4 Other Settings Pages

The settings system includes additional specialized pages:

#### 9.4.1 Security Settings (`/workspace/settings/security/page.tsx`)
- Password policies and requirements
- Two-factor authentication setup
- Session management
- Access control settings

#### 9.4.2 Notifications Settings (`/workspace/settings/notifications/page.tsx`)
- Email notification preferences
- Push notification settings
- Alert frequency configuration
- Channel-specific settings

#### 9.4.3 Data Settings (`/workspace/settings/data/page.tsx`)
- Data export and import options
- Backup configuration
- Data retention policies
- Privacy settings

#### 9.4.4 Regional Settings (`/workspace/settings/regional/page.tsx`)
- Timezone configuration
- Date and time formats
- Currency settings
- Language preferences

#### 9.4.5 Payment Settings (`/workspace/settings/payments/page.tsx`)
- Payment gateway configuration
- Billing cycle settings
- Tax configuration
- Invoice templates

#### 9.4.6 Reports Settings (`/workspace/settings/reports/page.tsx`)
- Report scheduling
- Export formats
- Delivery preferences
- Template management

#### 9.4.7 Help Settings (`/workspace/settings/help/page.tsx`)
- Documentation access
- Support contact information
- Tutorial and onboarding
- FAQ management

### 9.5 Settings System Data Flow

**State Management**:
- Uses React state for form management
- Integrates with theme context for theme settings
- Toast notifications for user feedback
- API integration for settings persistence

**Key Patterns**:
- Tabbed interfaces for organized settings
- Form validation and error handling
- Real-time preview capabilities
- File upload with validation
- Responsive design for all screen sizes

**Integration Points**:
- Theme provider for theme management
- API services for settings persistence
- File upload services for logo management
- Toast system for user feedback

**File Organization**:
- Settings pages: `/workspace/settings/`
- Theme components: `src/components/theme/`
- UI components: `src/components/ui/`
- API services: `src/services/`

## 10. Profile Management

### 10.1 User Profile (`/workspace/profile/page.tsx`)

**Purpose**: Allows users to view and edit their personal profile information, preferences, and account settings.

**Props**: None (uses auth context)

**State Management**:
- Integrates with auth context for user data
- Local state for form management
- File upload state for avatar

**Key Features**:
- Personal information editing
- Avatar upload and management
- Password change functionality
- Account preferences
- Notification settings
- Security settings

**Data Flow**:
- Loads user data from auth context
- Handles form submissions to API
- Manages file uploads for avatar
- Updates user session on changes

**Linked Files**:
- `src/context/auth-context.tsx` - User authentication
- `src/components/ui/avatar.tsx` - Avatar component
- `src/components/forms/password-input.tsx` - Password fields
- `src/lib/validations/auth.ts` - Form validation

## 11. Workspace System Overview

### 11.1 Core Architecture

**Layout Structure**:
- Main workspace layout: `/workspace/layout.tsx`
- Specialized layouts for each system (settings, studio, etc.)
- Consistent navigation and sidebar integration

**State Management Patterns**:
- Zustand stores for complex state (properties, tenants, visitors, workers)
- React context for authentication and global state
- Local component state for form management
- API integration for data persistence

**Navigation Flow**:
- Dashboard as central hub
- Property management as core business logic
- User management for administrative functions
- Settings for system configuration
- Studio for design tools

### 11.2 Data Flow Patterns

**Authentication Flow**:
- Auth context provides user data throughout workspace
- Protected routes with authentication checks
- Role-based access control for different sections

**State Management Flow**:
- Zustand stores for business entities
- Local state for UI interactions
- API services for data persistence
- Real-time updates where applicable

**Form Handling**:
- Custom hooks for form validation
- Zod schemas for type-safe validation
- Toast notifications for user feedback
- Error handling and recovery

### 11.3 Integration Points

**External Libraries**:
- `@hello-pangea/dnd` - Drag and drop functionality
- `react-grid-layout` - Dashboard layouts
- `echarts-for-react` - Chart rendering
- `date-fns` - Date manipulation
- `next-themes` - Theme management

**Internal Components**:
- UI components from `src/components/ui/`
- Business components from `src/components/`
- Form components and validation
- Chart and visualization components

**API Integration**:
- Services from `src/services/`
- Type-safe API calls
- Error handling and retry logic
- Real-time updates where needed

### 11.4 File Organization

**Page Structure**:
- `/workspace/` - Main workspace pages
- `/workspace/settings/` - System configuration
- `/workspace/studio/` - Design tools
- `/workspace/property-management/` - Core business logic
- `/workspace/users/` - User management
- `/workspace/vms/` - Visitor management
- `/workspace/workers/` - Worker management
- `/workspace/patrols/` - Patrol management

**Component Organization**:
- `src/components/ui/` - Reusable UI components
- `src/components/charts/` - Visualization components
- `src/components/forms/` - Form-specific components
- `src/components/theme/` - Theme-related components

**Type Definitions**:
- `src/types/business/` - Business entity types
- `src/types/auth/` - Authentication types
- `src/types/ui/` - UI component types
- `src/types/core/` - Core system types

This completes the comprehensive documentation of all workspace pages, providing detailed information about data flow, props, linked files, and system architecture for the entire Enxero Platform workspace system. 