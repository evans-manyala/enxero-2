import { Middleware } from '@reduxjs/toolkit';
import { RootState } from '../index';
import { clientAuthUtils } from '@/lib/auth-utils';

export const authMiddleware: Middleware<{}, RootState> = (_store) => (next) => (action) => {
  // Type guard to check if action has type and payload
  if (typeof action === 'object' && action !== null && 'type' in action) {
    const typedAction = action as { type: string; payload?: unknown };

    // Log auth actions in development
    if (process.env.NODE_ENV === 'development' && typedAction.type?.startsWith('auth/')) {
      console.log('🔐 Auth Action:', typedAction.type, typedAction.payload);
    }

    // Handle login success
    if (typedAction.type === 'auth/setUser' && typedAction.payload) {
      const user = typedAction.payload as { id: string; email: string; role: string; permissions?: string[] };
      
      // Set auth data in localStorage and cookies
      const mockToken = `redux_token_${Date.now()}`;
      clientAuthUtils.setAuthData(mockToken, user);
      
      console.log('✅ User logged in:', user.email);
    }

    // Handle logout
    if (typedAction.type === 'auth/logout') {
      // Clear auth data
      clientAuthUtils.clearAuthData();
      
      console.log('🚪 User logged out');
    }

    // Handle auth errors
    if (typedAction.type === 'auth/setError' && typedAction.payload) {
      console.error('❌ Auth Error:', typedAction.payload);
    }
  }

  return next(action);
}; 