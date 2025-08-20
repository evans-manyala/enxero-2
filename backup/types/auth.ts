import { z } from "zod";
import {
  registerStep1Schema,
  registerStep2Schema,
  registerStep3Schema,
  recoverPasswordStep1Schema,
  recoverPasswordStep2Schema,
  recoverPasswordStep3Schema,
  activateAccountSchema,
} from "@/lib/validations/auth";
import { type LoginStep1FormData, type LoginStep2FormData, type LoginStep3FormData, type LoginStep4FormData } from "@/lib/validations/auth";

export type RegisterStep1FormData = z.infer<typeof registerStep1Schema>;
export type RegisterStep2FormData = z.infer<typeof registerStep2Schema>;
export type RegisterStep3FormData = z.infer<typeof registerStep3Schema>;

export type RecoverPasswordStep1FormData = z.infer<typeof recoverPasswordStep1Schema>;
export type RecoverPasswordStep2FormData = z.infer<typeof recoverPasswordStep2Schema>;
export type RecoverPasswordStep3FormData = z.infer<typeof recoverPasswordStep3Schema>;

export type ActivateAccountFormData = z.infer<typeof activateAccountSchema>;

export type { RecoverPasswordFormData } from "@/lib/validations/auth";
export type { ForgotPasswordFormData } from "@/lib/validations/auth";

export interface AuthError {
  code: string;
  message: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  image?: string;
}

export interface AuthResponse {
  success: boolean;
  error?: {
    code?: string;
    message: string;
  };
  data?: {
    token?: string;
    user?: User;
    secret?: string;
    recoveryCodes?: string[];
    companyIdentifier?: string;
    username?: string;
  };
}

export type { LoginStep1FormData, LoginStep2FormData, LoginStep3FormData, LoginStep4FormData }; 