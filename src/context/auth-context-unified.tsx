"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { User } from "@/types/auth";
import { UserRole } from "@/types/core";
import { AuthContextType } from "@/types/state";
import { clientAuthUtils } from "@/lib/auth-utils";
import { unifiedAuthService } from "@/services/auth/unifiedAuthService";
import { toast } from "@/components/ui/use-toast";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();

  // Initialize auth state on mount
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        setIsLoading(true);
        
        // Check for stored user data using the auth utils
        const storedUser = clientAuthUtils.getUserData();
        const token = clientAuthUtils.getAuthToken();
        
        if (storedUser && token) {
          // Create a proper User object with default values for missing properties
          const user: User = {
            id: storedUser.id,
            email: storedUser.email,
            firstName: 'User', // Default value since stored data doesn't include this
            lastName: 'User', // Default value since stored data doesn't include this
            otherNames: '',
            role: storedUser.role as UserRole,
            permissions: storedUser.permissions || [],
            isEmployee: true,
            isAdmin: false,
            idNumber: '',
            status: 'active',
            lastActive: new Date(),
            avatarUrl: undefined,
            organizationId: 'org-1',
            subscriptionFeatures: [],
            featureAccess: {},
            createdAt: new Date(),
            updatedAt: new Date(),
          };
          
          setUser(user);
          setIsAuthenticated(true);
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        // Clear any corrupted auth data
        clientAuthUtils.clearAuthData();
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    try {
      setIsLoading(true);
      
      // Use the unified auth service
      const response = await unifiedAuthService.login({ email, password });
      
      if (response.data) {
        const user = response.data;
        
        // Use the auth utils to set authentication data
        // The token is handled by the auth service, so we use a mock token for storage
        clientAuthUtils.setAuthData('mock-token', {
          id: user.id,
          email: user.email,
          role: user.role,
          permissions: user.permissions || [],
        });
        
        setUser(user);
        setIsAuthenticated(true);
        
        toast({
          title: "Success",
          description: "Logged in successfully",
        });
        
        router.push("/workspace");
      }
    } catch (error) {
      console.error("Login failed:", error);
      toast({
        title: "Error",
        description: "Login failed. Please try again.",
        variant: "destructive",
      });
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, [router]);

  const logout = useCallback(async () => {
    try {
      // Use the unified auth service for logout
      await unifiedAuthService.logout();
      
      setUser(null);
      setIsAuthenticated(false);
      clientAuthUtils.clearAuthData();
      
      toast({
        title: "Success",
        description: "Logged out successfully",
      });
      
      router.push("/login");
    } catch (error) {
      console.error("Logout failed:", error);
      // Force logout even if there's an error
      setUser(null);
      setIsAuthenticated(false);
      clientAuthUtils.clearAuthData();
      router.push("/login");
    }
  }, [router]);

  const refreshUser = useCallback(async () => {
    try {
      // Use the unified auth service to get current user
      const response = await unifiedAuthService.getCurrentUser();
      
      if (response.data) {
        setUser(response.data);
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error("Failed to refresh user:", error);
      // If refresh fails, logout the user
      logout();
    }
  }, [logout]);

  const value: AuthContextType = {
    user,
    setUser,
    login,
    logout,
    isLoading,
    isAuthenticated,
    refreshUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
} 