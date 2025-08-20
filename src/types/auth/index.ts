// Explicit exports to avoid naming conflicts
export * from './unifiedUser';
export * from './role';
export type {
  FeatureAccess,
  Feature,
  FeatureCategory,
  // Note: UserFeatureAccess from feature.ts conflicts with unifiedUser.ts
  // Use the one from unifiedUser.ts for consistency
} from './feature';
