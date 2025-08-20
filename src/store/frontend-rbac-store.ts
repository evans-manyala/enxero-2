import { create } from 'zustand';

interface FrontendRBACState {
  user: {
    id: string;
    role: string;
    permissions: string[];
    companyId: string;
    name?: string;
    email?: string;
  } | null;
  isLoading: boolean;
  error: string | null;
  
  // Simple actions
  setUser: (user: { id: string; role: string; permissions: string[]; companyId: string; name?: string; email?: string; } | null) => void;
  hasPermission: (permission: string) => boolean;
  hasRole: (role: string) => boolean;
  hasAnyPermission: (permissions: string[]) => boolean;
  hasAllPermissions: (permissions: string[]) => boolean;
  clearUser: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useFrontendRBACStore = create<FrontendRBACState>((set, get) => ({
  user: {
    id: 'mock-user-1',
    role: 'admin',
    permissions: [
      'read:properties',
      'write:properties', 
      'admin:system',
      'manage:users',
      'view:analytics',
      'manage:tickets',
      'view:reports',
      'manage:settings',
      // Patrol permissions for development
      'read:patrol-dashboard',
      'read:patrol-checkpoints',
      'read:patrol-routes',
      'read:patrol-analytics',
      'read:patrol-reports',
      'read:patrol-incidents',
      'write:patrol-checkpoints',
      'write:patrol-routes',
      'write:patrol-incidents',
      'manage:patrols',
      // Additional checkpoint permissions
      'read:checkpoints',
      'write:checkpoints',
      'manage:checkpoints',
      // Additional route permissions
      'read:routes',
      'write:routes',
      'create:routes',
      'manage:routes',
      // Additional alert permissions
      'read:alerts',
      'write:alerts',
      'create:alerts',
      'manage:alerts',
      // Additional patrol execution permissions
      'read:own-patrols',
      'write:own-patrols',
      'execute:patrols',
      'manage:own-patrols',
      // Additional incident permissions
      'read:incidents',
      'write:incidents',
      'create:incidents',
      'manage:incidents',
      // Additional analytics permissions
      'read:analytics',
      'write:analytics',
      'manage:analytics',
      // Management permissions for user management
      'read:management',
      'create:management',
      'update:management',
      'delete:management',
      'manage:management',
      'admin:management',
      'export:management'
    ],
    companyId: 'mock-company-1',
    name: 'Admin User',
    email: 'admin@example.com'
  },
  isLoading: false,
  error: null,
  
  setUser: (user) => set({ user }),
  
  hasPermission: (permission) => {
    const { user } = get();
    return user?.permissions?.includes(permission) || false;
  },
  
  hasRole: (role) => {
    const { user } = get();
    return user?.role === role;
  },
  
  hasAnyPermission: (permissions) => {
    const { user } = get();
    return permissions.some(permission => 
      user?.permissions?.includes(permission)
    ) || false;
  },
  
  hasAllPermissions: (permissions) => {
    const { user } = get();
    return permissions.every(permission => 
      user?.permissions?.includes(permission)
    ) || false;
  },
  
  clearUser: () => set({ user: null }),
  
  setLoading: (loading) => set({ isLoading: loading }),
  
  setError: (error) => set({ error })
})); 