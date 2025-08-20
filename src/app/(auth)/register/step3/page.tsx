"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Input, Label } from "@/components/ui";
import { Form } from "@/components/ui/form";
import { AuthLayout } from "@/components/layout";
import { LoadingButton } from "@/components/common/loading-button";
import { Button } from "@/components/ui/unified";
import { useRegisterStep3Form } from '@/hooks/forms/unifiedFormHook';
import { unifiedAuthService } from "@/services/auth/unifiedAuthService";
import { Shield, Smartphone, Copy, RefreshCw, ChevronDown, ChevronUp, HelpCircle } from "lucide-react";
import { toast } from "@/components/ui/use-toast";

export default function RegisterStep3() {
  const router = useRouter();
  const { isLoading, form } = useRegisterStep3Form();
  const [qrCodeData, setQrCodeData] = useState<string>("");
  const [secretKey, setSecretKey] = useState<string>("");
  const [isGeneratingQR, setIsGeneratingQR] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [isInstructionsCollapsed, setIsInstructionsCollapsed] = useState(true);

  // Generate QR code on component mount
  useEffect(() => {
    generateQRCode();
  }, []);

  const generateQRCode = async () => {
    setIsGeneratingQR(true);
    try {
      const response = await unifiedAuthService.enableTwoFactorAuth();
      setQrCodeData(response.qrCode);
      setSecretKey(response.secret);
      toast({
        title: "QR Code Generated",
        description: "Scan the QR code with your authenticator app",
      });
    } catch (_error) {
      console.error("Failed to generate QR code:", _error);
      toast({
        title: "Error",
        description: "Failed to generate QR code. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsGeneratingQR(false);
    }
  };

  const copySecretKey = async () => {
    try {
      await navigator.clipboard.writeText(secretKey);
      toast({
        title: "Copied!",
        description: "Secret key copied to clipboard",
      });
    } catch (error) {
      console.error("Failed to copy secret key:", error);
    }
  };

  const handleSubmit = form.handleSubmit(async (data) => {
    try {
      // Verify the OTP with the backend
      await unifiedAuthService.verifyTwoFactorAuth(data.otp);
      setIsVerified(true);
      
      toast({
        title: "Success!",
        description: "Two-factor authentication setup completed",
      });
      
      // Navigate to login after successful verification
      setTimeout(() => {
        router.push("/login/step1");
      }, 1500);
    } catch {
      toast({
        title: "Verification Failed",
        description: "Invalid code. Please try again.",
        variant: "destructive",
      });
    }
  });

  return (
    <AuthLayout
      title="Set up Two-Factor Authentication"
      description="Secure your account with an authenticator app"
    >
      <div className="space-y-6">
        {/* QR Code Section */}
        <div className="bg-muted/20 rounded-lg p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-medium">Scan QR Code</h3>
          </div>
          
          <div className="flex flex-col items-center space-y-4">
            {isGeneratingQR ? (
              <div className="w-48 h-48 bg-muted rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-2 text-primary" />
                  <p className="text-sm text-muted-foreground">Generating QR Code...</p>
                </div>
              </div>
            ) : qrCodeData ? (
              <div className="text-center space-y-3">
                <div className="w-48 h-48 bg-white rounded-lg p-4 mx-auto border-2 border-dashed border-muted-foreground/30">
                  <Image 
                    src={qrCodeData} 
                    alt="QR Code for authenticator app" 
                    width={192}
                    height={192}
                    className="w-full h-full object-contain"
                  />
                </div>
                <p className="text-sm text-muted-foreground">
                  Scan this QR code with your authenticator app
                </p>
              </div>
            ) : (
              <div className="w-48 h-48 bg-muted rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <Smartphone className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">No QR Code Available</p>
                </div>
              </div>
            )}
          </div>

          {/* Secret Key Section */}
          {secretKey && (
            <div className="space-y-2">
              <Label className="text-sm font-medium">Manual Entry (if QR code doesn't work)</Label>
              <div className="flex items-center gap-2">
                <Input
                  value={secretKey}
                  readOnly
                  className="font-mono text-sm"
                />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={copySecretKey}
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          <Button
            type="button"
            variant="outline"
            onClick={generateQRCode}
            disabled={isGeneratingQR}
            className="w-full hover:bg-primary hover:text-primary-foreground border-primary text-primary"
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${isGeneratingQR ? 'animate-spin' : ''}`} />
            {isGeneratingQR ? 'Generating...' : 'Generate New QR Code'}
          </Button>
        </div>

        {/* Instructions */}
        <div className="bg-muted/30 border border-border rounded-lg overflow-hidden">
          <button
            type="button"
            onClick={() => setIsInstructionsCollapsed(!isInstructionsCollapsed)}
            className="w-full p-6 flex items-center justify-between hover:bg-muted/50 transition-colors"
          >
            <div className="flex items-center gap-2 flex-1 text-left">
              <HelpCircle className="h-5 w-5 text-primary" />
              <h4 className="text-base font-medium text-foreground">How to set up authenticator app</h4>
            </div>
            {isInstructionsCollapsed ? (
              <ChevronDown className="h-5 w-5 text-muted-foreground flex-shrink-0" />
            ) : (
              <ChevronUp className="h-5 w-5 text-muted-foreground flex-shrink-0" />
            )}
          </button>
          
          {!isInstructionsCollapsed && (
            <div className="px-6 pb-6 space-y-4">
              <ol className="text-sm text-muted-foreground space-y-3 list-decimal list-inside marker:text-primary marker:font-medium">
                <li className="pl-2">Download an authenticator app like Google Authenticator, Authy, or Microsoft Authenticator</li>
                <li className="pl-2">Open the app and tap "Add Account" or the "+" button</li>
                <li className="pl-2">Scan the QR code above with your phone's camera</li>
                <li className="pl-2">Or manually enter the secret key if scanning doesn't work</li>
                <li className="pl-2">Enter the 6-digit code from your app below to verify setup</li>
              </ol>
            </div>
          )}
        </div>

        {/* Verification Form */}
        <Form {...form}>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="otp" required>Enter 6-digit code from your authenticator app</Label>
              <Input
                id="otp"
                type="text"
                placeholder="000000"
                maxLength={6}
                {...form.register("otp")}
                className="text-center text-lg font-mono tracking-widest"
                aria-required="true"
              />
              {form.formState.errors.otp && (
                <p className="text-sm text-destructive">
                  {form.formState.errors.otp.message}
                </p>
              )}
            </div>

            <div className="flex justify-end">
                          <LoadingButton
              type="submit"
              isLoading={isLoading}
              disabled={isVerified}
            >
              {isVerified ? "Setup Complete!" : "Complete Setup"}
            </LoadingButton>
            </div>
          </form>
        </Form>
      </div>

      <div className="text-sm text-center mt-8">
        Already have an account?{" "}
        <Link href="/login/step1" className="text-primary hover:underline">
          Sign in
        </Link>
      </div>
    </AuthLayout>
  );
} 