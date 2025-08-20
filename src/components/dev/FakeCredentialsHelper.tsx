'use client';

import { useState } from 'react';
import { FAKE_CREDENTIALS, getRandomFakeCredentials } from '@/constants/fakeCredentials';
import { Button, Card, CardContent, CardHeader, CardTitle, Badge } from '@/components/ui';
import { Copy, RefreshCw, Eye, EyeOff, ChevronDown, ChevronUp } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

interface FakeCredentialsHelperProps {
  className?: string;
}

export function FakeCredentialsHelper({ className = '' }: FakeCredentialsHelperProps) {
  const [showPasswords, setShowPasswords] = useState(false);
  const [currentCredentials, setCurrentCredentials] = useState<ReturnType<typeof getRandomFakeCredentials>>(FAKE_CREDENTIALS);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const copyToClipboard = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast({
        title: "Copied!",
        description: `${label} copied to clipboard`,
      });
    } catch (err) {
      console.error('Failed to copy text: ', err);
      toast({
        title: "Error",
        description: "Failed to copy to clipboard",
        variant: "destructive",
      });
    }
  };

  const refreshCredentials = () => {
    setCurrentCredentials(getRandomFakeCredentials());
    toast({
      title: "Refreshed!",
      description: "Switched to alternative demo credentials",
    });
  };

  const credentialFields = [
    { key: 'COMPANY_IDENTIFIER', label: 'Company Identifier', value: currentCredentials.COMPANY_IDENTIFIER },
    { key: 'USERNAME', label: 'Username', value: currentCredentials.USERNAME },
    { key: 'PASSWORD', label: 'Password', value: currentCredentials.PASSWORD, isPassword: true },
    { key: 'OTP', label: 'OTP', value: currentCredentials.OTP },
  ];

  return (
    <Card className={`bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200 ${className}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-xs">DEV</Badge>
            <CardTitle className="text-sm font-semibold text-blue-800">
              Demo Credentials Helper
            </CardTitle>
          </div>
          <div className="flex gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="h-8 w-8 p-0"
            >
              {isCollapsed ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowPasswords(!showPasswords)}
              className="h-8 w-8 p-0"
            >
              {showPasswords ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={refreshCredentials}
              className="h-8 w-8 p-0"
            >
              <RefreshCw className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <p className="text-xs text-blue-600">
          These credentials are pre-filled in the login forms for easy testing
        </p>
      </CardHeader>
      {!isCollapsed && (
        <CardContent className="pt-0">
          <div className="space-y-2">
            {credentialFields.map((field) => (
              <div key={field.key} className="flex items-center justify-between p-2 bg-white/50 rounded-md">
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-medium text-blue-700">{field.label}</div>
                  <div className="text-xs text-blue-600 font-mono truncate">
                    {field.isPassword && !showPasswords ? '••••••••••••' : field.value}
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(field.value, field.label)}
                  className="h-6 w-6 p-0 ml-2"
                >
                  <Copy className="h-3 w-3" />
                </Button>
              </div>
            ))}
          </div>
          
          <div className="mt-3 pt-3 border-t border-blue-200">
            <div className="text-xs text-blue-600">
              <strong>Login Flow:</strong> Step 1 → Step 2 → Step 3 → Step 4
            </div>
            <div className="text-xs text-blue-500 mt-1">
              Click the refresh button to switch between main and alternative credentials
            </div>
          </div>
        </CardContent>
      )}
    </Card>
  );
}
