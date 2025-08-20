'use client';

import React from 'react';
import { Loader2, Users, Ticket, Settings, Search, RefreshCw } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Skeleton } from '@/components/ui/unified';

// Loading state types for VMS operations
export type VMSLoadingType = 
  | 'visitors-list'
  | 'passes-list'
  | 'visitor-form'
  | 'pass-form'
  | 'search'
  | 'refresh'
  | 'check-in'
  | 'check-out'
  | 'blacklist'
  | 'settings'
  | 'analytics'
  | 'qr-generate';

interface VMSLoadingProps {
  type: VMSLoadingType;
  message?: string;
  showSpinner?: boolean;
  className?: string;
}

/**
 * Main VMS Loading Component
 */
export const VMSLoading: React.FC<VMSLoadingProps> = ({
  type, message, showSpinner = true, className = '',
}) => {
  const getLoadingConfig = () => {
    switch (type) {
      case 'visitors-list':
        return {
          icon: Users,
          title: 'Loading Visitors',
          description: 'Fetching visitor data...',
          skeleton: 'visitors-table',
        };
      case 'passes-list':
        return {
          icon: Ticket,
          title: 'Loading Passes',
          description: 'Fetching pass data...',
          skeleton: 'passes-table',
        };
      case 'visitor-form':
        return {
          icon: Users,
          title: 'Loading Form',
          description: 'Preparing visitor form...',
          skeleton: 'form',
        };
      case 'pass-form':
        return {
          icon: Ticket,
          title: 'Loading Pass Form',
          description: 'Preparing pass form...',
          skeleton: 'form',
        };
      case 'search':
        return {
          icon: Search,
          title: 'Searching',
          description: 'Searching for results...',
          skeleton: 'search',
        };
      case 'refresh':
        return {
          icon: RefreshCw,
          title: 'Refreshing',
          description: 'Updating data...',
          skeleton: 'refresh',
        };
      case 'check-in':
        return {
          icon: Users,
          title: 'Checking In',
          description: 'Processing check-in...',
          skeleton: 'action',
        };
      case 'check-out':
        return {
          icon: Users,
          title: 'Checking Out',
          description: 'Processing check-out...',
          skeleton: 'action',
        };
      case 'blacklist':
        return {
          icon: Users,
          title: 'Updating Status',
          description: 'Processing blacklist update...',
          skeleton: 'action',
        };
      case 'settings':
        return {
          icon: Settings,
          title: 'Loading Settings',
          description: 'Loading VMS settings...',
          skeleton: 'settings',
        };
      case 'analytics':
        return {
          icon: Users,
          title: 'Loading Analytics',
          description: 'Calculating statistics...',
          skeleton: 'analytics',
        };
      case 'qr-generate':
        return {
          icon: Ticket,
          title: 'Generating QR Code',
          description: 'Creating pass QR code...',
          skeleton: 'qr',
        };
      default:
        return {
          icon: Loader2,
          title: 'Loading',
          description: 'Please wait...',
          skeleton: 'default',
        };
    }
  };

  const config = getLoadingConfig();
  const IconComponent = config.icon;

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          {showSpinner && (
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
              <IconComponent className="h-6 w-6 animate-spin text-blue-600" />
            </div>
          )}
          <CardTitle className="text-lg font-semibold">
            {message || config.title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-center text-sm text-gray-600">
            {config.description}
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

/**
 * Skeleton Loading Components for VMS
 */
export const VMSLoadingSkeleton: React.FC<{ type: VMSLoadingType }> = ({ type }) => {
  switch (type) {
    case 'visitors-list':
      return <VisitorsTableSkeleton />;
    case 'passes-list':
      return <PassesTableSkeleton />;
    case 'visitor-form':
    case 'pass-form':
      return <FormSkeleton />;
    case 'search':
      return <SearchSkeleton />;
    case 'refresh':
      return <RefreshSkeleton />;
    case 'check-in':
    case 'check-out':
    case 'blacklist':
      return <ActionSkeleton />;
    case 'settings':
      return <SettingsSkeleton />;
    case 'analytics':
      return <AnalyticsSkeleton />;
    case 'qr-generate':
      return <QRSkeleton />;
    default:
      return <DefaultSkeleton />;
  }
};

const VisitorsTableSkeleton: React.FC = () => (
  <div className="space-y-4">
    <div className="flex justify-between items-center">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-10 w-32" />
    </div>
    <div className="space-y-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="flex items-center space-x-4 p-4 border rounded-lg">
          <Skeleton className="h-12 w-12 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-24" />
          </div>
          <Skeleton className="h-8 w-20" />
        </div>
      ))}
    </div>
  </div>
);

const PassesTableSkeleton: React.FC = () => (
  <div className="space-y-4">
    <div className="flex justify-between items-center">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-10 w-32" />
    </div>
    <div className="space-y-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="flex items-center space-x-4 p-4 border rounded-lg">
          <Skeleton className="h-10 w-10" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-40" />
            <Skeleton className="h-3 w-28" />
          </div>
          <Skeleton className="h-6 w-16" />
        </div>
      ))}
    </div>
  </div>
);

const FormSkeleton: React.FC = () => (
  <div className="space-y-6">
    <Skeleton className="h-8 w-48" />
    <div className="space-y-4">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="space-y-2">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-10 w-full" />
        </div>
      ))}
    </div>
    <div className="flex space-x-2">
      <Skeleton className="h-10 w-24" />
      <Skeleton className="h-10 w-24" />
    </div>
  </div>
);

const SearchSkeleton: React.FC = () => (
  <div className="space-y-4">
    <Skeleton className="h-10 w-full" />
    <div className="space-y-2">
      {Array.from({ length: 3 }).map((_, i) => (
        <Skeleton key={i} className="h-16 w-full" />
      ))}
    </div>
  </div>
);

const RefreshSkeleton: React.FC = () => (
  <div className="flex items-center justify-center p-8">
    <div className="text-center space-y-2">
      <RefreshCw className="h-8 w-8 animate-spin mx-auto text-blue-600" />
      <Skeleton className="h-4 w-32" />
    </div>
  </div>
);

const ActionSkeleton: React.FC = () => (
  <div className="flex items-center justify-center p-4">
    <div className="text-center space-y-2">
      <Loader2 className="h-6 w-6 animate-spin mx-auto text-blue-600" />
      <Skeleton className="h-3 w-24" />
    </div>
  </div>
);

const SettingsSkeleton: React.FC = () => (
  <div className="space-y-6">
    <Skeleton className="h-8 w-48" />
    <div className="space-y-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="flex items-center justify-between p-4 border rounded-lg">
          <div className="space-y-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-48" />
          </div>
          <Skeleton className="h-6 w-12" />
        </div>
      ))}
    </div>
  </div>
);

const AnalyticsSkeleton: React.FC = () => (
  <div className="space-y-6">
    <Skeleton className="h-8 w-48" />
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {Array.from({ length: 6 }).map((_, i) => (
        <Card key={i}>
          <CardContent className="p-6">
            <Skeleton className="h-8 w-24 mb-2" />
            <Skeleton className="h-6 w-16" />
          </CardContent>
        </Card>
      ))}
    </div>
  </div>
);

const QRSkeleton: React.FC = () => (
  <div className="flex items-center justify-center p-8">
    <div className="text-center space-y-4">
      <Skeleton className="h-48 w-48 mx-auto" />
      <Skeleton className="h-4 w-32" />
    </div>
  </div>
);

const DefaultSkeleton: React.FC = () => (
  <div className="space-y-4">
    <Skeleton className="h-8 w-48" />
    <Skeleton className="h-64 w-full" />
  </div>
);

/**
 * Hook for managing loading states in VMS components
 */
export const useVMSLoading = () => {
  const [loadingStates, setLoadingStates] = React.useState<Record<string, boolean>>({});

  const setLoading = (key: string, isLoading: boolean) => {
    setLoadingStates(prev => ({
      ...prev,
      [key]: isLoading,
    }));
  };

  const isLoading = (key: string) => loadingStates[key] || false;

  const withLoading = async <T,>(
    key: string,
    operation: () => Promise<T>,
  ): Promise<T> => {
    setLoading(key, true);
    try {
      const result = await operation();
      return result;
    } finally {
      setLoading(key, false);
    }
  };

  return {
    loadingStates,
    setLoading,
    isLoading,
    withLoading,
  };
}; 