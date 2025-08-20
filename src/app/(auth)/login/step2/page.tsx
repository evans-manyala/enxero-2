'use client';

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Input, Label } from "@/components/ui";
import { Form } from "@/components/ui/form";
import { AuthLayout } from "@/components/layout";
import { LoadingButton } from "@/components/common/loading-button";
import { useLoginStep2Form } from '@/hooks/forms/unifiedFormHook';
import { FAKE_CREDENTIALS } from '@/constants/fakeCredentials';

export default function LoginStep2() {
  const router = useRouter();
  const { isLoading, form, onSubmit } = useLoginStep2Form();

  const handleSubmit = form.handleSubmit(async (data) => {
    const success = await onSubmit(data);
    if (success) {
      router.push("/login/step3");
    }
  });

  return (
    <AuthLayout
      title="Enter your Username"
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
            <Label htmlFor="username" required>Username</Label>
            <Input
              id="username"
              type="text"
              placeholder="Enter your username"
              {...form.register("username")}
              aria-required="true"
            />
            <div className="text-xs text-muted-foreground bg-muted/20 p-2 rounded-md">
              <span className="font-medium">Demo Credentials:</span> {FAKE_CREDENTIALS.USERNAME}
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

      <div className="space-y-2 text-sm text-center mt-8">
        <div>
          Need to activate your account?{" "}
          <Link href="/activate" className="text-primary hover:underline">
            Sign up
          </Link>
        </div>
        <div>
          Forgot your password?{" "}
          <Link href="/forgot-password" className="text-primary hover:underline">
            Recover password
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
} 