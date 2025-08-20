// Unified Redux Store
// Consolidates all Redux slices into a single, maintainable structure

import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { 
  authMiddleware, 
  loggingMiddleware, 
  errorMiddleware, 
  persistenceMiddleware 
} from '../middleware';

// Import existing slices
import authReducer from '../slices/authSlice';
import subscriptionReducer from '../slices/subscriptionSlice';
import { rbacReducer } from '../slices/rbac';

// Import new unified slices
import { unifiedPropertySlice } from './unifiedSlices/propertySlice';
import { unifiedUserSlice } from './unifiedSlices/userSlice';
import { unifiedSettingsSlice } from './unifiedSlices/settingsSlice';
import { unifiedDocumentationSlice } from './unifiedSlices/documentationSlice';

// ============================================================================
// UNIFIED REDUX STORE CONFIGURATION
// ============================================================================

// Combine all reducers
const rootReducer = combineReducers({
  // Legacy slices (to be migrated)
  auth: authReducer,
  subscription: subscriptionReducer,
  rbac: rbacReducer, // Simplified RBAC slice
  
  // New unified slices
  property: unifiedPropertySlice.reducer,
  user: unifiedUserSlice.reducer,
  settings: unifiedSettingsSlice.reducer,
  documentation: unifiedDocumentationSlice.reducer,
});

// Create unified store with simplified middleware
export const unifiedStore = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }).concat([
      // Keep only essential middleware
      authMiddleware,
      loggingMiddleware,
      errorMiddleware,
      persistenceMiddleware,
      // Removed complex RBAC middleware
    ]),
  devTools: process.env.NODE_ENV === 'development',
});

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

export type UnifiedRootState = ReturnType<typeof unifiedStore.getState>;
export type UnifiedAppDispatch = typeof unifiedStore.dispatch;

// Legacy state types (for backward compatibility)
export type RootState = {
  auth: ReturnType<typeof authReducer>;
  subscription: ReturnType<typeof subscriptionReducer>;
  rbac: ReturnType<typeof rbacReducer>;
  property: ReturnType<typeof unifiedPropertySlice.reducer>;
  user: ReturnType<typeof unifiedUserSlice.reducer>;
  settings: ReturnType<typeof unifiedSettingsSlice.reducer>;
  documentation: ReturnType<typeof unifiedDocumentationSlice.reducer>;
};

export type AppDispatch = typeof unifiedStore.dispatch;

// ============================================================================
// UNIFIED HOOKS
// ============================================================================

import { useDispatch, useSelector, TypedUseSelectorHook } from 'react-redux';

// Use throughout your app instead of plain `useDispatch` and `useSelector`
export const useUnifiedDispatch = () => useDispatch<UnifiedAppDispatch>();
export const useUnifiedSelector: TypedUseSelectorHook<UnifiedRootState> = useSelector;

// Legacy hooks (for backward compatibility)
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

// ============================================================================
// SELECTOR UTILITIES
// ============================================================================

// Property selectors
export const selectPropertyState = (state: UnifiedRootState) => state.property;
export const selectProperties = (state: UnifiedRootState) => state.property.properties;
export const selectCurrentProperty = (state: UnifiedRootState) => state.property.currentProperty;
export const selectPropertyLoading = (state: UnifiedRootState) => state.property.isLoading;
export const selectPropertyError = (state: UnifiedRootState) => state.property.error;

// User selectors
export const selectUserState = (state: UnifiedRootState) => state.user;
export const selectUsers = (state: UnifiedRootState) => state.user.users;
export const selectCurrentUser = (state: UnifiedRootState) => state.user.currentUser;
export const selectUserLoading = (state: UnifiedRootState) => state.user.isLoading;
export const selectUserError = (state: UnifiedRootState) => state.user.error;

// Settings selectors
export const selectSettingsState = (state: UnifiedRootState) => state.settings;
export const selectSettings = (state: UnifiedRootState) => state.settings.settings;
export const selectSettingsTemplates = (state: UnifiedRootState) => state.settings.templates;
export const selectSettingsBackups = (state: UnifiedRootState) => state.settings.backups;
export const selectSettingsLoading = (state: UnifiedRootState) => state.settings.isLoading;
export const selectSettingsError = (state: UnifiedRootState) => state.settings.error;

// Documentation selectors
export const selectDocumentationState = (state: UnifiedRootState) => state.documentation;
export const selectDocumentationFolders = (state: UnifiedRootState) => state.documentation.folders;
export const selectDocumentationDocuments = (state: UnifiedRootState) => state.documentation.documents;
export const selectCurrentDocumentationFolder = (state: UnifiedRootState) => state.documentation.currentFolder;
export const selectCurrentDocumentationDocument = (state: UnifiedRootState) => state.documentation.currentDocument;
export const selectDocumentationLoading = (state: UnifiedRootState) => state.documentation.isLoading;
export const selectDocumentationError = (state: UnifiedRootState) => state.documentation.error; 