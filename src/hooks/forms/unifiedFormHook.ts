// Unified Form Hook Factory
// Consolidates all form hook patterns into a reusable, type-safe solution

import { useState, useCallback } from 'react';
import { useForm, UseFormReturn, FieldValues, DefaultValues } from 'react-hook-form';
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "@/components/ui/use-toast";
import { FAKE_CREDENTIALS } from '@/constants/fakeCredentials';

// Base form hook configuration
export interface FormHookConfig<T extends FieldValues> {
  schema: z.ZodSchema<T>;
  defaultValues: DefaultValues<T>;
  mode?: "onChange" | "onBlur" | "onSubmit" | "onTouched" | "all";
  onSubmit: (data: T) => Promise<boolean>;
  onError?: (error: Error) => void;
  successMessage?: string;
  errorMessage?: string;
}

// Form hook return type
export interface FormHookReturn<T extends FieldValues> {
  form: UseFormReturn<T>;
  isLoading: boolean;
  onSubmit: (data: T) => Promise<boolean>;
  reset: () => void;
  setLoading: (loading: boolean) => void;
}

// Generic form hook factory
export function createFormHook<T extends FieldValues>(
  config: FormHookConfig<T>
): () => FormHookReturn<T> {
  return () => {
    const [isLoading, setIsLoading] = useState(false);

    const form = useForm<T>({
      resolver: zodResolver(config.schema),
      defaultValues: config.defaultValues,
      mode: config.mode || "onChange",
    });

    const onSubmit = useCallback(
      async (data: T): Promise<boolean> => {
        setIsLoading(true);

        try {
          const success = await config.onSubmit(data);

          if (success && config.successMessage) {
            toast({
              title: "Success",
              description: config.successMessage,
            });
          }

          return success;
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : config.errorMessage || "An error occurred";
          
          console.error("Form submission failed:", error);
          
          toast({
            title: "Error",
            description: errorMessage,
            variant: "destructive",
          });

          config.onError?.(error instanceof Error ? error : new Error(errorMessage));
          return false;
        } finally {
          setIsLoading(false);
        }
      },
      []
    );

    const reset = useCallback(() => {
      form.reset();
    }, [form]);

    const setLoading = useCallback((loading: boolean) => {
      setIsLoading(loading);
    }, []);

    return {
      form,
      isLoading,
      onSubmit,
      reset,
      setLoading,
    };
  };
}

// Auth-specific form hooks
export const useLoginStep1Form = createFormHook({
  schema: z.object({
    companyIdentifier: z.string().min(1, "Company identifier is required"),
  }),
  defaultValues: {
    companyIdentifier: FAKE_CREDENTIALS.COMPANY_IDENTIFIER,
  },
  onSubmit: async (data) => {
    const { unifiedAuthService } = await import("@/services/auth/unifiedAuthService");
    const response = await unifiedAuthService.validateCompanyIdentifier(data.companyIdentifier);
    return response.success;
  },
  errorMessage: "Invalid Company Identifier",
});

export const useLoginStep2Form = createFormHook({
  schema: z.object({
    username: z.string().min(1, "Username is required"),
  }),
  defaultValues: {
    username: FAKE_CREDENTIALS.USERNAME,
  },
  onSubmit: async (data) => {
    const { unifiedAuthService } = await import("@/services/auth/unifiedAuthService");
    const response = await unifiedAuthService.validateUsername(data.username);
    return response.success;
  },
  errorMessage: "Invalid username",
});

export const useLoginStep3Form = createFormHook({
  schema: z.object({
    password: z.string().min(1, "Password is required"),
  }),
  defaultValues: {
    password: FAKE_CREDENTIALS.PASSWORD,
  },
  onSubmit: async (data) => {
    const { unifiedAuthService } = await import("@/services/auth/unifiedAuthService");
    const response = await unifiedAuthService.validatePassword(data.password);
    return response.success;
  },
  errorMessage: "Invalid password",
});

export const useLoginStep4Form = createFormHook({
  schema: z.object({
    otp: z.string().min(1, "OTP is required"),
  }),
  defaultValues: {
    otp: FAKE_CREDENTIALS.OTP,
  },
  onSubmit: async (data) => {
    const { unifiedAuthService } = await import("@/services/auth/unifiedAuthService");
    const response = await unifiedAuthService.validateOTP(data.otp);
    return response.success;
  },
  errorMessage: "Invalid OTP",
});

export const useRegisterStep1Form = createFormHook({
  schema: z.object({
    companyFullName: z.string().min(1, "Company full name is required"),
    companyShortName: z.string().min(1, "Company short name is required"),
    companyWorkPhone: z.string().min(1, "Company work phone is required"),
    companyCity: z.string().min(1, "Company city is required"),
    yourFullName: z.string().min(1, "Your full name is required"),
    yourJobTitle: z.string().min(1, "Your job title is required"),
    yourPhoneNumber: z.string().min(1, "Your phone number is required"),
    yourEmail: z.string().email("Invalid email address"),
  }),
  defaultValues: {
    companyFullName: "",
    companyShortName: "",
    companyWorkPhone: "",
    companyCity: "",
    yourFullName: "",
    yourJobTitle: "",
    yourPhoneNumber: "",
    yourEmail: "",
  },
  onSubmit: async (data) => {
    const { unifiedAuthService } = await import("@/services/auth/unifiedAuthService");
    const response = await unifiedAuthService.registerStep1(data);
    return response.success;
  },
  errorMessage: "Registration step 1 failed",
});

export const useRegisterStep2Form = createFormHook({
  schema: z.object({
    username: z.string().min(1, "Username is required"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
    agreeToTerms: z.boolean().refine((val) => val === true, {
      message: "You must agree to the terms and conditions",
    }),
  }).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  }),
  defaultValues: {
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeToTerms: false,
  },
  onSubmit: async (data) => {
    const { unifiedAuthService } = await import("@/services/auth/unifiedAuthService");
    const response = await unifiedAuthService.registerStep2(data);
    return response.success;
  },
  errorMessage: "Registration step 2 failed",
});

// Custom hook for step2 with password generation functionality
export const useRegisterStep2WithPassword = () => {
  const [generatedPassword, setGeneratedPassword] = useState("");
  const [showGeneratedPassword, setShowGeneratedPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const form = useForm({
    resolver: zodResolver(z.object({
      username: z.string().min(1, "Username is required"),
      email: z.string().email("Invalid email address"),
      password: z.string().min(8, "Password must be at least 8 characters"),
      confirmPassword: z.string().min(1, "Please confirm your password"),
      agreeToTerms: z.boolean().refine((val) => val === true, {
        message: "You must agree to the terms and conditions",
      }),
    }).refine((data) => data.password === data.confirmPassword, {
      message: "Passwords don't match",
      path: ["confirmPassword"],
    })),
    defaultValues: {
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
      agreeToTerms: false,
    },
  });

  const [isLoading, setIsLoading] = useState(false);

  const generatePassword = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
    let result = "";
    for (let i = 0; i < 12; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setGeneratedPassword(result);
    form.setValue("password", result);
    form.setValue("confirmPassword", result);
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      // You could add a toast notification here
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  const pasteFromClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText();
      form.setValue("password", text);
      form.setValue("confirmPassword", text);
    } catch (err) {
      console.error("Failed to paste text: ", err);
    }
  };

  const onSubmit = async (data: { username: string; email: string; password: string; confirmPassword: string; agreeToTerms: boolean }) => {
    setIsLoading(true);
    try {
      const { unifiedAuthService } = await import("@/services/auth/unifiedAuthService");
      const response = await unifiedAuthService.registerStep2(data);
      return response.success;
    } catch (error) {
      console.error("Registration step 2 failed:", error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    form,
    isLoading,
    generatedPassword,
    generatePassword,
    copyToClipboard,
    pasteFromClipboard,
    onSubmit,
    showGeneratedPassword,
    setShowGeneratedPassword,
    showPassword,
    setShowPassword,
    showConfirmPassword,
    setShowConfirmPassword,
  };
};

export const useRegisterStep3Form = createFormHook({
  schema: z.object({
    otp: z.string().min(6, "Please enter the 6-digit code").max(6, "Please enter the 6-digit code"),
  }),
  defaultValues: {
    otp: "",
  },
  onSubmit: async (data) => {
    const { unifiedAuthService } = await import("@/services/auth/unifiedAuthService");
    const _response = await unifiedAuthService.verifyTwoFactorAuth(data.otp);
    return true;
  },
  errorMessage: "Two-factor authentication verification failed",
});

export const useRecoverPasswordStep1Form = createFormHook({
  schema: z.object({
    email: z.string().email("Invalid email address"),
  }),
  defaultValues: {
    email: "",
  },
  onSubmit: async (data) => {
    const { unifiedAuthService } = await import("@/services/auth/unifiedAuthService");
    const response = await unifiedAuthService.recoverPasswordStep1(data);
    return response.success;
  },
  errorMessage: "Password recovery step 1 failed",
});

export const useRecoverPasswordStep2Form = createFormHook({
  schema: z.object({
    username: z.string().min(1, "Username is required"),
    otp: z.string().min(1, "OTP is required"),
  }),
  defaultValues: {
    username: "",
    otp: "",
  },
  onSubmit: async (data) => {
    const { unifiedAuthService } = await import("@/services/auth/unifiedAuthService");
    const response = await unifiedAuthService.recoverPasswordStep2(data);
    return response.success;
  },
  errorMessage: "Password recovery step 2 failed",
});

export const useRecoverPasswordStep3Form = createFormHook({
  schema: z.object({
    otp: z.string().min(1, "OTP is required"),
    newPassword: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  }).refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  }),
  defaultValues: {
    otp: "",
    newPassword: "",
    confirmPassword: "",
  },
  onSubmit: async (data) => {
    const { unifiedAuthService } = await import("@/services/auth/unifiedAuthService");
    const response = await unifiedAuthService.recoverPasswordStep3(data);
    return response.success;
  },
  errorMessage: "Password recovery step 3 failed",
});

export const useForgotPasswordForm = createFormHook({
  schema: z.object({
    email: z.string().email("Invalid email address"),
  }),
  defaultValues: {
    email: "",
  },
  onSubmit: async (data) => {
    const { unifiedAuthService } = await import("@/services/auth/unifiedAuthService");
    await unifiedAuthService.forgotPasswordEmail(data.email);
    return true; // Assuming success if no error thrown
  },
  successMessage: "Password reset email sent successfully",
  errorMessage: "Failed to send password reset email",
});

export const useActivateAccountForm = createFormHook({
  schema: z.object({
    token: z.string().min(1, "Token is required"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  }).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  }),
  defaultValues: {
    token: "",
    password: "",
    confirmPassword: "",
  },
  onSubmit: async (data) => {
    const { unifiedAuthService } = await import("@/services/auth/unifiedAuthService");
    const response = await unifiedAuthService.activateAccount(data);
    return response.success;
  },
  errorMessage: "Account activation failed",
});

// Business form hooks
export const useBlockForm = createFormHook({
  schema: z.object({
    name: z.string().min(1, "Block name is required"),
    description: z.string().optional(),
    propertyId: z.string().min(1, "Property is required"),
  }),
  defaultValues: {
    name: "",
    description: "",
    propertyId: "",
  },
  onSubmit: async (_data) => {
    // Implementation would depend on your block service
    return true;
  },
  errorMessage: "Failed to save block",
});

export const useUnitForm = createFormHook({
  schema: z.object({
    name: z.string().min(1, "Unit name is required"),
    description: z.string().optional(),
    blockId: z.string().min(1, "Block is required"),
  }),
  defaultValues: {
    name: "",
    description: "",
    blockId: "",
  },
  onSubmit: async (_data) => {
    // Implementation would depend on your unit service
    return true;
  },
  errorMessage: "Failed to save unit",
});

export const useResidentForm = createFormHook({
  schema: z.object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    email: z.string().email("Invalid email address"),
    phone: z.string().optional(),
    unitId: z.string().min(1, "Unit is required"),
  }),
  defaultValues: {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    unitId: "",
  },
  onSubmit: async (_data) => {
    // Implementation would depend on your resident service
    return true;
  },
  errorMessage: "Failed to save resident",
});

// Utility form hooks
export const useSearchForm = createFormHook({
  schema: z.object({
    query: z.string().optional(),
    filters: z.record(z.any()).optional(),
  }),
  defaultValues: {
    query: "",
    filters: {},
  },
  onSubmit: async (_data) => {
    // Implementation would depend on your search service
    return true;
  },
  errorMessage: "Search failed",
});

export const useFilterForm = createFormHook({
  schema: z.object({
    filters: z.record(z.any()).optional(),
    sortBy: z.string().optional(),
    sortOrder: z.enum(["asc", "desc"]).optional(),
  }),
  defaultValues: {
    filters: {},
    sortBy: "",
    sortOrder: "asc",
  },
  onSubmit: async (_data) => {
    // Implementation would depend on your filter service
    return true;
  },
  errorMessage: "Filter application failed",
}); 