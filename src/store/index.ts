import { configureStore } from '@reduxjs/toolkit';
import { unifiedStore } from './unified/unifiedReduxStore';
import authReducer from './slices/authSlice';
import subscriptionReducer from './slices/subscriptionSlice';
import { rbacReducer } from './slices/rbac';
import { 
  authMiddleware, 
  loggingMiddleware, 
  errorMiddleware, 
  persistenceMiddleware 
} from './middleware';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    subscription: subscriptionReducer,
    rbac: rbacReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }).concat([
      authMiddleware,
      loggingMiddleware,
      errorMiddleware,
      persistenceMiddleware,
    ]),
});

// Define types separately to avoid circular references
export type RootState = {
  auth: ReturnType<typeof authReducer>;
  subscription: ReturnType<typeof subscriptionReducer>;
  rbac: ReturnType<typeof rbacReducer>;
};
export type AppDispatch = typeof store.dispatch;

// Export unified store for backward compatibility
export { unifiedStore }; 