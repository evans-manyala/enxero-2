import { Middleware } from '@reduxjs/toolkit';

export const persistenceMiddleware: Middleware = (store) => (next) => (action) => {
  const result = next(action);
  
  // Type guard to check if action has type
  if (typeof action === 'object' && action !== null && 'type' in action) {
    const typedAction = action as { type: string; payload?: unknown };
    
    // Save auth state to localStorage
    if (typedAction.type?.startsWith('auth/')) {
      const authState = store.getState().auth;
      localStorage.setItem('redux_auth_state', JSON.stringify(authState));
    }
    
    // Save subscription state to localStorage
    if (typedAction.type?.startsWith('subscription/')) {
      const subscriptionState = store.getState().subscription;
      localStorage.setItem('redux_subscription_state', JSON.stringify(subscriptionState));
    }
  }
  
  return result;
}; 