# ENXERO SYSTEMS

A modern, responsive Management System (VMS) built with Next.js, TypeScript, and Tailwind CSS. This application provides a comprehensive dashboard for managing visitors, employees, access control, and various administrative functions.

## Features

### Dashboard Modules

- **Visitor Management**

  - Real-time visitor tracking
  - Visitor registration and check-in/out
  - Visitor history and status monitoring
  - Company and purpose tracking

- **Access Control**

  - Access point management
  - Authorization levels
  - Real-time access monitoring
  - Security event logging

- **Employee Management**

  - Employee directory
  - Role-based access control
  - Department organization
  - Status tracking

- **Worker Scheduling System** 🆕

  - Advanced worker scheduling with conflict detection
  - Shift management with capacity control
  - Real-time availability checking
  - Bulk worker assignment operations
  - Centralized Zustand store architecture
  - Virtual scrolling for large datasets
  - Comprehensive type safety with TypeScript
  - Advanced scheduling types and validation schemas
  - Worker service for API integration
  - Template-based scheduling and analytics

- **Payroll Management**

  - Payslip generation
  - Salary management
  - Payment history
  - Deduction tracking

- **Accounting**
  - Invoice management
  - Expense tracking
  - Financial reporting
  - Tax management

### Core Features

- **Data Tables**

  - Built-in pagination
  - Row numbering
  - Custom cell rendering
  - Responsive design
  - Sortable columns
  - Flexible data display

- **User Interface**
  - Modern, clean design
  - Responsive layout
  - Dark/Light mode support
  - Interactive components
  - Consistent styling

## Technical Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn/ui
- **Icons**: Lucide Icons
- **State Management**: React Hooks + Zustand (Worker Scheduling)
- **Form Management**: React Hook Form + Zod validation

## Recent Improvements

### Worker Scheduling System Migration ✅

The Worker Scheduling System has been completely migrated to a centralized Zustand store architecture, providing:

- **Centralized State Management**: All scheduling data in one place
- **Advanced Conflict Detection**: Prevents double-booking and scheduling conflicts
- **Real-time Updates**: Instant feedback for all operations
- **Performance Optimizations**: Virtual scrolling, computed data, debounced updates
- **Type Safety**: Full TypeScript support with proper interfaces
- **Developer Experience**: DevTools integration, comprehensive error handling

**Key Features**:
- Worker CRUD operations with validation
- Shift management with time configurations
- Real-time capacity checking and conflict detection
- Bulk worker assignment/removal operations
- Advanced filtering and search capabilities
- Statistics dashboard with completion rates
- Advanced scheduling types for templates and analytics
- Comprehensive validation schemas for all entities
- Worker service ready for API integration

**Documentation**: See `docs/WORKER_SCHEDULING_MIGRATION_SUMMARY.md` for detailed migration information.

## Project Structure

```
client/
├── src/
│   ├── app/
│   │   ├── dashboard/         # Dashboard pages
│   │   │   ├── accounting/    # Accounting related pages
│   │   │   ├── payroll/      # Payroll management
│   │   │   ├── settings/     # System settings
│   │   │   ├── users/        # User management
│   │   │   ├── workers/      # Worker management & scheduling 🆕
│   │   │   └── vcs/         # Visitor control system
│   │   └── layout.tsx        # Root layout
│   ├── components/
│   │   ├── ui/              # Reusable UI components
│   │   │   ├── data-table.tsx   # Generic table component
│   │   │   ├── pagination.tsx   # Table pagination
│   │   │   └── ...             # Other UI components
│   │   └── ...               # Other components
│   ├── hooks/                # Custom hooks including Zustand stores 🆕
│   │   └── use-worker-store.ts  # Worker scheduling store
│   ├── types/                # TypeScript type definitions
│   │   └── business/         # Business logic types
│   │       ├── worker.ts     # Worker scheduling types 🆕
│   │       └── scheduling.ts # Advanced scheduling types 🆕
│   ├── lib/                  # Utility functions and helpers
│   │   └── validations/      # Validation schemas
│   │       └── worker.ts     # Worker validation schemas 🆕
│   └── services/             # API services
│       └── business/         # Business services
│           └── workerService.ts # Worker service 🆕
│   └── lib/                  # Utility functions and helpers
├── docs/                     # Documentation
│   ├── WORKER_SCHEDULING_MIGRATION_SUMMARY.md  # Migration details 🆕
│   └── WORKSPACE_PAGES_DOCUMENTATION.md        # Page documentation
└── public/                   # Static assets
```

## Components

### DataTable Component

The `DataTable` component is a reusable table component that includes:

- Built-in pagination
- Row numbering
- Custom cell rendering
- Flexible column configuration

```typescript
interface DataTableProps<T> {
  data: T[];
  columns: {
    key: keyof T | string;
    header: string;
    cell?: (item: T) => React.ReactNode;
  }[];
  pageSize?: number;
}
```

### Pagination Component

A standalone pagination component that provides:

- Page navigation
- Items per page display
- Total items count
- First/Last page navigation

```typescript
interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  pageSize: number;
  totalItems: number;
}
```

### Worker Scheduling Components 🆕

Advanced scheduling components with centralized state management:

```typescript
// Worker Store
const {
  workers,
  shifts,
  schedules,
  addWorker,
  assignWorkerToShift,
  checkWorkerAvailability,
  detectConflicts,
} = useWorkerStore();

// Worker Assignment Dialog
<WorkerAssignmentDialog
  isOpen={isOpen}
  onClose={onClose}
  onSave={handleAssignWorkers}
  maxWorkers={maxWorkers}
  currentlyAssigned={assignedWorkers}
/>
```

## Getting Started

1. **Installation**

   ```bash
   npm install
   # or
   yarn install
   ```

2. **Development**

   ```bash
   npm run dev
   # or
   yarn dev
   ```

3. **Build**
   ```bash
   npm run build
   # or
   yarn build
   ```

## Usage Examples

### Using the DataTable Component

```typescript
import { DataTable } from "@/components/ui/data-table";

const MyPage = () => {
  const columns = [
    { key: "id", header: "ID" },
    { key: "name", header: "Name" },
    {
      key: "status",
      header: "Status",
      cell: (item) => <Badge>{item.status}</Badge>,
    },
  ];

  return <DataTable data={myData} columns={columns} />;
};
```

### Using the Worker Scheduling System 🆕

```typescript
import { useWorkerStore } from "@/hooks/use-worker-store";

const SchedulingPage = () => {
  const {
    workers,
    shifts,
    assignWorkerToShift,
    checkWorkerAvailability,
  } = useWorkerStore();

  const handleAssignWorker = (workerId: string, shiftId: string, date: Date) => {
    try {
      assignWorkerToShift(workerId, shiftId, date);
    } catch (error) {
      console.error("Assignment failed:", error);
    }
  };

  return (
    <div>
      {/* Your scheduling UI */}
    </div>
  );
};
```

## Documentation

- **Worker Scheduling Migration**: `docs/WORKER_SCHEDULING_MIGRATION_SUMMARY.md`
- **Workspace Pages**: `docs/WORKSPACE_PAGES_DOCUMENTATION.md`
- **Type Guidelines**: `docs/TYPE_GUIDELINES.md`

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.
