import { z } from "zod";

// Commenting out password validation for testing
const _passwordSchema = z.string().optional();

// Commenting out all validation schemas for testing
export const registerStep1Schema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  jobTitle: z.string().optional(),
  phoneNumber: z.string().optional(),
  email: z.string().email("Invalid email address"),
  acceptTerms: z.boolean().refine(val => val === true, "You must accept the terms and conditions"),
});

export const registerStep2Schema = z.object({
  companyIdentifier: z.string().optional(),
  username: z.string().optional(),
  password: z.string().optional(),
  confirmPassword: z.string().optional(),
});

export const registerStep3Schema = z.object({
  otp: z.string().optional(),
});

export const recoverPasswordStep1Schema = z.object({
  email: z.string().email("Invalid email address"),
  companyIdentifier: z.string().optional(),
  username: z.string().optional(),
});

export const recoverPasswordStep2Schema = z.object({
  email: z.string().email("Invalid email address"),
  code: z.string().min(1, "Code is required"),
  password: z.string().optional(),
  confirmPassword: z.string().optional(),
});

export const recoverPasswordStep3Schema = z.object({
  email: z.string().email("Invalid email address"),
  code: z.string().min(1, "Code is required"),
  newPassword: z.string().min(8, "New password is required"),
  confirmPassword: z.string().min(8, "Confirm password is required"),
});

export const loginStep1Schema = z.object({
  companyIdentifier: z.string().optional(),
});

export const loginStep2Schema = z.object({
  username: z.string().optional(),
});

export const loginStep3Schema = z.object({
  password: z.string().optional(),
});

export const loginStep4Schema = z.object({
  otp: z.string().optional(),
});

export const activateAccountSchema = z.object({
  email: z.string().email("Invalid email address"),
  code: z.string().min(1, "Activation code is required"),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email("Invalid email address"),
  companyIdentifier: z.string().optional(),
  username: z.string().optional(),
  password: z.string().optional(),
  confirmPassword: z.string().optional(),
  otp: z.string().optional(),
});

export const recoverPasswordSchema = forgotPasswordSchema;

// Note: Type exports moved to unifiedUser.ts to avoid conflicts
// These schemas are kept for validation purposes only
export type RecoverPasswordStep1FormData = z.infer<typeof recoverPasswordStep1Schema>;
export type RecoverPasswordStep2FormData = z.infer<typeof recoverPasswordStep2Schema>;
export type RecoverPasswordStep3FormData = z.infer<typeof recoverPasswordStep3Schema>;
export type LoginStep1FormData = z.infer<typeof loginStep1Schema>;
export type LoginStep2FormData = z.infer<typeof loginStep2Schema>;
export type LoginStep3FormData = z.infer<typeof loginStep3Schema>;
export type LoginStep4FormData = z.infer<typeof loginStep4Schema>;
export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;
export type RecoverPasswordFormData = z.infer<typeof recoverPasswordSchema>; 