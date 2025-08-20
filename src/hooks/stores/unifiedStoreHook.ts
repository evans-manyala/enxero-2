// Unified Store Hook Factory
// Consolidates all store hook patterns into a reusable, type-safe solution

import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { Tenant } from '@/types/business/tenant';
import { Visitor } from '@/types/business/visitor';
import { Worker } from '@/types/business/worker';

// Base store configuration
export interface StoreConfig<T> {
  name: string;
  initialState: T;
  persist?: boolean;
  devtools?: boolean;
  persistKey?: string;
}

// Store hook return type
export interface StoreHookReturn<T> {
  state: T;
  reset: () => void;
  setState: (partial: Partial<T>) => void;
}

// Generic store hook factory
export function createStoreHook<T extends Record<string, unknown>>(
  config: StoreConfig<T>
): () => StoreHookReturn<T> {
  const store = create<T>()(
    (set, _get) => ({
      ...config.initialState,
      reset: () => set(config.initialState),
      setState: (partial: Partial<T>) => set(partial),
    })
  );

  return () => {
    const state = store();
    return {
      state,
      reset: store.getState().reset as () => void,
      setState: store.getState().setState as (partial: Partial<T>) => void,
    };
  };
}

// Enhanced store hook factory with middleware
export function createEnhancedStoreHook<T extends Record<string, unknown>>(
  config: StoreConfig<T>
): () => StoreHookReturn<T> {
  let store: unknown;

  if (config.persist && config.persistKey) {
    store = create<T>()(
      persist(
        (set, _get) => ({
          ...config.initialState,
          reset: () => set(config.initialState),
          setState: (partial: Partial<T>) => set(partial),
        }),
        {
          name: config.persistKey,
        }
      )
    );
  } else if (config.devtools) {
    store = create<T>()(
      devtools(
        (set, _get) => ({
          ...config.initialState,
          reset: () => set(config.initialState),
          setState: (partial: Partial<T>) => set(partial),
        }),
        {
          name: config.name,
        }
      )
    );
  } else {
    store = create<T>()(
      (set, _get) => ({
        ...config.initialState,
        reset: () => set(config.initialState),
        setState: (partial: Partial<T>) => set(partial),
      })
    );
  }

  return () => {
    const state = (store as () => T)();
    const storeWithMethods = store as {
      getState: () => {
        reset: () => void;
        setState: (partial: Partial<T>) => void;
      };
    };
    return {
      state,
      reset: storeWithMethods.getState().reset,
      setState: storeWithMethods.getState().setState,
    };
  };
}

// Business store hooks
export const usePropertyStore = createEnhancedStoreHook({
  name: 'property-store',
  initialState: {
    properties: [],
    currentProperty: null,
    isLoading: false,
    error: null,
  },
  persist: true,
  persistKey: 'property-store',
});

export const useBlockStore = createEnhancedStoreHook({
  name: 'block-store',
  initialState: {
    blocks: [],
    currentBlock: null,
    isLoading: false,
    error: null,
  },
  persist: true,
  persistKey: 'block-store',
});

export const useUnitStore = createEnhancedStoreHook({
  name: 'unit-store',
  initialState: {
    units: [],
    currentUnit: null,
    isLoading: false,
    error: null,
  },
  persist: true,
  persistKey: 'unit-store',
});

export const useResidentStore = createEnhancedStoreHook({
  name: 'resident-store',
  initialState: {
    residents: [],
    currentResident: null,
    isLoading: false,
    error: null,
  },
  persist: true,
  persistKey: 'resident-store',
});

export const useTenantStore = createEnhancedStoreHook({
  name: 'tenant-store',
  initialState: {
    tenants: [] as Tenant[],
    currentTenant: null as Tenant | null,
    isLoading: false,
    error: null,
  },
  persist: true,
  persistKey: 'tenant-store',
});

export const useVisitorStore = createEnhancedStoreHook({
  name: 'visitor-store',
  initialState: {
    visitors: [] as Visitor[],
    currentVisitor: null as Visitor | null,
    isLoading: false,
    error: null,
  },
  persist: true,
  persistKey: 'visitor-store',
});

// Note: The enhanced worker store is now implemented in src/hooks/stores/useWorkerStore.ts
// This is kept for backward compatibility but should be migrated to the new store
export const useWorkerStore = createEnhancedStoreHook({
  name: 'worker-store',
  initialState: {
    workers: [] as Worker[],
    currentWorker: null as Worker | null,
    isLoading: false,
    error: null,
  },
  persist: true,
  persistKey: 'worker-store',
});

export const useParkingStore = createEnhancedStoreHook({
  name: 'parking-store',
  initialState: {
    parkingSpaces: [],
    currentParkingSpace: null,
    isLoading: false,
    error: null,
  },
  persist: true,
  persistKey: 'parking-store',
});

export const useReportDesignerStore = createEnhancedStoreHook({
  name: 'report-designer-store',
  initialState: {
    reports: [],
    currentReport: null,
    isLoading: false,
    error: null,
  },
  persist: true,
  persistKey: 'report-designer-store',
});

// UI store hooks
export const useUIStore = createEnhancedStoreHook({
  name: 'ui-store',
  initialState: {
    theme: 'light',
    sidebarCollapsed: false,
    notifications: [],
    modals: [],
  },
  persist: true,
  persistKey: 'ui-store',
});

export const useFormStore = createEnhancedStoreHook({
  name: 'form-store',
  initialState: {
    forms: {},
    formErrors: {},
    formLoading: {},
  },
  persist: true,
  persistKey: 'form-store',
});

// Utility store hooks
export const useCacheStore = createEnhancedStoreHook({
  name: 'cache-store',
  initialState: {
    cache: {},
    cacheExpiry: {},
  },
  persist: true,
  persistKey: 'cache-store',
});

export const useSettingsStore = createEnhancedStoreHook({
  name: 'settings-store',
  initialState: {
    settings: {},
    userPreferences: {},
  },
  persist: true,
  persistKey: 'settings-store',
}); 