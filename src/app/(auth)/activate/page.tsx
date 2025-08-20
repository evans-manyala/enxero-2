'use client';

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Input, Label } from "@/components/ui";
import { Form } from "@/components/ui/form";
import { AuthLayout } from "@/components/layout";
import { LoadingButton } from "@/components/common/loading-button";

import { useActivateAccountForm } from '@/hooks/forms/unifiedFormHook';


export default function ActivateAccount() {
  const router = useRouter();
  const { 
    isLoading, 
    form, 
    onSubmit
  } = useActivateAccountForm();

  const handleSubmit = form.handleSubmit(async (data) => {
    const success = await onSubmit(data);
    if (success) {
      router.push("/login/step1");
    }
  });

  return (
    <AuthLayout
      title="Set your username and password to activate your account."
      description={
        <>
          Already have an account?{" "}
          <Link href="/login/step1" className="text-primary hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <Form {...form}>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="token" required>Activation Token</Label>
            <Input
              id="token"
              type="text"
              placeholder="Enter your activation token"
              {...form.register("token")}
              className="border-0 border-b-2 border-muted-foreground/50 focus:border-primary focus:border-2 focus:rounded-md focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-200"
              aria-required="true"
            />
          </div>

          <div className="flex justify-end pt-8">
            <LoadingButton
              type="submit"
              isLoading={isLoading}
              className="w-40"
              onClick={() => void handleSubmit()}
            >
              Activate Account
            </LoadingButton>
          </div>
        </form>
      </Form>

      <div className="text-sm text-center space-y-2 mt-8">
        <div>
          Don&apos;t have an account?{" "}
          <Link href="/register" className="text-primary hover:underline">
            Sign up
          </Link>
        </div>
        <div>
          Forgot your password?{" "}
          <Link href="/forgot-password" className="text-primary hover:underline">
            Recover Password
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
} 