// Main RBAC hook that combines all functionality
export { useRBAC } from './useRBAC';

// Individual RBAC hooks
export { usePermissions } from './usePermissions';
export { useRoleManagement } from './useRoleManagement';
export { useAudit } from './useAudit';

// Type exports
export type { UsePermissionsReturn } from './usePermissions';
export type { UseRoleManagementOptions, UseRoleManagementReturn } from './useRoleManagement';
export type { UseAuditOptions, UseAuditReturn } from './useAudit';
export type { UseRBACOptions, UseRBACReturn } from './useRBAC'; 