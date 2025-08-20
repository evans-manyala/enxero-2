import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Clock, CreditCard, AlertTriangle, CheckCircle, XCircle, Play, RefreshCw } from 'lucide-react';
import { useWorkflowManagement } from '@/hooks/use-subscription';
import { WorkflowResult } from '@/services/subscription/subscriptionWorkflowService';

interface WorkflowManagementProps {
  companyId: string;
}

interface WorkflowStatus {
  id: string;
  name: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  lastRun?: Date;
  nextRun?: Date;
  result?: WorkflowResult;
}

export function WorkflowManagement({ companyId }: WorkflowManagementProps) {
  const {
    handleTrialEnd,
    handleTrialEndingWarning,
    handleBillingDate,
    handleBillingReminder,
    handlePastDue,
    handleUsageLimits,
    isLoading,
    error,
    clearError
  } = useWorkflowManagement();

  const [workflows, setWorkflows] = useState<WorkflowStatus[]>([
    {
      id: 'trial-end',
      name: 'Trial End Management',
      status: 'pending',
      nextRun: new Date(Date.now() + 24 * 60 * 60 * 1000) // 24 hours from now
    },
    {
      id: 'billing-automation',
      name: 'Billing Automation',
      status: 'pending',
      nextRun: new Date(Date.now() + 12 * 60 * 60 * 1000) // 12 hours from now
    },
    {
      id: 'usage-monitoring',
      name: 'Usage Limit Monitoring',
      status: 'pending',
      nextRun: new Date(Date.now() + 6 * 60 * 60 * 1000) // 6 hours from now
    },
    {
      id: 'payment-failure',
      name: 'Payment Failure Handling',
      status: 'pending',
      nextRun: new Date(Date.now() + 2 * 60 * 60 * 1000) // 2 hours from now
    }
  ]);

  const [selectedWorkflow, setSelectedWorkflow] = useState<string | null>(null);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'running':
        return <RefreshCw className="h-4 w-4 animate-spin" />;
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'failed':
        return <XCircle className="h-4 w-4 text-red-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-400" />;
    }
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'running':
        return 'secondary';
      case 'completed':
        return 'default';
      case 'failed':
        return 'destructive';
      default:
        return 'outline';
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const executeWorkflow = async (workflowId: string) => {
    setSelectedWorkflow(workflowId);
    
    // Update workflow status to running
    setWorkflows(prev => prev.map(w => 
      w.id === workflowId ? { ...w, status: 'running' as const } : w
    ));

    try {
      let result: WorkflowResult;

      switch (workflowId) {
        case 'trial-end':
          result = await handleTrialEnd(companyId);
          break;
        case 'billing-automation':
          result = await handleBillingDate(companyId);
          break;
        case 'usage-monitoring':
          result = await handleUsageLimits(companyId);
          break;
        case 'payment-failure':
          result = await handlePastDue(companyId);
          break;
        default:
          throw new Error('Unknown workflow');
      }

      // Update workflow status based on result
      setWorkflows(prev => prev.map(w => 
        w.id === workflowId ? {
          ...w,
          status: result.success ? 'completed' as const : 'failed' as const,
          lastRun: new Date(),
          result
        } : w
      ));

    } catch (error) {
      // Update workflow status to failed
      setWorkflows(prev => prev.map(w => 
        w.id === workflowId ? {
          ...w,
          status: 'failed' as const,
          lastRun: new Date(),
          result: {
            success: false,
            message: error instanceof Error ? error.message : 'Workflow failed',
            actions: [],
            errors: [error instanceof Error ? error.message : 'Unknown error']
          }
        } : w
      ));
    } finally {
      setSelectedWorkflow(null);
    }
  };

  const executeTrialWarning = async () => {
    try {
      const result = await handleTrialEndingWarning(companyId, 3);
      console.log('Trial warning result:', result);
    } catch (error) {
      console.error('Trial warning failed:', error);
    }
  };

  const executeBillingReminder = async () => {
    try {
      const result = await handleBillingReminder(companyId, 3);
      console.log('Billing reminder result:', result);
    } catch (error) {
      console.error('Billing reminder failed:', error);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Workflow Management</h2>
          <p className="text-muted-foreground">
            Monitor and manage automated subscription workflows
          </p>
        </div>
        <Button onClick={() => window.location.reload()}>
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh
        </Button>
      </div>

      {/* Error Alert */}
      {error && (
        <Alert variant="destructive">
          <XCircle className="h-4 w-4" />
          <AlertDescription>
            {error}
            <Button variant="link" onClick={clearError} className="ml-2 p-0 h-auto">
              Dismiss
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {/* Workflow Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {workflows.map((workflow) => (
          <Card key={workflow.id} className="relative">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{workflow.name}</CardTitle>
                <div className="flex items-center space-x-2">
                  {getStatusIcon(workflow.status)}
                  <Badge variant={getStatusVariant(workflow.status)}>
                    {workflow.status}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {/* Workflow Details */}
                <div className="text-sm text-muted-foreground space-y-1">
                  {workflow.lastRun && (
                    <div>Last Run: {formatDate(workflow.lastRun)}</div>
                  )}
                  {workflow.nextRun && (
                    <div>Next Run: {formatDate(workflow.nextRun)}</div>
                  )}
                </div>

                {/* Workflow Result */}
                {workflow.result && (
                  <div className="mt-3 p-3 bg-muted rounded-lg">
                    <div className="text-sm font-medium mb-2">Last Result:</div>
                    <div className="text-sm space-y-1">
                      <div className="flex items-center space-x-2">
                        <span>Status:</span>
                        <Badge variant={workflow.result.success ? 'default' : 'destructive'}>
                          {workflow.result.success ? 'Success' : 'Failed'}
                        </Badge>
                      </div>
                      <div>Message: {workflow.result.message}</div>
                      {workflow.result.actions.length > 0 && (
                        <div>Actions: {workflow.result.actions.join(', ')}</div>
                      )}
                      {workflow.result.errors && workflow.result.errors.length > 0 && (
                        <div className="text-red-600">
                          Errors: {workflow.result.errors.join(', ')}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex items-center space-x-2 pt-2">
                  <Button
                    size="sm"
                    onClick={() => executeWorkflow(workflow.id)}
                    disabled={isLoading && selectedWorkflow === workflow.id}
                    className="flex-1"
                  >
                    {isLoading && selectedWorkflow === workflow.id ? (
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                    ) : (
                      <Play className="h-4 w-4 mr-2" />
                    )}
                    {isLoading && selectedWorkflow === workflow.id ? 'Running...' : 'Run Now'}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button
              variant="outline"
              onClick={executeTrialWarning}
              disabled={isLoading}
              className="flex flex-col items-center py-4"
            >
              <AlertTriangle className="h-5 w-5 mb-2" />
              <span className="text-sm">Send Trial Warning</span>
            </Button>
            <Button
              variant="outline"
              onClick={executeBillingReminder}
              disabled={isLoading}
              className="flex flex-col items-center py-4"
            >
              <CreditCard className="h-5 w-5 mb-2" />
              <span className="text-sm">Send Billing Reminder</span>
            </Button>
            <Button
              variant="outline"
              onClick={() => executeWorkflow('usage-monitoring')}
              disabled={isLoading}
              className="flex flex-col items-center py-4"
            >
              <AlertTriangle className="h-5 w-5 mb-2" />
              <span className="text-sm">Check Usage Limits</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Workflow Statistics */}
      <Card>
        <CardHeader>
          <CardTitle>Workflow Statistics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {workflows.filter(w => w.status === 'completed').length}
              </div>
              <div className="text-sm text-muted-foreground">Completed</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">
                {workflows.filter(w => w.status === 'failed').length}
              </div>
              <div className="text-sm text-muted-foreground">Failed</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {workflows.filter(w => w.status === 'running').length}
              </div>
              <div className="text-sm text-muted-foreground">Running</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-600">
                {workflows.filter(w => w.status === 'pending').length}
              </div>
              <div className="text-sm text-muted-foreground">Pending</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
} 