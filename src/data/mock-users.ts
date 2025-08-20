export interface MockUser {
  id: string;
  role: string;
  permissions: string[];
  companyId: string;
  name: string;
  email: string;
}

export const mockUsers: Record<string, MockUser> = {
  super_admin: {
    id: 'super-admin-1',
    role: 'super_admin',
    permissions: [
      'read:properties',
      'write:properties', 
      'admin:system',
      'manage:users',
      'view:analytics',
      'manage:tickets',
      'view:reports',
      'manage:settings',
      'super_admin:system'
    ],
    companyId: 'company-1',
    name: 'Super Admin',
    email: 'superadmin@example.com'
  },
  
  admin: {
    id: 'admin-1',
    role: 'admin',
    permissions: [
      'read:properties',
      'write:properties', 
      'admin:system',
      'manage:users',
      'view:analytics',
      'manage:tickets',
      'view:reports',
      'manage:settings'
    ],
    companyId: 'company-1',
    name: 'Admin User',
    email: 'admin@example.com'
  },
  
  manager: {
    id: 'manager-1',
    role: 'manager',
    permissions: [
      'read:properties',
      'write:properties',
      'view:analytics',
      'manage:tickets',
      'view:reports'
    ],
    companyId: 'company-1',
    name: 'Manager User',
    email: 'manager@example.com'
  },
  
  user: {
    id: 'user-1',
    role: 'user',
    permissions: [
      'read:properties'
    ],
    companyId: 'company-1',
    name: 'Regular User',
    email: 'user@example.com'
  },
  
  guest: {
    id: 'guest-1',
    role: 'guest',
    permissions: [],
    companyId: 'company-1',
    name: 'Guest User',
    email: 'guest@example.com'
  }
};

// Helper function to get user by role
export const getUserByRole = (role: string): MockUser | null => {
  return Object.values(mockUsers).find(user => user.role === role) || null;
};

// Helper function to get user by ID
export const getUserById = (id: string): MockUser | null => {
  return mockUsers[id] || null;
};

// Helper function to get all users
export const getAllUsers = (): MockUser[] => {
  return Object.values(mockUsers);
};

// Helper function to get users by company
export const getUsersByCompany = (companyId: string): MockUser[] => {
  return Object.values(mockUsers).filter(user => user.companyId === companyId);
}; 