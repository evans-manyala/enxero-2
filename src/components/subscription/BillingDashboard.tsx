import React, { useState, useCallback, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/unified';
import { CreditCard, Download, Mail, Eye } from 'lucide-react';
import { useSubscriptionManagement, useUsageTracking } from '@/hooks/use-subscription';
import { Invoice, PaymentHistory } from '@/types/subscription';
import { EnhancedSubscriptionService, InvoiceService } from '@/services/subscription';

interface BillingDashboardProps {
  companyId: string;
}

export function BillingDashboard({ companyId }: BillingDashboardProps) {
  const { subscription, isLoading: subscriptionLoading } = useSubscriptionManagement(companyId);
  const { usage, isLoading: usageLoading } = useUsageTracking(companyId, subscription);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [_payments, setPayments] = useState<PaymentHistory[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize services
  const [services] = useState(() => {
    const apiClient = new (require('@/services/api/client').ApiClient)();
    return [
      new EnhancedSubscriptionService(apiClient),
      new InvoiceService(apiClient)
    ] as const;
  });

  const loadBillingData = useCallback(async () => {
    try {
      setIsLoading(true);
      const [invoiceData, paymentData] = await Promise.all([
        (services[1] as InvoiceService).getInvoiceHistory(companyId, { limit: 10 }),
        (services[0] as EnhancedSubscriptionService).getPaymentHistory(companyId, { limit: 10 })
      ]);
      
      setInvoices(invoiceData);
      setPayments(paymentData);
    } catch (error) {
      console.error('Failed to load billing data:', error);
    } finally {
      setIsLoading(false);
    }
  }, [companyId, services]);

  useEffect(() => {
    loadBillingData();
  }, [loadBillingData]);

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'active':
        return 'default';
      case 'trialing':
        return 'secondary';
      case 'past_due':
        return 'destructive';
      case 'canceled':
        return 'outline';
      case 'suspended':
        return 'destructive';
      default:
        return 'secondary';
    }
  };

  const getInvoiceStatusVariant = (status: string) => {
    switch (status) {
      case 'paid':
        return 'default';
      case 'open':
        return 'secondary';
      case 'overdue':
        return 'destructive';
      case 'draft':
        return 'outline';
      default:
        return 'secondary';
    }
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  if (subscriptionLoading || usageLoading || isLoading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="space-y-4">
            <div className="h-32 bg-gray-200 rounded"></div>
            <div className="h-32 bg-gray-200 rounded"></div>
            <div className="h-32 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!subscription) {
    return (
      <div className="text-center py-8">
        <h3 className="text-lg font-medium text-gray-900">No subscription found</h3>
        <p className="text-gray-500 mt-2">Please contact support to set up your subscription.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Current Plan Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Current Plan</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium text-lg">{subscription.plan.name}</h4>
              <p className="text-sm text-muted-foreground mt-1">{subscription.plan.description}</p>
              <div className="mt-2 space-y-1">
                {subscription.plan.features.slice(0, 3).map((feature) => (
                  <div key={feature.id} className="flex items-center text-sm">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    {feature.name}
                  </div>
                ))}
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold">
                {formatCurrency(subscription.plan.price)}
              </div>
              <div className="text-sm text-muted-foreground">
                per {subscription.billingCycle}
              </div>
              <Badge variant={getStatusVariant(subscription.status)} className="mt-2">
                {subscription.status}
              </Badge>
            </div>
          </div>
          
          <div className="mt-6 pt-4 border-t">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Next Billing</span>
                <div className="font-medium">{formatDate(subscription.nextBillingDate)}</div>
              </div>
              <div>
                <span className="text-muted-foreground">Auto Renew</span>
                <div className="font-medium">{subscription.autoRenew ? 'Enabled' : 'Disabled'}</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Usage Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Usage Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {usage && Object.entries(subscription.limits).map(([key, limit]) => {
              const current = usage[key as keyof typeof usage] as number || 0;
              const percentage = Math.round((current / limit) * 100);
              const isExceeded = current >= limit;
              
              return (
                <div key={key} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </span>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm">
                        {current.toLocaleString()} / {limit.toLocaleString()}
                      </span>
                      {isExceeded && (
                        <Badge variant="destructive" className="text-xs">
                          Exceeded
                        </Badge>
                      )}
                    </div>
                  </div>
                  <Progress 
                    value={percentage} 
                    className="h-2"
                    style={{
                      '--progress-color': isExceeded ? 'hsl(var(--destructive))' : undefined
                    } as React.CSSProperties}
                  />
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Recent Invoices */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Invoices</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {invoices.length > 0 ? (
              invoices.map(invoice => (
                <div key={invoice.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium">{invoice.invoiceNumber}</span>
                      <Badge variant={getInvoiceStatusVariant(invoice.status)}>
                        {invoice.status}
                      </Badge>
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">
                      Due: {formatDate(invoice.dueDate)}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">
                      {formatCurrency(invoice.totalAmount)}
                    </div>
                    <div className="flex items-center space-x-2 mt-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-1" />
                        PDF
                      </Button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-4 text-muted-foreground">
                No invoices found
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Payment Methods */}
      <Card>
        <CardHeader>
          <CardTitle>Payment Methods</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {subscription.paymentMethod ? (
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <CreditCard className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <div className="font-medium">
                      {subscription.paymentMethod.brand} •••• {subscription.paymentMethod.last4}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Expires {subscription.paymentMethod.expiryMonth}/{subscription.paymentMethod.expiryYear}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {subscription.paymentMethod.isDefault && (
                    <Badge variant="secondary">Default</Badge>
                  )}
                  <Button variant="outline" size="sm">
                    Edit
                  </Button>
                </div>
              </div>
            ) : (
              <div className="text-center py-4">
                <CreditCard className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-muted-foreground">No payment method added</p>
                <Button className="mt-2">Add Payment Method</Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <Button variant="outline" className="flex flex-col items-center py-4">
              <Mail className="h-5 w-5 mb-2" />
              <span className="text-sm">Send Invoice</span>
            </Button>
            <Button variant="outline" className="flex flex-col items-center py-4">
              <Download className="h-5 w-5 mb-2" />
              <span className="text-sm">Download Report</span>
            </Button>
            <Button variant="outline" className="flex flex-col items-center py-4">
              <CreditCard className="h-5 w-5 mb-2" />
              <span className="text-sm">Update Payment</span>
            </Button>
            <Button variant="outline" className="flex flex-col items-center py-4">
              <Eye className="h-5 w-5 mb-2" />
              <span className="text-sm">View History</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
} 