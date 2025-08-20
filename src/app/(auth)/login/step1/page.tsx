'use client';

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Input, Label } from "@/components/ui";
import { Form } from "@/components/ui/form";
import { AuthLayout } from "@/components/layout";
import { LoadingButton } from "@/components/common/loading-button";
import { useLoginStep1Form } from '@/hooks/forms/unifiedFormHook';
import { toast } from "@/components/ui/use-toast";
import { FAKE_CREDENTIALS } from '@/constants/fakeCredentials';

export default function LoginStep1() {
  const router = useRouter();
  const { isLoading, form, onSubmit } = useLoginStep1Form();

  const handleSubmit = form.handleSubmit(async (data) => {
    try {
      const success = await onSubmit(data);
      if (success) {
        router.push("/login/step2");
      }
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to validate company identifier",
        variant: "destructive",
      });
    }
  });

  return (
    <AuthLayout
      title="Welcome back!"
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
            <div className="text-xs text-muted-foreground bg-muted/20 p-2 rounded-md">
              <span className="font-medium">Demo Credentials:</span> {FAKE_CREDENTIALS.COMPANY_IDENTIFIER}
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

      <div className="text-sm text-center space-y-2 mt-8">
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