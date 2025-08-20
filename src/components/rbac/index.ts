// Main RBAC components
export { PermissionGate } from './PermissionGate';
export { RoleManager } from './RoleManager';
export { PermissionMatrix } from './PermissionMatrix';

// Re-export types for convenience
export type { ExtendedPermissionAction, PermissionResource } from '@/types/rbac/unifiedRBAC'; 