export const APP_CONFIG = {
  name: "Enxero",
  description: "Your business management solution",
  version: "1.0.0",
  api: {
    baseUrl: process.env.NEXT_PUBLIC_API_URL || (process.env.NODE_ENV === 'production' ? '/api' : 'https://jsonplaceholder.typicode.com'),
    timeout: 10000,
  },
  auth: {
    tokenKey: "auth_token",
    refreshTokenKey: "refresh_token",
    tokenExpiry: 24 * 60 * 60 * 1000, // 24 hours
  },
  validation: {
    password: {
      minLength: 18,
      requireUppercase: true,
      requireLowercase: true,
      requireNumber: true,
      requireSpecial: true,
    },
    username: {
      minLength: 3,
      maxLength: 50,
      pattern: /^[a-zA-Z0-9-_]+$/,
    },
    companyIdentifier: {
      minLength: 3,
      maxLength: 50,
      pattern: /^[a-zA-Z0-9-_]+$/,
    },
  },
} as const; 