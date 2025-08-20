// Simplified RBAC Middleware Configuration
// All complex middleware has been removed and moved to backend

// Export simplified configuration
export const rbacMiddlewareConfig = {
  enabled: false, // Disable complex middleware
  frontendOnly: true,
  version: '2.0-simplified'
};

// Export empty middleware (for compatibility)
export const permissionMiddleware = () => (next: (action: unknown) => unknown) => (action: unknown) => next(action);
export const accessControlMiddleware = () => (next: (action: unknown) => unknown) => (action: unknown) => next(action);
export const auditMiddleware = () => (next: (action: unknown) => unknown) => (action: unknown) => next(action);

// Export simplified utilities
export const withPermission = (Component: React.ComponentType<unknown>) => Component;
export const skipPermissionCheck = (Component: React.ComponentType<unknown>) => Component;
export const permissionRequirement = () => true;

export const withRouteProtection = (Component: React.ComponentType<unknown>) => Component;
export const withRouteProtectionAction = (action: unknown) => action;
export const routeAccess = {
  addRoute: () => {},
  removeRoute: () => {},
  updateRoute: () => {},
  getRoute: () => undefined,
  getAllRoutes: () => ({})
};

export const auditConfig = {
  updateConfig: () => {},
  getConfig: () => ({ enabled: false }),
  setEnabled: () => {},
  setLogLevel: () => {},
  getPerformanceMetrics: () => ({}),
  getSecurityMetrics: () => ({}),
  clearMetrics: () => {},
  flushEvents: () => {}
};

export const auditLogger = {
  logPermissionCheck: () => {},
  logRoleAssignment: () => {},
  logSystemEvent: () => {},
  logSecurityEvent: () => {}
};

// Middleware factory (returns empty array)
export const createRBACMiddleware = () => [];

// Configuration utility
export const configureRBACMiddleware = (updates: Partial<typeof rbacMiddlewareConfig>) => {
  Object.assign(rbacMiddlewareConfig, updates);
  return rbacMiddlewareConfig;
};

// Type definitions
export type RBACMiddlewareConfig = typeof rbacMiddlewareConfig;
export type PermissionConfig = { enabled: boolean };
export type AccessControlConfig = { enabled: boolean };
export type AuditConfig = { enabled: boolean }; 