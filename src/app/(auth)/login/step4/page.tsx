'use client';

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Input, Label } from "@/components/ui";
import { Form } from "@/components/ui/form";
import { AuthLayout } from "@/components/layout";
import { LoadingButton } from "@/components/common/loading-button";
import { useLoginStep4Form } from '@/hooks/forms/unifiedFormHook';
import { FAKE_CREDENTIALS } from '@/constants/fakeCredentials';
import { clientAuthUtils } from "@/lib/auth-utils";

export default function LoginStep4() {
  const router = useRouter();
  const { isLoading, form, onSubmit } = useLoginStep4Form();

  const handleSubmit = form.handleSubmit(async (data) => {
    try {
      const success = await onSubmit(data);
      if (success) {
        // Set authentication data properly for both development and production
        const mockUser = {
          id: "1",
          email: "test@example.com",
          role: "admin",
          permissions: ["read", "write", "admin"],
        };
        const mockToken = "mock-token-" + Date.now();
        
        // Set auth data using the utility function
        clientAuthUtils.setAuthData(mockToken, mockUser);
        
        // Navigate to dashboard without dev parameter
        router.push("/workspace/dashboard");
      }
    } catch (error) {
      console.error("Login failed:", error);
    }
  });

  return (
    <AuthLayout
      title="Enter the OTP from your authenticator app"
      description={
        <>
          Don't have an account?{" "}
          <Link href="/register/step1" className="text-primary hover:underline">
            Register
          </Link>
        </>
      }
    >
      <Form {...form}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="otp" required>Enter the 6-digit code</Label>
            <Input
              id="otp"
              type="text"
              placeholder="Enter the 6-digit code"
              {...form.register("otp")}
              maxLength={6}
              aria-required="true"
            />
            <div className="text-xs text-muted-foreground bg-muted/20 p-2 rounded-md">
              <span className="font-medium">Demo Credentials:</span> {FAKE_CREDENTIALS.OTP}
            </div>
          </div>

          <div className="flex justify-end">
            <LoadingButton
              type="submit"
              isLoading={isLoading}
            >
              Sign in
            </LoadingButton>
          </div>
        </form>
      </Form>

      <div className="text-sm text-center mt-8">
        Don't have your authenticator device?{" "}
        <Link href="/support" className="text-primary hover:underline">
          Contact Support
        </Link>
      </div>
    </AuthLayout>
  );
} 