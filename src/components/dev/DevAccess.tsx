"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/unified';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Shield, Unlock, ChevronUp, ChevronDown, X } from 'lucide-react';

export function DevAccess() {
  const [isDevelopment] = useState(process.env.NODE_ENV === 'development');
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  if (!isDevelopment) {
    return null;
  }

  const handleAccessWorkspace = () => {
    // Add dev=true query parameter to bypass middleware
    window.location.href = '/workspace/dashboard?dev=true';
  };

  const handleAccessWithAuth = () => {
    // Set mock auth data and redirect
    if (typeof window !== 'undefined') {
      const mockUser = {
        id: 'dev-user-1',
        email: 'developer@enxero.com',
        role: 'admin',
        permissions: ['read', 'write', 'admin'],
      };
      const mockToken = 'dev-token-' + Date.now();
      
      localStorage.setItem('auth_token', mockToken);
      localStorage.setItem('user', JSON.stringify(mockUser));
      
      document.cookie = `auth_token=${mockToken}; path=/; max-age=${24 * 60 * 60}`;
      document.cookie = `user_data=${JSON.stringify({
        id: mockUser.id,
        email: mockUser.email,
        role: mockUser.role,
        permissions: mockUser.permissions,
      })}; path=/; max-age=${24 * 60 * 60}`;
      
      window.location.href = '/workspace/dashboard';
    }
  };

  if (!isVisible) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <Button
          onClick={() => setIsVisible(true)}
          variant="outline"
          size="sm"
          className="bg-orange-50 border-orange-200 text-orange-800 hover:bg-orange-100"
        >
          <Shield className="h-4 w-4 mr-2" />
          Dev Tools
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Card className={`w-96 shadow-xl border-orange-200 bg-orange-50 transition-all duration-300 ${
        isCollapsed ? 'h-16' : 'h-auto'
      }`}>
        <CardHeader className="pb-3 relative">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2 text-orange-800">
              <Shield className="h-5 w-5" />
              <span>Development Access</span>
              <Badge variant="outline" className="text-xs">
                DEV
              </Badge>
            </CardTitle>
            <div className="flex items-center space-x-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="h-6 w-6 p-0 text-orange-600 hover:text-orange-800"
              >
                {isCollapsed ? (
                  <ChevronDown className="h-4 w-4" />
                ) : (
                  <ChevronUp className="h-4 w-4" />
                )}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsVisible(false)}
                className="h-6 w-6 p-0 text-orange-600 hover:text-orange-800"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        
        {!isCollapsed && (
          <CardContent className="space-y-3">
            <div className="text-sm text-orange-700">
              Quick access to workspace during development
            </div>
            
            <div className="space-y-2">
              <Button 
                onClick={handleAccessWorkspace}
                variant="outline" 
                size="sm" 
                className="w-full justify-between"
              >
                <span>Bypass Middleware</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
              
              <Button 
                onClick={handleAccessWithAuth}
                variant="default" 
                size="sm" 
                className="w-full justify-between bg-orange-600 hover:bg-orange-700"
              >
                <span>Mock Authentication</span>
                <Unlock className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="text-xs text-orange-600">
              • Bypass: Uses query parameter to skip auth
              <br />
              • Mock Auth: Sets fake user data and redirects
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
} 