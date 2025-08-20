# Fake Credentials System

This document explains the fake credentials system implemented for the Enxero Platform login flow.

## Overview

The fake credentials system provides pre-filled demo credentials in all login steps to facilitate development, testing, and demonstrations. These credentials are always present in the input fields and can be used to quickly test the login flow.

## Available Credentials

### Primary Demo Credentials
- **Company Identifier**: `demo-company-123`
- **Username**: `demo.user@enxero.com`
- **Password**: `DemoPassword123!`
- **OTP**: `123456`

### Alternative Demo Credentials
- **Company Identifier**: `test-company-456`
- **Username**: `test.user@enxero.com`
- **Password**: `TestPassword456!`
- **OTP**: `654321`

## Login Flow Steps

The login process consists of 4 steps:

1. **Step 1**: Company Identifier validation
2. **Step 2**: Username validation
3. **Step 3**: Password validation
4. **Step 4**: OTP validation (2FA)

## Implementation Details

### Constants File
The fake credentials are defined in `src/constants/fakeCredentials.ts`:

```typescript
export const FAKE_CREDENTIALS = {
  COMPANY_IDENTIFIER: "demo-company-123",
  USERNAME: "demo.user@enxero.com",
  PASSWORD: "DemoPassword123!",
  OTP: "123456",
  // ... alternative credentials
};
```

### Form Hooks
The credentials are automatically pre-filled in the form hooks located in `src/hooks/forms/unifiedFormHook.ts`:

- `useLoginStep1Form` - Company Identifier
- `useLoginStep2Form` - Username
- `useLoginStep3Form` - Password
- `useLoginStep4Form` - OTP

### Visual Indicators
Each login step displays the current demo credentials below the input field in a subtle gray box with the label "Demo Credentials:".

### Development Helper Component
In development mode, the first login step includes a `FakeCredentialsHelper` component that provides:

- All credentials in one view
- Copy-to-clipboard functionality
- Password visibility toggle
- Switch between primary and alternative credentials
- Visual flow guide

## Usage

### For Developers
1. Navigate to `/login`
2. The credentials are automatically pre-filled
3. Use the development helper (visible in dev mode) to copy credentials
4. Click through each step to test the flow

### For Testing
1. Use the pre-filled credentials for automated testing
2. Switch between primary and alternative credentials using the refresh button
3. All credentials are valid for testing purposes

### For Demonstrations
1. The credentials are always visible and ready to use
2. No need to remember or type credentials manually
3. Professional presentation with clear demo indicators

## Security Notes

- These credentials are **NOT** for production use
- They are only active in development and testing environments
- The system includes clear visual indicators that these are demo credentials
- Real authentication should use proper security measures

## Customization

To modify the fake credentials:

1. Edit `src/constants/fakeCredentials.ts`
2. Update the `FAKE_CREDENTIALS` object
3. Add new alternative credential sets as needed
4. The changes will be reflected immediately in all login forms

## Environment Variables

The development helper component is only shown when `NODE_ENV === 'development'`, ensuring it doesn't appear in production builds.

## Troubleshooting

If credentials are not pre-filled:
1. Check that the form hooks are properly importing the constants
2. Verify the default values are set correctly
3. Ensure the constants file is properly exported
4. Check for any TypeScript compilation errors
