// Fake credentials for development and testing
// These credentials are always available in the login forms for easy testing

export const FAKE_CREDENTIALS = {
  // Step 1: Company Identifier
  COMPANY_IDENTIFIER: "demo-company-123",
  
  // Step 2: Username
  USERNAME: "demo.user@enxero.com",
  
  // Step 3: Password
  PASSWORD: "DemoPassword123!",
  
  // Step 4: OTP (if needed)
  OTP: "123456",
  
  // Additional test credentials
  ALTERNATIVE_CREDENTIALS: {
    COMPANY_IDENTIFIER: "test-company-456",
    USERNAME: "test.user@enxero.com",
    PASSWORD: "TestPassword456!",
    OTP: "654321"
  }
} as const;

// Helper function to get random fake credentials
export const getRandomFakeCredentials = () => {
  const isMain = Math.random() > 0.5;
  if (isMain) {
    return FAKE_CREDENTIALS;
  } else {
    // Return alternative credentials with the same structure
    return {
      COMPANY_IDENTIFIER: FAKE_CREDENTIALS.ALTERNATIVE_CREDENTIALS.COMPANY_IDENTIFIER,
      USERNAME: FAKE_CREDENTIALS.ALTERNATIVE_CREDENTIALS.USERNAME,
      PASSWORD: FAKE_CREDENTIALS.ALTERNATIVE_CREDENTIALS.PASSWORD,
      OTP: FAKE_CREDENTIALS.ALTERNATIVE_CREDENTIALS.OTP,
      ALTERNATIVE_CREDENTIALS: {
        COMPANY_IDENTIFIER: FAKE_CREDENTIALS.COMPANY_IDENTIFIER,
        USERNAME: FAKE_CREDENTIALS.USERNAME,
        PASSWORD: FAKE_CREDENTIALS.PASSWORD,
        OTP: FAKE_CREDENTIALS.OTP
      }
    } as const;
  }
};

// Helper function to get specific credential type
export const getFakeCredential = (type: keyof Omit<typeof FAKE_CREDENTIALS, 'ALTERNATIVE_CREDENTIALS'>) => {
  return FAKE_CREDENTIALS[type];
};
