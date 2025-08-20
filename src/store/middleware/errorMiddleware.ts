import { Middleware } from '@reduxjs/toolkit';

export const errorMiddleware: Middleware = (store) => (next) => (action) => {
  try {
    return next(action);
  } catch (error) {
    console.error('❌ Redux Error:', error);
    
    // Dispatch error action to store
    store.dispatch({
      type: 'app/setError',
      payload: error instanceof Error ? error.message : 'An unknown error occurred'
    });
    
    return action;
  }
}; 