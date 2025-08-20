'use client';

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Form } from "@/components/ui/form";
import { AuthLayout } from "@/components/layout";
import { LoadingButton } from "@/components/common/loading-button";
import { useLoginStep3Form } from '@/hooks/forms/unifiedFormHook';
import { FormField, Label } from "@/components/ui";
import { FAKE_CREDENTIALS } from '@/constants/fakeCredentials';

export default function LoginStep3() {
  const router = useRouter();
  const { isLoading, form, onSubmit } = useLoginStep3Form();

  const handleSubmit = form.handleSubmit(async (data) => {
    const success = await onSubmit(data);
    if (success) {
      router.push("/login/step4");
    }
  });

  return (
    <AuthLayout
      title="Enter your Password"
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
            <Label htmlFor="password" required>Password</Label>
            <FormField
              name="password"
              placeholder="Enter your password"
              control={form.control}
              error={form.formState.errors.password?.message}
              password
              showPasswordToggle
            />
            <div className="text-xs text-muted-foreground bg-muted/20 p-2 rounded-md">
              <span className="font-medium">Demo Credentials:</span> {FAKE_CREDENTIALS.PASSWORD}
            </div>
          </div>

          <div className="flex justify-end">
            <LoadingButton
              type="submit"
              isLoading={isLoading}
            >
              Continue
            </LoadingButton>
          </div>
        </form>
      </Form>

      <div className="text-sm text-center mt-8">
        Forgot your password?{" "}
        <Link href="/forgot-password" className="text-primary hover:underline">
          Recover password
        </Link>
      </div>
    </AuthLayout>
  );
} 