import React from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button, CardTitle } from '@/components/ui/unified';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface PropertyErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

export class PropertyErrorBoundary extends React.Component<
  React.PropsWithChildren<{}>,
  PropertyErrorBoundaryState
> {
  constructor(props: React.PropsWithChildren<{}>) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): PropertyErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Property management error:', error, errorInfo);
    // Send to error reporting service
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex items-center justify-center min-h-[400px]">
          <Alert className="max-w-md">
            <AlertCircle className="h-4 w-4" />
            <CardTitle className="text-base font-semibold">Something went wrong</CardTitle>
            <AlertDescription>
              There was an error loading the property management data. 
              Please try refreshing the page.
            </AlertDescription>
            <Button 
              className="mt-4" 
              onClick={() => window.location.reload()}
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh Page
            </Button>
          </Alert>
        </div>
      );
    }

    return this.props.children;
  }
} 