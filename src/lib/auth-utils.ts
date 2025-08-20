/**
 * Client-side authentication utility functions
 */

export interface AuthToken {
  token: string;
  expiresAt: number;
  user: {
    id: string;
    email: string;
    role: string;
    permissions: string[];
  };
}

/**
 * Client-side authentication utilities
 */
export const clientAuthUtils = {
  /**
   * Set authentication data in localStorage and cookies
   */
  setAuthData: (token: string, user: { id: string; email: string; role: string; permissions?: string[] }) => {
    if (typeof window !== 'undefined') {
      // Store in localStorage for client-side access
      localStorage.setItem('auth_token', token);
      localStorage.setItem('user', JSON.stringify(user));
      
      // Set cookies for middleware access
      document.cookie = `auth_token=${token}; path=/; max-age=${24 * 60 * 60}`;
      document.cookie = `user_data=${JSON.stringify({
        id: user.id,
        email: user.email,
        role: user.role,
        permissions: user.permissions || [],
      })}; path=/; max-age=${24 * 60 * 60}`;
      
      // Debug logging in development
      if (process.env.NODE_ENV === 'development') {
        console.log('🔐 Auth data set:', { token: token.substring(0, 10) + '...', user });
      }
    }
  },

  /**
   * Clear authentication data from localStorage and cookies
   */
  clearAuthData: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user');
      
      // Clear cookies
      document.cookie = 'auth_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
      document.cookie = 'user_data=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    }
  },

  /**
   * Get authentication token from localStorage
   */
  getAuthToken: (): string | null => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('auth_token');
    }
    return null;
  },

  /**
   * Get user data from localStorage
   */
  getUserData: (): { id: string; email: string; role: string; permissions?: string[] } | null => {
    if (typeof window !== 'undefined') {
      const userData = localStorage.getItem('user');
      return userData ? JSON.parse(userData) : null;
    }
    return null;
  },

  /**
   * Check if user is authenticated (client-side)
   */
  isAuthenticated: (): boolean => {
    if (typeof window !== 'undefined') {
      return !!(localStorage.getItem('auth_token') || localStorage.getItem('user'));
    }
    return false;
  },

  /**
   * Check if user has specific permission (client-side)
   */
  hasPermission: (permission: string): boolean => {
    if (typeof window !== 'undefined') {
      const userData = clientAuthUtils.getUserData();
      return userData?.permissions?.includes(permission) || false;
    }
    return false;
  },

  /**
   * Check if user has any of the specified permissions (client-side)
   */
  hasAnyPermission: (permissions: string[]): boolean => {
    if (typeof window !== 'undefined') {
      const userData = clientAuthUtils.getUserData();
      return userData?.permissions?.some((perm: string) => permissions.includes(perm)) || false;
    }
    return false;
  },

  /**
   * Get user role (client-side)
   */
  getUserRole: (): string | null => {
    if (typeof window !== 'undefined') {
      const userData = clientAuthUtils.getUserData();
      return userData?.role || null;
    }
    return null;
  },
}; 