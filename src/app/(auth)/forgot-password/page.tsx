"use client"

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AuthLayout } from "@/components/layout/auth-layout";
import { FormField } from "@/components/ui/unified";
import { Label } from "@/components/ui/unified";
import { Input } from "@/components/ui/unified";
import { Button } from "@/components/ui/unified";
import { RefreshCw } from "lucide-react";

const forgotPasswordSchema = z.object({
  companyIdentifier: z.string().min(1, "Company identifier is required"),
  username: z.string().min(1, "Username is required"),
  password: z.string().min(18, "Password must be at least 18 characters"),
  confirmPassword: z.string().min(1, "Please confirm your password"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPassword() {
  const router = useRouter();
  const [success, setSuccess] = useState(false);

  const form = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      companyIdentifier: "",
      username: "",
      password: "",
      confirmPassword: "",
    },
  });

  const handleSubmit = form.handleSubmit(async (_data) => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setSuccess(true);
      setTimeout(() => {
        router.push("/login/step1");
      }, 2000);
    } catch (error) {
      console.error("Password reset failed:", error);
    }
  });

  const generateSecurePassword = () => {
    const length = 18;
    const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
    let password = "";
    for (let i = 0; i < length; i++) {
      password += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    form.setValue("password", password);
    form.setValue("confirmPassword", password);
  };

  const _password = form.watch("password");

  return (
    <AuthLayout
      title="Password recovery tool"
      description={
        <>
          Fill in the form to change your password.
          <br />
          Remember your password?{" "}
          <Link href="/login/step1" className="text-primary hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="companyIdentifier" required>Company Identifier</Label>
          <Input
            id="companyIdentifier"
            type="text"
            placeholder="Enter your company identifier"
            {...form.register("companyIdentifier")}
            aria-required="true"
          />
          {form.formState.errors.companyIdentifier && (
            <p className="text-sm text-destructive">
              {form.formState.errors.companyIdentifier.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="username" required>Your Username</Label>
          <Input
            id="username"
            type="text"
            placeholder="Enter your username"
            {...form.register("username")}
            aria-required="true"
          />
          {form.formState.errors.username && (
            <p className="text-sm text-destructive">
              {form.formState.errors.username.message}
            </p>
          )}
        </div>

                 <div className="space-y-2">
                      <Label required>Enter a new password</Label>
           <div className="relative">
             <FormField
               name="password"
               placeholder="Enter a new password"
               control={form.control}
               error={form.formState.errors.password?.message}
               password
               showPasswordToggle
             />
             <button
               type="button"
               onClick={generateSecurePassword}
               className="absolute right-12 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground transition-colors"
               aria-label="Generate secure password"
             >
               <RefreshCw className="h-4 w-4" />
             </button>
           </div>
         </div>

        <div className="space-y-2">
          <Label htmlFor="confirmPassword" required>Retype the password</Label>
          <FormField
            name="confirmPassword"
            placeholder="Retype your password"
            control={form.control}
            error={form.formState.errors.confirmPassword?.message}
            password
            showPasswordToggle
          />
        </div>

        <div className="space-y-4">
          <Button
            type="button"
            variant="outline"
            onClick={generateSecurePassword}
            className="w-full hover:bg-primary hover:text-primary-foreground border-primary text-primary"
          >
            Generate Secure Password
          </Button>

          <Button
            type="submit"
            className="w-full"
            disabled={form.formState.isSubmitting}
          >
            {form.formState.isSubmitting ? "Resetting Password..." : "Reset Password"}
          </Button>
        </div>

        {success && (
          <div className="p-4 bg-green-50 border border-green-200 rounded-md">
            <p className="text-green-800">
              Password reset successful! Redirecting to login...
            </p>
          </div>
        )}
      </form>
    </AuthLayout>
  );
} 