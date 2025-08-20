# Redux Store Middleware Guide

## Overview

This document explains the Redux middleware implementation in the `src/store/middleware/` folder and how it enhances the state management system.

## What is Redux Middleware?

**Redux Middleware** is a function that sits between dispatching an action and the moment it reaches the reducer. It allows you to:

- **Intercept actions** before they reach reducers
- **Perform side effects** (API calls, logging, etc.)
- **Modify actions** or create new ones
- **Handle async operations** and errors

## Current Implementation

### **Folder Structure:**
```
src/store/middleware/
├── index.ts              # Export all middleware
├── authMiddleware.ts     # Handle auth-related actions
├── loggingMiddleware.ts  # Log actions in development
├── errorMiddleware.ts    # Handle errors gracefully
└── persistenceMiddleware.ts # Auto-save state to localStorage
```

### **1. Authentication Middleware (`authMiddleware.ts`)**

**Purpose:** Handle authentication-related actions and side effects

**Features:**
- ✅ **Auto-login integration** with auth utilities
- ✅ **Token management** (sets/clears auth tokens)
- ✅ **Development logging** for auth actions
- ✅ **Error handling** for auth failures

**What it does:**
```typescript
// When auth/setUser is dispatched
if (action.type === 'auth/setUser' && action.payload) {
  // Automatically sets auth data in localStorage and cookies
  clientAuthUtils.setAuthData(mockToken, user);
}

// When auth/logout is dispatched  
if (action.type === 'auth/logout') {
  // Clears all auth data
  clientAuthUtils.clearAuthData();
}
```

### **2. Logging Middleware (`loggingMiddleware.ts`)**

**Purpose:** Log all Redux actions and state changes in development

**Features:**
- ✅ **Action logging** with emojis for easy identification
- ✅ **State before/after** comparison
- ✅ **Development-only** (no production overhead)
- ✅ **Grouped console output** for better readability

**What it does:**
```typescript
// Logs every action in development
console.group(`🔄 Action: ${action.type}`);
console.log('📊 Previous State:', store.getState());
console.log('🎯 Action:', action);
// ... action is processed ...
console.log('📈 Next State:', store.getState());
console.groupEnd();
```

### **3. Error Handling Middleware (`errorMiddleware.ts`)**

**Purpose:** Catch and handle Redux errors gracefully

**Features:**
- ✅ **Error catching** for all Redux operations
- ✅ **Error logging** with detailed information
- ✅ **Error dispatching** to store for UI handling
- ✅ **Graceful degradation** (app doesn't crash)

**What it does:**
```typescript
try {
  return next(action);
} catch (error) {
  console.error('❌ Redux Error:', error);
  
  // Dispatch error to store
  store.dispatch({
    type: 'app/setError',
    payload: error.message
  });
}
```

### **4. Persistence Middleware (`persistenceMiddleware.ts`)**

**Purpose:** Automatically save state to localStorage

**Features:**
- ✅ **Auto-save auth state** to localStorage
- ✅ **Auto-save subscription state** to localStorage
- ✅ **Selective persistence** (only important state)
- ✅ **No performance impact** (runs after state updates)

**What it does:**
```typescript
// After any auth action
if (action.type?.startsWith('auth/')) {
  const authState = store.getState().auth;
  localStorage.setItem('redux_auth_state', JSON.stringify(authState));
}

// After any subscription action
if (action.type?.startsWith('subscription/')) {
  const subscriptionState = store.getState().subscription;
  localStorage.setItem('redux_subscription_state', JSON.stringify(subscriptionState));
}
```

## How Middleware Works

### **Middleware Chain:**
```
Action Dispatched → Middleware 1 → Middleware 2 → ... → Reducer → State Updated
```

### **In Your App:**
1. **Action dispatched** (e.g., `dispatch(setUser(user))`)
2. **Auth middleware** processes it (sets tokens, logs)
3. **Logging middleware** logs the action
4. **Error middleware** catches any errors
5. **Persistence middleware** saves to localStorage
6. **Reducer** updates the state
7. **Components** re-render with new state

## Usage Examples

### **1. Dispatching Auth Actions**

```typescript
import { useAppDispatch } from '@/store/hooks';
import { setUser, logout } from '@/store/slices/authSlice';

export function LoginComponent() {
  const dispatch = useAppDispatch();

  const handleLogin = async (credentials) => {
    try {
      const user = await loginAPI(credentials);
      
      // This triggers authMiddleware
      dispatch(setUser(user));
      
      // Middleware automatically:
      // - Sets auth tokens
      // - Logs the action
      // - Saves to localStorage
      
    } catch (error) {
      dispatch(setError(error.message));
    }
  };

  const handleLogout = () => {
    // This triggers authMiddleware
    dispatch(logout());
    
    // Middleware automatically:
    // - Clears auth tokens
    // - Logs the action
    // - Clears localStorage
  };
}
```

### **2. Viewing Middleware Logs**

In development, you'll see logs like:
```
🔐 Auth Action: auth/setUser {id: "1", email: "user@example.com", ...}
🔄 Action: auth/setUser
📊 Previous State: {auth: {user: null, isLoading: false, error: null}, ...}
🎯 Action: {type: "auth/setUser", payload: {id: "1", email: "user@example.com", ...}}
✅ User logged in: user@example.com
📈 Next State: {auth: {user: {id: "1", email: "user@example.com", ...}, ...}, ...}
```

### **3. Error Handling**

```typescript
// If an error occurs in Redux
try {
  dispatch(someAction());
} catch (error) {
  // errorMiddleware catches this and:
  // - Logs the error
  // - Dispatches app/setError
  // - App continues working
}
```

## Configuration

### **Store Setup:**

```typescript
// src/store/index.ts
import { configureStore } from '@reduxjs/toolkit';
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
```

### **Environment Variables:**

```bash
# .env.local
NODE_ENV=development  # Enables logging middleware
```

## Benefits

### **1. Automatic Auth Management**
- No need to manually handle tokens
- Automatic login/logout integration
- Consistent auth state across the app

### **2. Better Debugging**
- Clear action logs in development
- State before/after comparison
- Easy to track data flow

### **3. Error Resilience**
- App doesn't crash on Redux errors
- Errors are logged and handled
- Graceful degradation

### **4. State Persistence**
- Important state automatically saved
- Survives page refreshes
- No manual persistence code needed

## Best Practices

### **1. Middleware Order Matters**
```typescript
// ✅ Good: Error handling first, logging last
middleware: [
  errorMiddleware,    // Catch errors early
  authMiddleware,     // Handle auth
  persistenceMiddleware, // Save state
  loggingMiddleware,  // Log last (after all processing)
]
```

### **2. Development-Only Features**
```typescript
// ✅ Good: Only log in development
if (process.env.NODE_ENV === 'development') {
  console.log('Action:', action);
}
```

### **3. Type Safety**
```typescript
// ✅ Good: Type guards for actions
if (typeof action === 'object' && action !== null && 'type' in action) {
  const typedAction = action as { type: string; payload?: any };
  // Process action safely
}
```

### **4. Selective Persistence**
```typescript
// ✅ Good: Only save important state
if (action.type?.startsWith('auth/')) {
  // Only persist auth state, not UI state
}
```

## Troubleshooting

### **Common Issues:**

1. **Middleware not running:**
   - Check if middleware is added to store configuration
   - Verify action types match middleware conditions

2. **TypeScript errors:**
   - Use type guards for action checking
   - Avoid circular type references

3. **Performance issues:**
   - Ensure logging only runs in development
   - Limit persistence to essential state

4. **Auth not working:**
   - Check if authMiddleware is properly configured
   - Verify auth utilities are imported correctly

### **Debug Mode:**

```typescript
// Add to any middleware for debugging
const DEBUG = process.env.NODE_ENV === 'development';

if (DEBUG) {
  console.log('Middleware Debug:', { action, state: store.getState() });
}
```

## Future Enhancements

### **1. API Middleware**
```typescript
// For handling async API calls
export const apiMiddleware: Middleware = (store) => (next) => (action) => {
  if (action.type?.endsWith('/pending')) {
    // Show loading state
  }
  
  if (action.type?.endsWith('/fulfilled')) {
    // Hide loading, show success
  }
  
  if (action.type?.endsWith('/rejected')) {
    // Show error, handle retry
  }
  
  return next(action);
};
```

### **2. Analytics Middleware**
```typescript
// For tracking user actions
export const analyticsMiddleware: Middleware = (store) => (next) => (action) => {
  // Track important actions
  if (action.type === 'auth/setUser') {
    analytics.track('user_login');
  }
  
  return next(action);
};
```

### **3. Cache Middleware**
```typescript
// For caching API responses
export const cacheMiddleware: Middleware = (store) => (next) => (action) => {
  // Cache successful API calls
  if (action.type?.endsWith('/fulfilled')) {
    cache.set(action.meta?.cacheKey, action.payload);
  }
  
  return next(action);
};
```

## Summary

The `src/store/middleware/` folder contains **custom Redux middleware** that:

- **Enhances authentication** with automatic token management
- **Improves debugging** with comprehensive logging
- **Handles errors** gracefully without crashing the app
- **Persists important state** automatically to localStorage

This middleware system provides a **robust foundation** for state management that scales with your application's needs! 🚀 