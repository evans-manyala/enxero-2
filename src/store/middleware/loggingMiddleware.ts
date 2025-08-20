import { Middleware } from '@reduxjs/toolkit';

export const loggingMiddleware: Middleware = (store) => (next) => (action) => {
  // Only log in development
  if (process.env.NODE_ENV === 'development') {
    // Type guard to check if action has type
    if (typeof action === 'object' && action !== null && 'type' in action) {
      const typedAction = action as { type: string; payload?: unknown };
      
      console.group(`🔄 Action: ${typedAction.type}`);
      console.log('📊 Previous State:', store.getState());
      console.log('🎯 Action:', typedAction);
    }
  }

  const result = next(action);

  if (process.env.NODE_ENV === 'development') {
    console.log('📈 Next State:', store.getState());
    console.groupEnd();
  }

  return result;
}; 