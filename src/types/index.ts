// ============================================================================
// MAIN TYPES BARREL EXPORT
// ============================================================================

// Core types
export * from './core';

// Business domain types - use explicit exports to avoid conflicts
export type {
  Property,
  Tenant,
  Resident,
  Worker,
  Visitor,
  Vehicle,
  AccessPoint,
  // Note: NotificationSettings and SecuritySettings conflict with subscription types
} from './business';

// Authentication types - use explicit exports to avoid conflicts
export type {
  User,
  AuthResponse,
  RegisterStep1FormData,
  RegisterStep2FormData,
  RegisterStep3FormData,
  RecoverPasswordStep1FormData,
  RecoverPasswordStep2FormData,
  RecoverPasswordStep3FormData,
  ActivateAccountFormData,
  ForgotPasswordFormData,
  ContextUser,
  UserFeatureAccess,
  UserProfile,
  UserActivity,
  UserSession,
  UserStats,
  UserPreferences,
  UserValidation,
  UserImportData,
  UserExportData,
  UserSearchParams,
  UserBulkAction,
  UserAuditLog,
  // Note: UserSeatsFormData conflicts with subscription types
  // Note: LoginRequest conflicts with api types
  // Note: UserResponse conflicts with api types
  // Note: UserRoleAssignment conflicts with rbac types
} from './auth/unifiedUser';

// Documentation types - use explicit exports to avoid conflicts
export type {
  DocumentationFolder,
  DocumentationDocument,
  DocumentVersion,
  CreateDocumentRequest,
  UpdateDocumentRequest,
  CreateFolderRequest,
  UpdateFolderRequest,
  DocumentationSearchParams,
  SearchResult,
  CreateVersionRequest,
  BulkActionRequest,
  ExportOptions,
  DocumentAnalytics,
  FolderAnalytics,
  DocumentTemplate,
  DocumentComment,
  // Note: ApiResponse conflicts with api types
} from './documentation/unifiedDocumentation';

// Subscription types
export * from './subscription';

// State management types
export * from './state';

// API types
export * from './api';

// UI component types
export * from './ui';

// RBAC types - use explicit exports to avoid conflicts
export type {
  RBACRole,
  RBACPermission,
  ExtendedPermissionAction,
  PermissionResource,
  RoleHierarchy,
  TemporaryRole,
  UserRoleAssignment,
  PermissionCheckResult,
  BatchPermissionCheck,
  BatchPermissionResult,
  RoleAssignmentRequest,
  RoleRevocationRequest,
  RoleSearchParams,
  RoleSearchResult,
  PermissionSearchParams,
  PermissionSearchResult,
  SettingsRole,
  SettingsPermission,
  RolePermission,
  PermissionGroup,
  PermissionAuditLog,
  RoleAuditLog,
  RBACServiceConfig,
  RBACPerformanceMetrics,
  RBACSecurityMetrics,
  RBACBulkOperation,
  RBACImportData,
  RBACExportData,
} from './rbac/unifiedRBAC';

// Explicitly re-export to resolve ambiguity
export type { ChartConfig, TableRow } from './ui/charts';
export type { TableColumn, ChartType } from './business/report'; 