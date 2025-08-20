import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { Worker, WorkerSchedule, Shift, Calendar } from '@/types/business';
import { UpdateWorkerRequest } from '@/types/api/worker';
import { workerService } from '@/services/business/workerService';
import { calculateWorkerStats, filterWorkers, validateWorkerData } from '@/utils/business/workerUtils';
import { workerErrorHandler } from '@/lib/errors/workerErrors';

// Types for the store
interface WorkerStats {
  totalWorkers: number;
  activeWorkers: number;
  inactiveWorkers: number;
  suspendedWorkers: number;
  terminatedWorkers: number;
  workersByType: Record<string, number>;
  workersByShift: Record<string, number>;
  workersByLocation: Record<string, number>;
  salaryStats: {
    average: number;
    min: number;
    max: number;
    total: number;
  };
  alerts: {
    expiringLicenses: number;
    expiringPoliceClearances: number;
  };
}

interface ScheduleConflict {
  workerId: string;
  workerName: string;
  conflictingSchedules: {
    id: string;
    date: Date;
    startTime: string;
    endTime: string;
    shiftName: string;
  }[];
}

interface WorkerFilters {
  search?: string;
  workerType?: string[];
  shift?: string[];
  status?: string[];
  location?: string[];
  hasExpiringDocuments?: boolean;
}

interface WorkerStore {
  // Current state
  workers: Worker[];
  schedules: WorkerSchedule[];
  shifts: Shift[];
  calendars: Calendar[];
  currentWorker: Worker | null;
  
  // Computed state
  availableWorkers: Worker[];
  assignedWorkers: Worker[];
  workerStats: WorkerStats;
  scheduleConflicts: ScheduleConflict[];
  
  // Loading states
  isLoading: boolean;
  isCreating: boolean;
  isUpdating: boolean;
  isDeleting: boolean;
  isFetching: boolean;
  
  // Error handling
  error: string | null;
  validationErrors: Record<string, string[]>;
  
  // Filter and search state
  filters: WorkerFilters;
  sortBy: keyof Worker;
  sortDirection: 'asc' | 'desc';
  
  // Actions
  // Worker management
  fetchWorkers: () => Promise<void>;
  createWorker: (worker: Omit<Worker, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateWorker: (id: string, updates: Partial<Worker>) => Promise<void>;
  deleteWorker: (id: string) => Promise<void>;
  getWorker: (id: string) => Worker | undefined;
  setCurrentWorker: (worker: Worker | null) => void;
  
  // Schedule management
  fetchSchedules: () => Promise<void>;
  createSchedule: (schedule: Omit<WorkerSchedule, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateSchedule: (id: string, updates: Partial<WorkerSchedule>) => Promise<void>;
  deleteSchedule: (id: string) => Promise<void>;
  
  // Shift management
  fetchShifts: () => Promise<void>;
  createShift: (shift: Omit<Shift, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateShift: (id: string, updates: Partial<Shift>) => Promise<void>;
  deleteShift: (id: string) => Promise<void>;
  
  // Assignment management
  assignWorkerToShift: (workerId: string, shiftId: string, date: Date) => Promise<void>;
  removeWorkerFromShift: (workerId: string, shiftId: string, date: Date) => Promise<void>;
  
  // Conflict resolution
  checkConflicts: (workerId: string, date: Date, shiftId: string) => Promise<ScheduleConflict[]>;
  resolveConflicts: (conflicts: ScheduleConflict[]) => Promise<void>;
  
  // Analytics and reporting
  generateWorkerReport: (filters: unknown) => Promise<Blob>;
  exportWorkerData: (format: string, filters: unknown) => Promise<string>;
  
  // Filtering and searching
  setFilters: (filters: Partial<WorkerFilters>) => void;
  clearFilters: () => void;
  setSortBy: (field: keyof Worker, direction: 'asc' | 'desc') => void;
  
  // Error handling
  clearError: () => void;
  clearValidationErrors: () => void;
  
  // Computed getters
  getFilteredWorkers: () => Worker[];
  getWorkerById: (id: string) => Worker | undefined;
  getWorkersByType: (type: string) => Worker[];
  getWorkersByShift: (shift: string) => Worker[];
  getWorkersByStatus: (status: string) => Worker[];
  
  // Internal methods
  updateComputedState: () => void;
}

export const useWorkerStore = create<WorkerStore>()(
  devtools(
    persist(
      (set, get) => ({
        // Initial state
        workers: [],
        schedules: [],
        shifts: [],
        calendars: [],
        currentWorker: null,
        
        // Computed state (will be calculated)
        availableWorkers: [],
        assignedWorkers: [],
        workerStats: {
          totalWorkers: 0,
          activeWorkers: 0,
          inactiveWorkers: 0,
          suspendedWorkers: 0,
          terminatedWorkers: 0,
          workersByType: {},
          workersByShift: {},
          workersByLocation: {},
          salaryStats: { average: 0, min: 0, max: 0, total: 0 },
          alerts: { expiringLicenses: 0, expiringPoliceClearances: 0 },
        },
        scheduleConflicts: [],
        
        // Loading states
        isLoading: false,
        isCreating: false,
        isUpdating: false,
        isDeleting: false,
        isFetching: false,
        
        // Error handling
        error: null,
        validationErrors: {},
        
        // Filter and search state
        filters: {},
        sortBy: 'fullName' as keyof Worker,
        sortDirection: 'asc' as const,
        
        // Actions
        fetchWorkers: async () => {
          set({ isFetching: true, error: null });
          try {
            const response = await workerService.getWorkers();
            const workers = response.data;
            set({ workers, isFetching: false });
            
            // Update computed state
            get().updateComputedState();
          } catch (error) {
            const errorResult = workerErrorHandler.handle(error);
            set({ 
              error: errorResult.message, 
              isFetching: false 
            });
          }
        },
        
        createWorker: async (workerData) => {
          set({ isCreating: true, error: null, validationErrors: {} });
          
          try {
            // Validate worker data
            const validation = validateWorkerData(workerData);
            if (!validation.isValid) {
              set({ 
                validationErrors: { general: validation.errors },
                isCreating: false 
              });
              return;
            }
            
            const response = await workerService.createWorker(workerData);
            const newWorker = response.data;
            
            set(state => ({
              workers: [...state.workers, newWorker].filter((w): w is Worker => w !== undefined),
              isCreating: false,
            }));
            
            // Update computed state
            get().updateComputedState();
          } catch (error) {
            const errorResult = workerErrorHandler.handle(error);
            set({ 
              error: errorResult.message, 
              isCreating: false 
            });
          }
        },
        
        updateWorker: async (id, updates) => {
          set({ isUpdating: true, error: null, validationErrors: {} });
          
          try {
            // Validate updates if they contain worker data
            if (Object.keys(updates).length > 0) {
              const validation = validateWorkerData(updates);
              if (!validation.isValid) {
                set({ 
                  validationErrors: { general: validation.errors },
                  isUpdating: false 
                });
                return;
              }
            }
            
            const response = await workerService.updateWorker(id, updates as UpdateWorkerRequest);
            const updatedWorker = response.data;
            
            set(state => ({
              workers: state.workers.map(w => w.id === id ? updatedWorker : w).filter((w): w is Worker => w !== undefined),
              isUpdating: false,
            }));
            
            // Update computed state
            get().updateComputedState();
          } catch (error) {
            const errorResult = workerErrorHandler.handle(error);
            set({ 
              error: errorResult.message, 
              isUpdating: false 
            });
          }
        },
        
        deleteWorker: async (id) => {
          set({ isDeleting: true, error: null });
          
          try {
            await workerService.deleteWorker(id);
            
            set(state => ({
              workers: state.workers.filter(w => w.id !== id),
              isDeleting: false,
            }));
            
            // Update computed state
            get().updateComputedState();
          } catch (error) {
            const errorResult = workerErrorHandler.handle(error);
            set({ 
              error: errorResult.message, 
              isDeleting: false 
            });
          }
        },
        
        getWorker: (id) => {
          return get().workers.find(w => w.id === id);
        },
        
        setCurrentWorker: (worker) => {
          set({ currentWorker: worker });
        },
        
        // Schedule management
        fetchSchedules: async () => {
          set({ isFetching: true, error: null });
          try {
            const response = await workerService.getSchedules();
            set({ schedules: response.data, isFetching: false });
          } catch (error) {
            const errorResult = workerErrorHandler.handle(error);
            set({ 
              error: errorResult.message, 
              isFetching: false 
            });
          }
        },
        
        createSchedule: async (scheduleData) => {
          set({ isCreating: true, error: null });
          try {
            const response = await workerService.createSchedule(scheduleData);
            const newSchedule = response.data;
            
            set(state => ({
              schedules: [...state.schedules, newSchedule].filter((s): s is WorkerSchedule => s !== undefined),
              isCreating: false,
            }));
          } catch (error) {
            const errorResult = workerErrorHandler.handle(error);
            set({ 
              error: errorResult.message, 
              isCreating: false 
            });
          }
        },
        
        updateSchedule: async (id, updates) => {
          set({ isUpdating: true, error: null });
          try {
            const response = await workerService.updateSchedule(id, updates);
            const updatedSchedule = response.data;
            
            set(state => ({
              schedules: state.schedules.map(s => s.id === id ? updatedSchedule : s).filter((s): s is WorkerSchedule => s !== undefined),
              isUpdating: false,
            }));
          } catch (error) {
            const errorResult = workerErrorHandler.handle(error);
            set({ 
              error: errorResult.message, 
              isUpdating: false 
            });
          }
        },
        
        deleteSchedule: async (id) => {
          set({ isDeleting: true, error: null });
          try {
            await workerService.deleteSchedule(id);
            
            set(state => ({
              schedules: state.schedules.filter(s => s.id !== id),
              isDeleting: false,
            }));
          } catch (error) {
            const errorResult = workerErrorHandler.handle(error);
            set({ 
              error: errorResult.message, 
              isDeleting: false 
            });
          }
        },
        
        // Shift management
        fetchShifts: async () => {
          set({ isFetching: true, error: null });
          try {
            const response = await workerService.getShifts();
            set({ shifts: response.data, isFetching: false });
          } catch (error) {
            const errorResult = workerErrorHandler.handle(error);
            set({ 
              error: errorResult.message, 
              isFetching: false 
            });
          }
        },
        
        createShift: async (shiftData) => {
          set({ isCreating: true, error: null });
          try {
            const response = await workerService.createShift(shiftData);
            const newShift = response.data;
            
            if (newShift) {
              set(state => ({
                shifts: [...state.shifts, newShift],
                isCreating: false,
              }));
            } else {
              set({ 
                error: 'Failed to create shift: No data returned', 
                isCreating: false 
              });
            }
          } catch (error) {
            const errorResult = workerErrorHandler.handle(error);
            set({ 
              error: errorResult.message, 
              isCreating: false 
            });
          }
        },
        
        updateShift: async (id, updates) => {
          set({ isUpdating: true, error: null });
          try {
            const response = await workerService.updateShift(id, updates);
            const updatedShift = response.data;
            
            if (updatedShift) {
              set(state => ({
                shifts: state.shifts.map(s => s.id === id ? updatedShift : s),
                isUpdating: false,
              }));
            } else {
              set({ 
                error: 'Failed to update shift: No data returned', 
                isUpdating: false 
              });
            }
          } catch (error) {
            const errorResult = workerErrorHandler.handle(error);
            set({ 
              error: errorResult.message, 
              isUpdating: false 
            });
          }
        },
        
        deleteShift: async (id) => {
          set({ isDeleting: true, error: null });
          try {
            await workerService.deleteShift(id);
            
            set(state => ({
              shifts: state.shifts.filter(s => s.id !== id),
              isDeleting: false,
            }));
          } catch (error) {
            const errorResult = workerErrorHandler.handle(error);
            set({ 
              error: errorResult.message, 
              isDeleting: false 
            });
          }
        },
        
        // Assignment management
        assignWorkerToShift: async (workerId, shiftId, date) => {
          set({ isUpdating: true, error: null });
          try {
            // Check for conflicts first
            const conflicts = await get().checkConflicts(workerId, date, shiftId);
            if (conflicts.length > 0) {
              set({ 
                error: 'Schedule conflict detected',
                isUpdating: false 
              });
              return;
            }
            
            // Create schedule assignment
            const scheduleData = {
              workerId,
              shiftId,
              date,
              startTime: '08:00', // Default - should come from shift
              endTime: '17:00', // Default - should come from shift
              status: 'scheduled' as const,
            };
            
            await get().createSchedule(scheduleData);
          } catch (error) {
            const errorResult = workerErrorHandler.handle(error);
            set({ 
              error: errorResult.message, 
              isUpdating: false 
            });
          }
        },
        
        removeWorkerFromShift: async (workerId, shiftId, date) => {
          set({ isUpdating: true, error: null });
          try {
            // Find and delete the schedule
            const schedule = get().schedules.find(s => 
              s.workerId === workerId && 
              s.shiftId === shiftId && 
              s.date.toDateString() === date.toDateString()
            );
            
            if (schedule) {
              await get().deleteSchedule(schedule.id);
            }
          } catch (error) {
            const errorResult = workerErrorHandler.handle(error);
            set({ 
              error: errorResult.message, 
              isUpdating: false 
            });
          }
        },
        
        // Conflict resolution
        checkConflicts: async (workerId, date, _shiftId) => {
          // Simplified conflict detection
          const workerSchedules = get().schedules.filter(s => 
            s.workerId === workerId && 
            s.date.toDateString() === date.toDateString()
          );
          
          const conflicts: ScheduleConflict[] = [];
          
          if (workerSchedules.length > 0) {
            const worker = get().workers.find(w => w.id === workerId);
            conflicts.push({
              workerId,
              workerName: worker?.fullName || 'Unknown Worker',
              conflictingSchedules: workerSchedules.map(s => ({
                id: s.id,
                date: s.date,
                startTime: s.startTime,
                endTime: s.endTime,
                shiftName: get().shifts.find(sh => sh.id === s.shiftId)?.name || 'Unknown Shift',
              })),
            });
          }
          
          set({ scheduleConflicts: conflicts });
          return conflicts;
        },
        
        resolveConflicts: async (conflicts) => {
          set({ isUpdating: true, error: null });
          try {
            // Resolve conflicts by removing conflicting schedules
            for (const conflict of conflicts) {
              for (const schedule of conflict.conflictingSchedules) {
                await get().deleteSchedule(schedule.id);
              }
            }
            
            set({ scheduleConflicts: [], isUpdating: false });
          } catch (error) {
            const errorResult = workerErrorHandler.handle(error);
            set({ 
              error: errorResult.message, 
              isUpdating: false 
            });
          }
        },
        
        // Analytics and reporting
        generateWorkerReport: async (_filters) => {
          try {
            // Mock implementation - replace with actual API call
            const mockBlob = new Blob(['Worker Report Data'], { type: 'application/pdf' });
            return mockBlob;
          } catch {
            throw new Error('Failed to generate worker report');
          }
        },
        
        exportWorkerData: async (_format, _filters) => {
          // Implementation for exporting data
          return '';
        },
        
        // Filtering and searching
        setFilters: (newFilters) => {
          set(state => ({
            filters: { ...state.filters, ...newFilters }
          }));
        },
        
        clearFilters: () => {
          set({ filters: {} });
        },
        
        setSortBy: (field, direction) => {
          set({ sortBy: field, sortDirection: direction });
        },
        
        // Error handling
        clearError: () => {
          set({ error: null });
        },
        
        clearValidationErrors: () => {
          set({ validationErrors: {} });
        },
        
        // Computed getters
        getFilteredWorkers: () => {
          const { workers, filters, sortBy, sortDirection } = get();
          const filtered = filterWorkers(workers, filters);
          
          // Sort workers
          filtered.sort((a, b) => {
            const aValue = a[sortBy];
            const bValue = b[sortBy];
            
            if (typeof aValue === 'string' && typeof bValue === 'string') {
              const comparison = aValue.localeCompare(bValue);
              return sortDirection === 'asc' ? comparison : -comparison;
            }
            
            if (typeof aValue === 'number' && typeof bValue === 'number') {
              const comparison = aValue - bValue;
              return sortDirection === 'asc' ? comparison : -comparison;
            }
            
            return 0;
          });
          
          return filtered;
        },
        
        getWorkerById: (id) => {
          return get().workers.find(w => w.id === id);
        },
        
        getWorkersByType: (type) => {
          return get().workers.filter(w => w.workerType === type);
        },
        
        getWorkersByShift: (shift) => {
          return get().workers.filter(w => w.shift === shift);
        },
        
        getWorkersByStatus: (status) => {
          return get().workers.filter(w => w.status === status);
        },
        
        // Internal methods
        updateComputedState: () => {
          const state = get();
          const stats = calculateWorkerStats(state.workers);
          const conflicts = state.scheduleConflicts; // This would be calculated based on schedules
          
          set({
            workerStats: stats,
            scheduleConflicts: conflicts,
            availableWorkers: state.workers.filter(w => w.status === 'active'),
            assignedWorkers: state.workers.filter(w => w.status === 'active' && state.schedules.some(s => s.workerId === w.id)),
          });
        },
      }),
      {
        name: 'worker-store',
        partialize: (state) => ({
          workers: state.workers,
          schedules: state.schedules,
          shifts: state.shifts,
          currentWorker: state.currentWorker,
          filters: state.filters,
          sortBy: state.sortBy,
          sortDirection: state.sortDirection,
        }),
      }
    ),
    {
      name: 'worker-store',
    }
  )
); 