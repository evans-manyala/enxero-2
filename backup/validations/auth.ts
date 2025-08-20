import { z } from "zod";

// Commenting out password validation for testing
const _passwordSchema = z.string().optional();

// Commenting out all validation schemas for testing
export const registerStep1Schema = z.object({
  companyIdentifier: z.string().optional(),
  companyFullName: z.string().optional(),
  companyShortName: z.string().optional(),
  companyWorkPhone: z.string().optional(),
  companyCity: z.string().optional(),
  fullName: z.string().optional(),
  jobTitle: z.string().optional(),
  phoneNumber: z.string().optional(),
  email: z.string().optional(),
  acceptTerms: z.boolean().optional(),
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
  companyIdentifier: z.string().optional(),
  username: z.string().optional(),
});

export const recoverPasswordStep2Schema = z.object({
  password: z.string().optional(),
  confirmPassword: z.string().optional(),
});

export const recoverPasswordStep3Schema = z.object({
  otp: z.string().optional(),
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
  companyIdentifier: z.string().optional(),
  username: z.string().optional(),
  password: z.string().optional(),
  confirmPassword: z.string().optional(),
});

export const forgotPasswordSchema = z.object({
  companyIdentifier: z.string().optional(),
  username: z.string().optional(),
  password: z.string().optional(),
  confirmPassword: z.string().optional(),
  otp: z.string().optional(),
});

export const recoverPasswordSchema = forgotPasswordSchema;

// Keep the type exports unchanged
export type RegisterStep1FormData = z.infer<typeof registerStep1Schema>;
export type RegisterStep2FormData = z.infer<typeof registerStep2Schema>;
export type RegisterStep3FormData = z.infer<typeof registerStep3Schema>;
export type RecoverPasswordStep1FormData = z.infer<typeof recoverPasswordStep1Schema>;
export type RecoverPasswordStep2FormData = z.infer<typeof recoverPasswordStep2Schema>;
export type RecoverPasswordStep3FormData = z.infer<typeof recoverPasswordStep3Schema>;
export type LoginStep1FormData = z.infer<typeof loginStep1Schema>;
export type LoginStep2FormData = z.infer<typeof loginStep2Schema>;
export type LoginStep3FormData = z.infer<typeof loginStep3Schema>;
export type LoginStep4FormData = z.infer<typeof loginStep4Schema>;
export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;
export type RecoverPasswordFormData = z.infer<typeof recoverPasswordSchema>; 