// Unified State Management System
// Consolidates Redux and Zustand patterns into a single, type-safe solution

import { create } from 'zustand';
import { devtools, persist, subscribeWithSelector } from 'zustand/middleware';
import { createSlice, PayloadAction, configureStore, combineReducers } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';

// ============================================================================
// UNIFIED STATE CONFIGURATION
// ============================================================================

export interface UnifiedStateConfig<T> {
  name: string;
  initialState: T;
  persist?: boolean;
  devtools?: boolean;
  persistKey?: string;
  enableRedux?: boolean;
  enableZustand?: boolean;
  middleware?: Array<(store: unknown) => (next: unknown) => (action: unknown) => unknown>;
}

// ============================================================================
// ZUSTAND UNIFIED STORE FACTORY
// ============================================================================

export interface ZustandStoreConfig<T> {
  name: string;
  initialState: T;
  persist?: boolean;
  devtools?: boolean;
  persistKey?: string;
}

export interface ZustandStoreReturn<T> {
  state: T;
  reset: () => void;
  setState: (partial: Partial<T>) => void;
  subscribe: (listener: (state: T) => void) => () => void;
}

export function createUnifiedZustandStore<T extends Record<string, unknown>>(
  config: ZustandStoreConfig<T>
): () => ZustandStoreReturn<T> {
  let storeCreator = create<T>()(
    subscribeWithSelector(
      (set, _get) => ({
        ...config.initialState,
        reset: () => set(config.initialState),
        setState: (partial: Partial<T>) => set(partial),
      })
    )
  );

  if (config.persist && config.persistKey) {
    storeCreator = create<T>()(
      subscribeWithSelector(
        persist(
          (set, _get) => ({
            ...config.initialState,
            reset: () => set(config.initialState),
            setState: (partial: Partial<T>) => set(partial),
          }),
          { name: config.persistKey }
        )
      )
    );
  }

  if (config.devtools) {
    storeCreator = create<T>()(
      subscribeWithSelector(
        devtools(
          (set, _get) => ({
            ...config.initialState,
            reset: () => set(config.initialState),
            setState: (partial: Partial<T>) => set(partial),
          }),
          { name: config.name }
        )
      )
    );
  }

  const useStore = storeCreator;

  return () => {
    const state = useStore();
    const storeState = useStore.getState() as unknown as {
      reset: () => void;
      setState: (partial: Partial<T>) => void;
    };
    return {
      state,
      reset: () => storeState.reset(),
      setState: (partial: Partial<T>) => storeState.setState(partial),
      subscribe: useStore.subscribe,
    };
  };
}

// ============================================================================
// REDUX UNIFIED STORE FACTORY
// ============================================================================

export interface ReduxSliceConfig<T> {
  name: string;
  initialState: T;
  reducers: Record<string, (state: T, action: PayloadAction<unknown>) => void>;
  extraReducers?: Record<string, (state: T, action: unknown) => void>;
}

export function createUnifiedReduxSlice<T>(
  config: ReduxSliceConfig<T>
) {
  return createSlice({
    name: config.name,
    initialState: config.initialState,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    reducers: config.reducers as any,
    extraReducers: config.extraReducers ? (builder) => {
      Object.entries(config.extraReducers!).forEach(([actionType, reducer]) => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        builder.addCase(actionType, reducer as any);
      });
    } : undefined,
  });
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function createUnifiedReduxStore(_reducers: Record<string, any>, _middleware: any[] = []) {
  const rootReducer = combineReducers(_reducers);
  
  return configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(_middleware),
    devTools: process.env.NODE_ENV !== 'production',
  });
}

// ============================================================================
// UNIFIED STATE MANAGER
// ============================================================================

export interface UnifiedStateManager<T> {
  (): {
    // Zustand Interface
    zustand: {
      state: T;
      reset: () => void;
      setState: (partial: Partial<T>) => void;
      subscribe: (listener: (state: T) => void) => () => void;
    };
    
    // Redux Interface
    redux: {
      state: T;
      dispatch: (action: unknown) => void;
      useSelector: <R>(selector: (state: T) => R) => R;
    };
    
    // Unified Interface
    state: T;
    setState: (partial: Partial<T>) => void;
    reset: () => void;
    dispatch: (action: unknown) => void;
  };
}

export function createUnifiedStateManager<T extends Record<string, unknown>>(
  config: UnifiedStateConfig<T>
): UnifiedStateManager<T> {
  // Create Zustand store
  const useZustandStore = createUnifiedZustandStore({
    name: config.name,
    initialState: config.initialState,
    persist: config.persist,
    devtools: config.devtools,
    persistKey: config.persistKey,
  });

  // Create Redux slice
  const slice = createUnifiedReduxSlice({
    name: config.name,
    initialState: config.initialState,
    reducers: {
      setState: (state: T, action: PayloadAction<Partial<T>>) => {
        return {
          ...state,
          ...action.payload,
        } as T;
      },
      reset: (_state: T) => config.initialState,
    } as Record<string, (state: T, action: PayloadAction<unknown>) => void>,
  });

  // Create Redux store
  const _store = createUnifiedReduxStore(
    { [config.name]: slice.reducer },
    config.middleware || []
  );

  // Create unified interface
  const useUnifiedStore = () => {
    const zustandStore = useZustandStore();
    const reduxState = useSelector((state: Record<string, unknown>) => state[config.name]);
    const dispatch = useDispatch();

    return {
      // Zustand Interface
      zustand: zustandStore,
      
      // Redux Interface
      redux: {
        state: reduxState,
        dispatch,
        useSelector: (selector: (state: T) => unknown) => selector(reduxState as T),
      },
      
      // Unified Interface (defaults to Zustand for simplicity)
      state: zustandStore.state,
      setState: zustandStore.setState,
      reset: zustandStore.reset,
      dispatch,
    };
  };

  return useUnifiedStore as unknown as UnifiedStateManager<T>;
}

// ============================================================================
// BUSINESS DOMAIN STORES
// ============================================================================

// Property Store
export const useUnifiedPropertyStore = createUnifiedStateManager({
  name: 'property',
  initialState: {
    properties: [],
    currentProperty: null,
    isLoading: false,
    error: null,
  },
  persist: true,
  devtools: true,
  persistKey: 'property-store',
});

// User Store
export const useUnifiedUserStore = createUnifiedStateManager({
  name: 'user',
  initialState: {
    users: [],
    currentUser: null,
    isLoading: false,
    error: null,
  },
  persist: true,
  devtools: true,
  persistKey: 'user-store',
});

// Settings Store
export const useUnifiedSettingsStore = createUnifiedStateManager({
  name: 'settings',
  initialState: {
    settings: [],
    templates: [],
    backups: [],
    isLoading: false,
    error: null,
  },
  persist: true,
  devtools: true,
  persistKey: 'settings-store',
});

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

export function createSelector<T, R>(
  selector: (state: T) => R
) {
  return selector;
}

export function createAction<T>(
  type: string,
  payload?: T
) {
  return { type, payload };
} 