# Development Access Guide

## Overview

During development, you need to access the workspace without going through the full authentication flow. This guide explains how to bypass the middleware protection for development purposes.

## Methods to Access Workspace

### 1. Development Access Component (Recommended)

A development access component appears in the bottom-right corner of all pages during development. It provides two options:

#### Option A: Bypass Middleware
- **What it does**: Adds `?dev=true` query parameter to bypass middleware protection
- **URL**: `http://localhost:3000/workspace?dev=true`
- **Use case**: Quick access without setting up authentication data

#### Option B: Mock Authentication
- **What it does**: Sets mock user data in localStorage and cookies, then redirects to workspace
- **URL**: `http://localhost:3000/workspace`
- **Use case**: Test features that require authentication data

### 2. Manual URL Access

You can manually add the query parameter to any workspace URL:

```
http://localhost:3000/workspace?dev=true
http://localhost:3000/workspace/property-management?dev=true
http://localhost:3000/workspace/settings/manage-plan?dev=true
```

### 3. Manual Authentication Setup

If you need to test with specific user data, you can manually set it in the browser console:

```javascript
// Set mock user data
const mockUser = {
  id: 'dev-user-1',
  email: 'developer@enxero.com',
  role: 'admin',
  permissions: ['read', 'write', 'admin']
};

const mockToken = 'dev-token-' + Date.now();

// Set in localStorage
localStorage.setItem('auth_token', mockToken);
localStorage.setItem('user', JSON.stringify(mockUser));

// Set in cookies
document.cookie = `auth_token=${mockToken}; path=/; max-age=${24 * 60 * 60}`;
document.cookie = `user_data=${JSON.stringify({
  id: mockUser.id,
  email: mockUser.email,
  role: mockUser.role,
  permissions: mockUser.permissions
})}; path=/; max-age=${24 * 60 * 60}`;

// Redirect to workspace
window.location.href = '/workspace';
```

## Security Notes

### Development Only
- The development bypass only works when `NODE_ENV === 'development'`
- The DevAccess component only appears in development mode
- These features are automatically disabled in production

### Middleware Protection
- The middleware still protects all routes in production
- The bypass is only available during development
- Always test authentication flows before deploying

## Troubleshooting

### Issue: Still getting redirected to login
**Solution**: Make sure you're using the correct URL with `?dev=true` parameter

### Issue: DevAccess component not appearing
**Solution**: 
1. Check that `NODE_ENV === 'development'`
2. Restart the development server
3. Clear browser cache

### Issue: Mock authentication not working
**Solution**:
1. Check browser console for errors
2. Verify localStorage and cookies are set correctly
3. Try the manual authentication setup method

## Production Deployment

When deploying to production:

1. **Remove development bypass**: The middleware will work normally
2. **Test authentication**: Ensure login flow works correctly
3. **Verify protection**: Confirm protected routes are properly secured

## Environment Variables

The development bypass uses these environment variables:

```bash
# .env.local
NODE_ENV=development  # Automatically set by Next.js
```

## Files Modified

- `src/middleware.ts` - Added development bypass logic
- `src/components/dev/DevAccess.tsx` - Development access component
- `src/components/layouts/ClientLayout.tsx` - Added DevAccess to layout

## Best Practices

1. **Use DevAccess component**: It's the easiest way to access workspace during development
2. **Test authentication flows**: Don't rely on bypass for testing auth features
3. **Clear data when needed**: Use browser dev tools to clear localStorage/cookies
4. **Document user scenarios**: Keep track of different user roles you need to test

## Quick Commands

```bash
# Start development server
npm run dev

# Access workspace with bypass
# Open: http://localhost:3000/workspace?dev=true

# Or use the DevAccess component on any page
``` 