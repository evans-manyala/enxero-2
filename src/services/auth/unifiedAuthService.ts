import { apiClient } from "../api/client";
import { APP_CONFIG } from "@/constants/config";
import { UserRole } from "@/types/core/enums";
import { 
  AuthResponse, 
  RegisterStep1FormData, 
  RegisterStep2FormData, 
  RegisterStep3FormData, 
  RecoverPasswordStep1FormData, 
  RecoverPasswordStep2FormData, 
  RecoverPasswordStep3FormData, 
  ActivateAccountFormData, 
  ForgotPasswordFormData,
  LoginRequest,
  UserResponse
} from "@/types";
import { User } from '@/types/auth/unifiedUser';

export class UnifiedAuthService {
  private static instance: UnifiedAuthService;
  private baseUrl: string;

  private constructor() {
    this.baseUrl = APP_CONFIG.api.baseUrl;
  }

  public static getInstance(): UnifiedAuthService {
    if (!UnifiedAuthService.instance) {
      UnifiedAuthService.instance = new UnifiedAuthService();
    }
    return UnifiedAuthService.instance;
  }

  // ============================================================================
  // CORE AUTHENTICATION METHODS
  // ============================================================================

  async login(credentials: LoginRequest): Promise<UserResponse> {
    try {
      const response = await apiClient.post<User>('/auth/login', credentials);
      
      // Set token if provided in response
      if (response.data && 'token' in response.data) {
        const userData = response.data as User & { token: string };
        apiClient.setToken(userData.token);
      }
      
      return response;
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  }

  async logout(): Promise<void> {
    try {
      await apiClient.post<void>('/auth/logout', {});
    } finally {
      apiClient.clearToken();
    }
  }

  async getCurrentUser(): Promise<UserResponse> {
    return apiClient.get<User>('/auth/me');
  }

  async refreshToken(): Promise<UserResponse> {
    return apiClient.post<User>('/auth/refresh', {});
  }

  // ============================================================================
  // FORM VALIDATION METHODS (from auth.ts)
  // ============================================================================

  async validateCompanyIdentifier(companyIdentifier: string): Promise<AuthResponse> {
    // TODO: Implement actual API call
    return {
      success: true,
      data: {
        companyIdentifier,
      }
    };
  }

  async validateUsername(username: string): Promise<AuthResponse> {
    // TODO: Implement actual API call
    return {
      success: true,
      data: {
        username,
      }
    };
  }

  async validatePassword(_password: string): Promise<AuthResponse> {
    // TODO: Implement actual API call
    return {
      success: true,
      data: {
        token: "mock-token",
        user: {
          id: "1",
          email: "test@example.com",
          firstName: "Test",
          lastName: "User",
          otherNames: "",
          role: UserRole.USER,
          permissions: [],
          isEmployee: false,
          isAdmin: false,
          idNumber: "1234567890",
          status: "active",
          lastActive: new Date().toISOString(),
          organizationId: "org-1",
          subscriptionFeatures: [],
          featureAccess: {},
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      }
    };
  }

  async validateOTP(_otp: string): Promise<AuthResponse> {
    // TODO: Implement actual API call
    const mockToken = "mock-token-" + Date.now();
    const mockUser = {
      id: "1",
      email: "test@example.com",
      firstName: "Test",
      lastName: "User",
      otherNames: "",
      role: UserRole.USER,
      permissions: ["read", "write", "admin"],
      isEmployee: false,
      isAdmin: true,
      idNumber: "1234567890",
      status: "active",
      lastActive: new Date().toISOString(),
      organizationId: "org-1",
      subscriptionFeatures: [],
      featureAccess: {},
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Set the token in the API client for future requests
    apiClient.setToken(mockToken);

    return {
      success: true,
      data: {
        token: mockToken,
        user: mockUser
      }
    };
  }

  // ============================================================================
  // REGISTRATION METHODS (from auth.ts)
  // ============================================================================

  async registerStep1(_data: RegisterStep1FormData): Promise<AuthResponse> {
    // TODO: Implement actual API call
    return {
      success: true,
      data: {
        step: 1,
        message: "Step 1 completed successfully"
      }
    };
  }

  async registerStep2(_data: RegisterStep2FormData): Promise<AuthResponse> {
    // TODO: Implement actual API call
    return {
      success: true,
      data: {
        step: 2,
        message: "Step 2 completed successfully"
      }
    };
  }

  async registerStep3(_data: RegisterStep3FormData): Promise<AuthResponse> {
    // TODO: Implement actual API call
    return {
      success: true,
      data: {
        step: 3,
        message: "Registration completed successfully"
      }
    };
  }

  // ============================================================================
  // PASSWORD RECOVERY METHODS (from auth.ts)
  // ============================================================================

  async recoverPasswordStep1(_data: RecoverPasswordStep1FormData): Promise<AuthResponse> {
    // TODO: Implement actual API call
    return {
      success: true,
      data: {
        step: 1,
        message: "Password recovery step 1 completed"
      }
    };
  }

  async recoverPasswordStep2(_data: RecoverPasswordStep2FormData): Promise<AuthResponse> {
    // TODO: Implement actual API call
    return {
      success: true,
      data: {
        step: 2,
        message: "Password recovery step 2 completed"
      }
    };
  }

  async recoverPasswordStep3(_data: RecoverPasswordStep3FormData): Promise<AuthResponse> {
    // TODO: Implement actual API call
    return {
      success: true,
      data: {
        step: 3,
        message: "Password recovery completed"
      }
    };
  }

  // ============================================================================
  // ACCOUNT ACTIVATION METHODS (from auth.ts)
  // ============================================================================

  async activateAccount(_data: ActivateAccountFormData): Promise<AuthResponse> {
    // TODO: Implement actual API call
    return {
      success: true,
      data: {
        message: "Account activated successfully"
      }
    };
  }

  async forgotPassword(_data: ForgotPasswordFormData): Promise<AuthResponse> {
    // TODO: Implement actual API call
    return {
      success: true,
      data: {
        message: "Password reset email sent"
      }
    };
  }

  // ============================================================================
  // ADDITIONAL AUTH METHODS (from authService.ts)
  // ============================================================================

  async forgotPasswordEmail(email: string): Promise<{ message: string }> {
    const response = await apiClient.post<{ message: string }>('/auth/forgot-password', { email });
    return response.data;
  }

  async resetPassword(token: string, password: string): Promise<{ message: string }> {
    const response = await apiClient.post<{ message: string }>('/auth/reset-password', { token, password });
    return response.data;
  }

  async verifyEmail(token: string): Promise<{ message: string }> {
    const response = await apiClient.post<{ message: string }>('/auth/verify-email', { token });
    return response.data;
  }

  async changePassword(currentPassword: string, newPassword: string): Promise<{ message: string }> {
    const response = await apiClient.post<{ message: string }>('/auth/change-password', { 
      currentPassword, 
      newPassword 
    });
    return response.data;
  }

  async updateProfile(data: Partial<User>): Promise<UserResponse> {
    return apiClient.patch<User>('/auth/profile', data);
  }

  // ============================================================================
  // TWO-FACTOR AUTHENTICATION METHODS
  // ============================================================================

  async enableTwoFactorAuth(): Promise<{ qrCode: string; secret: string }> {
    const response = await apiClient.post<{ qrCode: string; secret: string }>('/auth/2fa/enable', {});
    return response.data;
  }

  async disableTwoFactorAuth(password: string): Promise<{ message: string }> {
    const response = await apiClient.post<{ message: string }>('/auth/2fa/disable', { password });
    return response.data;
  }

  async verifyTwoFactorAuth(code: string): Promise<{ message: string }> {
    const response = await apiClient.post<{ message: string }>('/auth/2fa/verify', { code });
    return response.data;
  }

  // ============================================================================
  // UTILITY METHODS
  // ============================================================================

  isAuthenticated(): boolean {
    return !!apiClient.getToken();
  }

  getToken(): string | null {
    return apiClient.getToken();
  }

  clearToken(): void {
    apiClient.clearToken();
  }
}

// Export singleton instance
export const unifiedAuthService = UnifiedAuthService.getInstance(); 