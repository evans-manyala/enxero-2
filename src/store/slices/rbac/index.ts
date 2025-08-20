import { combineReducers } from '@reduxjs/toolkit';
import permissionReducer from './permissionSlice';
import roleReducer from './roleSlice';
import auditReducer from './auditSlice';

// Combine all RBAC reducers
export const rbacReducer = combineReducers({
  permission: permissionReducer,
  role: roleReducer,
  audit: auditReducer
});

// Re-export all actions with namespace to avoid conflicts
export * as PermissionActions from './permissionSlice';
export * as RoleActions from './roleSlice';
export * as AuditActions from './auditSlice';

// Re-export types for convenience
export type RBACState = {
  permission: ReturnType<typeof permissionReducer>;
  role: ReturnType<typeof roleReducer>;
  audit: ReturnType<typeof auditReducer>;
}; 