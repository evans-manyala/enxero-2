'use client';

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Input, Label } from "@/components/ui";
import { AuthLayout } from "@/components/layout";
import { LoadingButton } from "@/components/common/loading-button";
import { useRegisterStep1Form } from '@/hooks/forms/unifiedFormHook';


export default function RegisterStep1() {
  const router = useRouter();
  const { isLoading, form, onSubmit } = useRegisterStep1Form();

  const handleSubmit = form.handleSubmit(async (data) => {
    const success = await onSubmit(data);
    if (success) {
      router.push("/register/step2");
    }
  });

  return (
    <AuthLayout
      title="Create your account"
      description={
        <>
          Already have an account?{" "}
          <Link href="/login/step1" className="text-primary hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Company Information Section */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-foreground">Company Information</h3>
          
          <div className="space-y-2">
            <Label htmlFor="companyFullName" required>Company Full Name</Label>
            <Input
              id="companyFullName"
              type="text"
              placeholder="Enter your company's full legal name"
              {...form.register("companyFullName")}
              aria-required="true"
            />
            {form.formState.errors.companyFullName && (
              <p className="text-sm text-destructive">
                {form.formState.errors.companyFullName.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="companyShortName" required>Company Short Name</Label>
            <Input
              id="companyShortName"
              type="text"
              placeholder="Enter your company's short name or abbreviation"
              {...form.register("companyShortName")}
              aria-required="true"
            />
            {form.formState.errors.companyShortName && (
              <p className="text-sm text-destructive">
                {form.formState.errors.companyShortName.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="companyWorkPhone" required>Company Work Phone</Label>
            <Input
              id="companyWorkPhone"
              type="tel"
              placeholder="Enter your company's main phone number"
              {...form.register("companyWorkPhone")}
              aria-required="true"
            />
            {form.formState.errors.companyWorkPhone && (
              <p className="text-sm text-destructive">
                {form.formState.errors.companyWorkPhone.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="companyCity" required>Company City</Label>
            <Input
              id="companyCity"
              type="text"
              placeholder="Enter your company's city"
              {...form.register("companyCity")}
              aria-required="true"
            />
            {form.formState.errors.companyCity && (
              <p className="text-sm text-destructive">
                {form.formState.errors.companyCity.message}
              </p>
            )}
          </div>
        </div>

        {/* Personal Information Section */}
        <div className="space-y-4 pt-4">
          <h3 className="text-lg font-medium text-foreground">Your Information</h3>
          
          <div className="space-y-2">
            <Label htmlFor="yourFullName" required>Your Full Name</Label>
            <Input
              id="yourFullName"
              type="text"
              placeholder="Enter your full name"
              {...form.register("yourFullName")}
              aria-required="true"
            />
            {form.formState.errors.yourFullName && (
              <p className="text-sm text-destructive">
                {form.formState.errors.yourFullName.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="yourJobTitle" required>Your Job Title</Label>
            <Input
              id="yourJobTitle"
              type="text"
              placeholder="Enter your job title or position"
              {...form.register("yourJobTitle")}
              aria-required="true"
            />
            {form.formState.errors.yourJobTitle && (
              <p className="text-sm text-destructive">
                {form.formState.errors.yourJobTitle.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="yourPhoneNumber" required>Your Phone Number</Label>
            <Input
              id="yourPhoneNumber"
              type="tel"
              placeholder="Enter your phone number"
              {...form.register("yourPhoneNumber")}
              aria-required="true"
            />
            {form.formState.errors.yourPhoneNumber && (
              <p className="text-sm text-destructive">
                {form.formState.errors.yourPhoneNumber.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="yourEmail" required>Your Email</Label>
            <Input
              id="yourEmail"
              type="email"
              placeholder="Enter your email address"
              {...form.register("yourEmail")}
              aria-required="true"
            />
            {form.formState.errors.yourEmail && (
              <p className="text-sm text-destructive">
                {form.formState.errors.yourEmail.message}
              </p>
            )}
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

      <div className="text-sm text-center mt-8">
        Already have an account?{" "}
        <Link href="/login/step1" className="text-primary hover:underline">
          Sign in
        </Link>
      </div>

      <div className="text-sm text-center space-y-2 mt-4">
        <div>
          Need to activate your account?{" "}
          <Link href="/activate" className="text-primary hover:underline">
            Activate Account
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
} 