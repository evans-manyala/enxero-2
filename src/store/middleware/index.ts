// Export all custom middleware
export { authMiddleware } from './authMiddleware';
export { loggingMiddleware } from './loggingMiddleware';
export { errorMiddleware } from './errorMiddleware';
export { persistenceMiddleware } from './persistenceMiddleware';

// Export all middleware as an array for easy store configuration
export const customMiddleware = [
  'authMiddleware',
  'loggingMiddleware', 
  'errorMiddleware',
  'persistenceMiddleware'
] as const; 