import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { TrendingUp, TrendingDown, Users, DollarSign, AlertTriangle, Activity, BarChart3, Download, RefreshCw, Target, Shield, Zap } from 'lucide-react';
import { useSubscriptionAnalytics as useAnalytics } from '@/hooks/use-subscription';
import { DateRange } from '@/services/subscription/analyticsService';

interface AnalyticsDashboardProps {
  companyId?: string;
  initialDateRange?: DateRange;
}

export function AnalyticsDashboard({ 
  companyId, initialDateRange = {
    start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 days ago
    end: new Date()
  }
}: AnalyticsDashboardProps) {
  const {
    subscriptionMetrics,
    revenueMetrics,
    churnMetrics,
    usageAnalytics,
    predictiveAnalytics,
    realTimeMetrics,
    realTimeAlerts,
    isLoading,
    error,
    loadSubscriptionMetrics,
    loadRevenueMetrics,
    loadChurnMetrics,
    loadUsageAnalytics,
    loadPredictiveAnalytics,
    loadRealTimeMetrics,
    loadRealTimeAlerts,
    generateReport,
    clearError
  } = useAnalytics();

  const [dateRange, setDateRange] = useState<DateRange>(initialDateRange);
  const [selectedPeriod, setSelectedPeriod] = useState<'7d' | '30d' | '90d' | '1y'>('30d');
  const [activeTab, setActiveTab] = useState<'overview' | 'revenue' | 'churn' | 'usage' | 'predictions'>('overview');

  const loadAllAnalytics = useCallback(async () => {
    try {
      await Promise.all([
        loadSubscriptionMetrics(dateRange, companyId),
        loadRevenueMetrics(dateRange, companyId),
        loadChurnMetrics(dateRange, companyId),
        loadUsageAnalytics(dateRange, companyId),
        loadPredictiveAnalytics(),
        loadRealTimeMetrics(),
        loadRealTimeAlerts()
      ]);
    } catch (error) {
      console.error('Failed to load analytics:', error);
    }
  }, [dateRange, companyId, loadSubscriptionMetrics, loadRevenueMetrics, loadChurnMetrics, loadUsageAnalytics, loadPredictiveAnalytics, loadRealTimeMetrics, loadRealTimeAlerts]);

  useEffect(() => {
    loadAllAnalytics();
  }, [dateRange, companyId, loadAllAnalytics]);

  useEffect(() => {
    // Auto-refresh real-time data every 30 seconds
    const interval = setInterval(() => {
      loadRealTimeMetrics();
      loadRealTimeAlerts();
    }, 30000);

    return () => clearInterval(interval);
  }, [loadRealTimeMetrics, loadRealTimeAlerts]);

  const handlePeriodChange = (period: '7d' | '30d' | '90d' | '1y') => {
    setSelectedPeriod(period);
    const now = new Date();
    let startDate: Date;

    switch (period) {
      case '7d':
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case '30d':
        startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        break;
      case '90d':
        startDate = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
        break;
      case '1y':
        startDate = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
        break;
    }

    setDateRange({ start: startDate, end: now });
  };

  const handleGenerateReport = async () => {
    try {
      const report = await generateReport(dateRange, 'pdf');
      const url = URL.createObjectURL(report);
      const link = document.createElement('a');
      link.href = url;
      link.download = `analytics-report-${new Date().toISOString().split('T')[0]}.pdf`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Failed to generate report:', error);
    }
  };

  const getGrowthIcon = (value: number): React.ReactElement => {
    if (value > 0) return <TrendingUp className="h-4 w-4 text-green-500" />;
    if (value < 0) return <TrendingDown className="h-4 w-4 text-red-500" />;
    return <Activity className="h-4 w-4 text-gray-500" />;
  };

  const _getRiskLevelColor = (level: string) => {
    switch (level) {
      case 'low': return 'text-green-600';
      case 'medium': return 'text-yellow-600';
      case 'high': return 'text-orange-600';
      case 'critical': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatPercentage = (value: number) => {
    return `${value > 0 ? '+' : ''}${value.toFixed(1)}%`;
  };

  if (isLoading && !subscriptionMetrics) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-32 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Analytics Dashboard</h2>
          <p className="text-muted-foreground">
            Comprehensive subscription analytics and insights
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Select value={selectedPeriod} onValueChange={(value: string) => handlePeriodChange(value as '7d' | '30d' | '90d' | '1y')}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={loadAllAnalytics} disabled={isLoading}>
            <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button onClick={handleGenerateReport} variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Error Alert */}
      {error && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            {error}
            <Button variant="link" onClick={clearError} className="ml-2 p-0 h-auto">
              Dismiss
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {/* Navigation Tabs */}
      <div className="flex space-x-1 border-b">
        {[
          { id: 'overview', label: 'Overview', icon: BarChart3 },
          { id: 'revenue', label: 'Revenue', icon: DollarSign },
          { id: 'churn', label: 'Churn', icon: TrendingDown },
          { id: 'usage', label: 'Usage', icon: Activity },
          { id: 'predictions', label: 'Predictions', icon: Target }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <Button
              key={tab.id}
              variant={activeTab === tab.id ? 'default' : 'ghost'}
                              onClick={() => setActiveTab(tab.id as 'overview' | 'revenue' | 'churn' | 'usage' | 'predictions')}
              className="flex items-center space-x-2"
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </Button>
          );
        })}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Subscriptions</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {subscriptionMetrics?.totalSubscriptions?.toLocaleString() ?? '0'}
                </div>
                <div className="flex items-center text-xs text-muted-foreground">
                  {getGrowthIcon(subscriptionMetrics?.subscriptionGrowth ?? 0)}
                  <span className="ml-1">
                    {formatPercentage(subscriptionMetrics?.subscriptionGrowth ?? 0)}
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">MRR</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {formatCurrency(revenueMetrics?.mrr ?? 0)}
                </div>
                <div className="flex items-center text-xs text-muted-foreground">
                  {getGrowthIcon(revenueMetrics?.mrrGrowth ?? 0)}
                  <span className="ml-1">
                    {formatPercentage(revenueMetrics?.mrrGrowth ?? 0)}
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Churn Rate</CardTitle>
                <TrendingDown className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {(churnMetrics?.churnRate ?? 0).toFixed(1)}%
                </div>
                <div className="flex items-center text-xs text-muted-foreground">
                  {getGrowthIcon(-(churnMetrics?.churnRateChange ?? 0))}
                  <span className="ml-1">
                    {formatPercentage(-(churnMetrics?.churnRateChange ?? 0))}
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">ARPU</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {formatCurrency(revenueMetrics?.averageRevenuePerUser ?? 0)}
                </div>
                <div className="text-xs text-muted-foreground">
                  Per user per month
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Real-time Metrics */}
          {realTimeMetrics && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Zap className="h-5 w-5" />
                  <span>Real-time Metrics</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">
                      {realTimeMetrics.activeSubscriptions?.toLocaleString() || '0'}
                    </div>
                    <div className="text-sm text-muted-foreground">Active Subscriptions</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">
                      {formatCurrency(realTimeMetrics.currentRevenue || 0)}
                    </div>
                    <div className="text-sm text-muted-foreground">Current Revenue</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">
                      {realTimeMetrics.todaySignups || 0}
                    </div>
                    <div className="text-sm text-muted-foreground">Today Signups</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-red-600">
                      {realTimeMetrics.todayChurn || 0}
                    </div>
                    <div className="text-sm text-muted-foreground">Today Churn</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Real-time Alerts */}
          {realTimeAlerts && realTimeAlerts.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <AlertTriangle className="h-5 w-5 text-orange-500" />
                  <span>Active Alerts</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {realTimeAlerts.slice(0, 5).map((alert) => (
                    <div key={alert.id} className="flex items-center justify-between p-2 border rounded">
                      <div className="flex items-center space-x-2">
                        <Badge variant={alert.severity === 'critical' ? 'destructive' : 'secondary'}>
                          {alert.severity}
                        </Badge>
                        <span className="text-sm">{alert.message}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {new Date(alert.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Revenue Tab */}
      {activeTab === 'revenue' && revenueMetrics && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Revenue Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="text-2xl font-bold">{formatCurrency(revenueMetrics.mrr)}</div>
                    <div className="text-sm text-muted-foreground">Monthly Recurring Revenue</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{formatCurrency(revenueMetrics.arr)}</div>
                    <div className="text-sm text-muted-foreground">Annual Recurring Revenue</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{formatCurrency(revenueMetrics.totalRevenue)}</div>
                    <div className="text-sm text-muted-foreground">Total Revenue</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Revenue Growth</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>MRR Growth</span>
                    <div className="flex items-center">
                      {getGrowthIcon(revenueMetrics.mrrGrowth)}
                      <span className="ml-1">{formatPercentage(revenueMetrics.mrrGrowth)}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>ARR Growth</span>
                    <div className="flex items-center">
                      {getGrowthIcon(revenueMetrics.arrGrowth)}
                      <span className="ml-1">{formatPercentage(revenueMetrics.arrGrowth)}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Revenue by Plan</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {Object.entries(revenueMetrics.revenueByPlan).map(([plan, revenue]) => (
                    <div key={plan} className="flex items-center justify-between">
                      <span className="text-sm">{plan}</span>
                      <span className="font-medium">{formatCurrency(revenue)}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* Churn Tab */}
      {activeTab === 'churn' && churnMetrics && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Churn Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="text-2xl font-bold text-red-600">
                      {churnMetrics.churnRate.toFixed(1)}%
                    </div>
                    <div className="text-sm text-muted-foreground">Overall Churn Rate</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-orange-600">
                      {churnMetrics.voluntaryChurnRate.toFixed(1)}%
                    </div>
                    <div className="text-sm text-muted-foreground">Voluntary Churn</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-red-600">
                      {churnMetrics.involuntaryChurnRate.toFixed(1)}%
                    </div>
                    <div className="text-sm text-muted-foreground">Involuntary Churn</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Customer Lifetime</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="text-2xl font-bold">
                      {formatCurrency(churnMetrics.customerLifetimeValue)}
                    </div>
                    <div className="text-sm text-muted-foreground">Customer Lifetime Value</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">
                      {churnMetrics.averageCustomerLifespan.toFixed(1)} months
                    </div>
                    <div className="text-sm text-muted-foreground">Average Lifespan</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Churn Reasons</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {Object.entries(churnMetrics.churnReasons).slice(0, 5).map(([reason, count]) => (
                    <div key={reason} className="flex items-center justify-between">
                      <span className="text-sm">{reason}</span>
                      <span className="font-medium">{count}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* Usage Tab */}
      {activeTab === 'usage' && usageAnalytics && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Usage Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(usageAnalytics.totalUsage).map(([metric, usage]) => (
                    <div key={metric} className="flex items-center justify-between">
                      <span className="text-sm capitalize">{metric.replace(/([A-Z])/g, ' $1')}</span>
                      <span className="font-medium">{usage.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Overage Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="text-2xl font-bold text-orange-600">
                      {usageAnalytics.overageAnalysis.totalOverages}
                    </div>
                    <div className="text-sm text-muted-foreground">Total Overages</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">
                      {formatCurrency(usageAnalytics.overageAnalysis.overageRevenue)}
                    </div>
                    <div className="text-sm text-muted-foreground">Overage Revenue</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* Predictions Tab */}
      {activeTab === 'predictions' && predictiveAnalytics && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Shield className="h-5 w-5" />
                  <span>Churn Risk</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="text-2xl font-bold text-red-600">
                      {(predictiveAnalytics.churnPrediction.overallChurnProbability * 100).toFixed(1)}%
                    </div>
                    <div className="text-sm text-muted-foreground">Overall Churn Probability</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium mb-2">High Risk Companies</div>
                    <div className="space-y-1">
                      {predictiveAnalytics.churnPrediction.highRiskCompanies.slice(0, 3).map((company) => (
                        <div key={company.companyId} className="flex items-center justify-between text-sm">
                          <span>{company.companyId}</span>
                          <Badge variant="destructive">
                            {(company.riskScore * 100).toFixed(0)}%
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Target className="h-5 w-5" />
                  <span>Revenue Forecast</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="text-2xl font-bold text-green-600">
                      {formatCurrency(predictiveAnalytics.revenueForecast.nextMonth)}
                    </div>
                    <div className="text-sm text-muted-foreground">Next Month</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-600">
                      {formatCurrency(predictiveAnalytics.revenueForecast.nextQuarter)}
                    </div>
                    <div className="text-sm text-muted-foreground">Next Quarter</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-600">
                      {formatCurrency(predictiveAnalytics.revenueForecast.nextYear)}
                    </div>
                    <div className="text-sm text-muted-foreground">Next Year</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Expansion Opportunities */}
          {predictiveAnalytics.expansionOpportunities.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Expansion Opportunities</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {predictiveAnalytics.expansionOpportunities.slice(0, 5).map((opportunity) => (
                    <div key={opportunity.companyId} className="flex items-center justify-between p-2 border rounded">
                      <div>
                        <div className="font-medium">{opportunity.companyId}</div>
                        <div className="text-sm text-muted-foreground">{opportunity.opportunity}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">{formatCurrency(opportunity.estimatedValue)}</div>
                        <div className="text-sm text-muted-foreground">
                          {(opportunity.probability * 100).toFixed(0)}% probability
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  );
} 