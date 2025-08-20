'use client';

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Input, Label } from "@/components/ui";
import { Form } from "@/components/ui/form";
import { AuthLayout } from "@/components/layout";
import { LoadingButton } from "@/components/common/loading-button";
import { Button } from '@/components/ui/unified';
import { Eye, EyeOff, Copy, RefreshCw, ClipboardPaste } from "lucide-react";
import { useRegisterStep2WithPassword } from '@/hooks/forms/unifiedFormHook';

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export default function RegisterStep2() {
  const router = useRouter();
  const {
    isLoading,
    generatedPassword,
    form,
    generatePassword,
    copyToClipboard,
    pasteFromClipboard,
    onSubmit,
    showGeneratedPassword,
    setShowGeneratedPassword,
    showPassword,
    setShowPassword,
    showConfirmPassword,
    setShowConfirmPassword,
  } = useRegisterStep2WithPassword();

  const handleSubmit = form.handleSubmit(async (data) => {
    const success = await onSubmit(data);
    if (success) {
      router.push("/register/step3");
    }
  });

  return (
    <AuthLayout
      title="Create your account"
      description="Set up your login credentials"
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
            {form.formState.errors.username && (
              <p className="text-sm text-destructive">
                {form.formState.errors.username.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" required>Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter your email address"
              {...form.register("email")}
              aria-required="true"
            />
            {form.formState.errors.email && (
              <p className="text-sm text-destructive">
                {form.formState.errors.email.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label>Generated Password</Label>
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                                 <Input
                   value={generatedPassword}
                   readOnly
                   type={showGeneratedPassword ? "text" : "password"}
                                       placeholder="Generate secure password"
                 />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <button
                          type="button"
                          onClick={() => copyToClipboard(generatedPassword)}
                          className="text-gray-500 hover:text-gray-700"
                          aria-label="Copy password"
                        >
                          <Copy className="h-4 w-4" />
                        </button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Copy Password</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>

                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <button
                          type="button"
                          onClick={() => setShowGeneratedPassword(!showGeneratedPassword)}
                          className="text-gray-500 hover:text-gray-700"
                          aria-label={showGeneratedPassword ? 'Hide password' : 'Show password'}
                        >
                          {showGeneratedPassword ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>{showGeneratedPassword ? 'Hide Password' : 'Show Password'}</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
              </div>
                             <TooltipProvider>
                 <Tooltip>
                   <TooltipTrigger asChild>
                     <Button
                       type="button"
                       variant="outline"
                       size="icon"
                       onClick={generatePassword}
                       aria-label="Generate password"
                     >
                       <RefreshCw className="h-4 w-4" />
                     </Button>
                   </TooltipTrigger>
                   <TooltipContent side="top" align="center" className="z-50">
                     <p>Generate Password</p>
                   </TooltipContent>
                 </Tooltip>
               </TooltipProvider>

            </div>
          </div>

                     <div className="space-y-2">
                          <Label htmlFor="password" required>Password</Label>
             <div className="relative">
               <Input
                 id="password"
                 type={showPassword ? "text" : "password"}
                 placeholder="Enter your password"
                 {...form.register("password")}
                 aria-required="true"
               />
               <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                 <TooltipProvider>
                   <Tooltip>
                     <TooltipTrigger asChild>
                       <button
                         type="button"
                         onClick={() => setShowPassword(!showPassword)}
                         className="text-gray-500 hover:text-gray-700"
                         aria-label={showPassword ? 'Hide password' : 'Show password'}
                       >
                         {showPassword ? (
                           <EyeOff className="h-4 w-4" />
                         ) : (
                           <Eye className="h-4 w-4" />
                         )}
                       </button>
                     </TooltipTrigger>
                     <TooltipContent>
                       <p>{showPassword ? 'Hide Password' : 'Show Password'}</p>
                     </TooltipContent>
                   </Tooltip>
                 </TooltipProvider>

                                   <TooltipProvider>
                     <Tooltip>
                       <TooltipTrigger asChild>
                         <button
                           type="button"
                           onClick={() => copyToClipboard(form.watch("password"))}
                           className="text-gray-500 hover:text-gray-700"
                           aria-label="Copy password"
                         >
                           <Copy className="h-4 w-4" />
                         </button>
                       </TooltipTrigger>
                       <TooltipContent>
                         <p>Copy Password</p>
                       </TooltipContent>
                     </Tooltip>
                   </TooltipProvider>

                   <TooltipProvider>
                     <Tooltip>
                       <TooltipTrigger asChild>
                         <button
                           type="button"
                           onClick={pasteFromClipboard}
                           className="text-gray-500 hover:text-gray-700"
                           aria-label="Paste from clipboard"
                         >
                           <ClipboardPaste className="h-4 w-4" />
                         </button>
                       </TooltipTrigger>
                       <TooltipContent>
                         <p>Paste from Clipboard</p>
                       </TooltipContent>
                     </Tooltip>
                   </TooltipProvider>
               </div>
             </div>
             {form.formState.errors.password && (
               <p className="text-sm text-destructive">
                 {form.formState.errors.password.message}
               </p>
             )}
           </div>

           <div className="space-y-2">
             <Label htmlFor="confirmPassword" required>Confirm Password</Label>
             <div className="relative">
               <Input
                 id="confirmPassword"
                 type={showConfirmPassword ? "text" : "password"}
                 placeholder="Confirm your password"
                 {...form.register("confirmPassword")}
                 aria-required="true"
               />
               <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                 <TooltipProvider>
                   <Tooltip>
                     <TooltipTrigger asChild>
                       <button
                         type="button"
                         onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                         className="text-gray-500 hover:text-gray-700"
                         aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                       >
                         {showConfirmPassword ? (
                           <EyeOff className="h-4 w-4" />
                         ) : (
                           <Eye className="h-4 w-4" />
                         )}
                       </button>
                     </TooltipTrigger>
                     <TooltipContent>
                       <p>{showConfirmPassword ? 'Hide Password' : 'Show Password'}</p>
                     </TooltipContent>
                   </Tooltip>
                 </TooltipProvider>

                                   <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <button
                          type="button"
                          onClick={() => copyToClipboard(form.watch("confirmPassword"))}
                          className="text-gray-500 hover:text-gray-700"
                          aria-label="Copy password"
                        >
                          <Copy className="h-4 w-4" />
                        </button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Copy Password</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>

                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <button
                          type="button"
                          onClick={pasteFromClipboard}
                          className="text-gray-500 hover:text-gray-700"
                          aria-label="Paste from clipboard"
                        >
                          <ClipboardPaste className="h-4 w-4" />
                        </button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Paste from Clipboard</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
               </div>
             </div>
             {form.formState.errors.confirmPassword && (
               <p className="text-sm text-destructive">
                 {form.formState.errors.confirmPassword.message}
               </p>
             )}
           </div>

          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="agreeToTerms"
              {...form.register("agreeToTerms")}
              className="rounded border-gray-300 text-primary focus:ring-2 focus:ring-primary/20"
              aria-required="true"
            />
            <Label htmlFor="agreeToTerms" required>
              I agree to the terms and conditions
            </Label>
          </div>
          {form.formState.errors.agreeToTerms && (
            <p className="text-sm text-destructive">
              {form.formState.errors.agreeToTerms.message}
            </p>
          )}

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
        Already have an account?{" "}
        <Link href="/login/step1" className="text-primary hover:underline">
          Sign in
        </Link>
      </div>
    </AuthLayout>
  );
} 