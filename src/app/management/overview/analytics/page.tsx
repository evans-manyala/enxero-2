"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/unified';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/unified';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  TrendingUp,
  TrendingDown,
  Users,
  Activity,
  BarChart3,
  Target,
  Smartphone,
  Laptop,
  Tablet,
  Eye,
  Download,
  RefreshCw,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Settings
} from 'lucide-react';

interface AnalyticsMetric {
  name: string;
  value: number;
  change: number;
  trend: 'up' | 'down' | 'stable';
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface UserJourney {
  step: string;
  users: number;
  percentage: number;
  dropoff: number;
  conversion: number;
}

interface PageAnalytics {
  page: string;
  views: number;
  uniqueVisitors: number;
  avgTimeOnPage: string;
  bounceRate: number;
  conversionRate: number;
  trend: number;
}

interface UserSegment {
  segment: string;
  users: number;
  percentage: number;
  avgSessionDuration: string;
  pagesPerSession: number;
  conversionRate: number;
  color: string;
}

interface TimeSeriesData {
  date: string;
  users: number;
  sessions: number;
  pageViews: number;
  conversions: number;
}

interface DeviceAnalytics {
  device: string;
  users: number;
  percentage: number;
  avgSessionDuration: string;
  bounceRate: number;
  conversionRate: number;
  icon: React.ComponentType<{ className?: string }>;
}

export default function UserAnalyticsPage() {
  const [timeRange, setTimeRange] = useState('30d');
  const [_lastUpdated, setLastUpdated] = useState<string>('Just now');

  const [analyticsMetrics, setAnalyticsMetrics] = useState<AnalyticsMetric[]>([
    {
      name: 'Total Users',
      value: 12450,
      change: 12.5,
      trend: 'up',
      description: 'Unique users in the selected period',
      icon: Users
    },
    {
      name: 'Active Sessions',
      value: 8923,
      change: 8.7,
      trend: 'up',
      description: 'Total user sessions',
      icon: Activity
    },
    {
      name: 'Page Views',
      value: 45678,
      change: -3.2,
      trend: 'down',
      description: 'Total page views',
      icon: Eye
    },
    {
      name: 'Conversion Rate',
      value: 3.8,
      change: 15.2,
      trend: 'up',
      description: 'Percentage of users who converted',
      icon: Target
    }
  ]);

  const [userJourney, _setUserJourney] = useState<UserJourney[]>([
    { step: 'Landing Page', users: 10000, percentage: 100, dropoff: 0, conversion: 100 },
    { step: 'Browse Properties', users: 7500, percentage: 75, dropoff: 25, conversion: 75 },
    { step: 'View Details', users: 4500, percentage: 45, dropoff: 30, conversion: 45 },
    { step: 'Contact Form', users: 1800, percentage: 18, dropoff: 27, conversion: 18 },
    { step: 'Submit Inquiry', users: 380, percentage: 3.8, dropoff: 14.2, conversion: 3.8 }
  ]);

  const [pageAnalytics, _setPageAnalytics] = useState<PageAnalytics[]>([
    { page: '/dashboard', views: 12500, uniqueVisitors: 8900, avgTimeOnPage: '4m 23s', bounceRate: 12.5, conversionRate: 8.7, trend: 15.2 },
    { page: '/properties', views: 8900, uniqueVisitors: 6700, avgTimeOnPage: '6m 45s', bounceRate: 8.3, conversionRate: 12.4, trend: 8.9 },
    { page: '/reports', views: 5600, uniqueVisitors: 4200, avgTimeOnPage: '8m 12s', bounceRate: 15.7, conversionRate: 6.2, trend: -5.1 },
    { page: '/settings', views: 3400, uniqueVisitors: 2800, avgTimeOnPage: '2m 34s', bounceRate: 22.1, conversionRate: 3.8, trend: 12.3 },
    { page: '/users', views: 2100, uniqueVisitors: 1800, avgTimeOnPage: '5m 18s', bounceRate: 18.9, conversionRate: 7.5, trend: 18.7 }
  ]);

  const [userSegments, _setUserSegments] = useState<UserSegment[]>([
    { segment: 'New Visitors', users: 4560, percentage: 36.6, avgSessionDuration: '2m 15s', pagesPerSession: 2.1, conversionRate: 1.2, color: 'bg-blue-500' },
    { segment: 'Returning Users', users: 5230, percentage: 42.0, avgSessionDuration: '8m 45s', pagesPerSession: 5.8, conversionRate: 6.8, color: 'bg-green-500' },
    { segment: 'Power Users', users: 2660, percentage: 21.4, avgSessionDuration: '15m 32s', pagesPerSession: 12.3, conversionRate: 18.5, color: 'bg-purple-500' }
  ]);

  const [_timeSeriesData, _setTimeSeriesData] = useState<TimeSeriesData[]>([
    { date: 'Jan 1', users: 1200, sessions: 1800, pageViews: 4500, conversions: 45 },
    { date: 'Jan 2', users: 1350, sessions: 2100, pageViews: 5200, conversions: 52 },
    { date: 'Jan 3', users: 1100, sessions: 1650, pageViews: 4100, conversions: 41 },
    { date: 'Jan 4', users: 1400, sessions: 2200, pageViews: 5500, conversions: 55 },
    { date: 'Jan 5', users: 1250, sessions: 1900, pageViews: 4800, conversions: 48 },
    { date: 'Jan 6', users: 1600, sessions: 2400, pageViews: 6000, conversions: 60 },
    { date: 'Jan 7', users: 1450, sessions: 2100, pageViews: 5300, conversions: 53 }
  ]);

  const [deviceAnalytics, _setDeviceAnalytics] = useState<DeviceAnalytics[]>([
    { device: 'Desktop', users: 7120, percentage: 57.2, avgSessionDuration: '8m 45s', bounceRate: 12.3, conversionRate: 5.8, icon: Laptop },
    { device: 'Mobile', users: 4450, percentage: 35.7, avgSessionDuration: '4m 23s', bounceRate: 28.7, conversionRate: 2.1, icon: Smartphone },
    { device: 'Tablet', users: 880, percentage: 7.1, avgSessionDuration: '6m 12s', bounceRate: 18.9, conversionRate: 3.4, icon: Tablet }
  ]);

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-3 w-3 text-green-500" />;
      case 'down':
        return <TrendingDown className="h-3 w-3 text-red-500" />;
      default:
        return <Minus className="h-3 w-3 text-gray-500" />;
    }
  };

  const _getTrendColor = (trend: number) => {
    if (trend > 0) return 'text-green-600';
    if (trend < 0) return 'text-red-600';
    return 'text-gray-600';
  };

  const getTrendArrow = (trend: number) => {
    if (trend > 0) return <ArrowUpRight className="h-3 w-3 text-green-500" />;
    if (trend < 0) return <ArrowDownRight className="h-3 w-3 text-red-500" />;
    return <Minus className="h-3 w-3 text-gray-500" />;
  };

  const refreshData = () => {
    setLastUpdated('Just now');
    // Simulate data refresh
    setTimeout(() => {
      setAnalyticsMetrics(prev => prev.map(metric => ({
        ...metric,
        value: metric.value + Math.floor((Math.random() - 0.5) * 100),
        change: metric.change + (Math.random() - 0.5) * 5
      })));
    }, 1000);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdated('Just now');
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  const _totalUsers = analyticsMetrics.find(m => m.name === 'Total Users')?.value || 0;
  const _totalSessions = analyticsMetrics.find(m => m.name === 'Active Sessions')?.value || 0;
  const _totalPageViews = analyticsMetrics.find(m => m.name === 'Page Views')?.value || 0;
  const _conversionRate = analyticsMetrics.find(m => m.name === 'Conversion Rate')?.value || 0;

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">User Analytics</h1>
          <p className="text-sm text-muted-foreground">
            Deep insights into user behavior, engagement patterns, and conversion metrics
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 Days</SelectItem>
              <SelectItem value="30d">Last 30 Days</SelectItem>
              <SelectItem value="90d">Last 90 Days</SelectItem>
              <SelectItem value="1y">Last Year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm" onClick={refreshData}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {analyticsMetrics.map((metric, index) => {
          const IconComponent = metric.icon;
          return (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{metric.name}</CardTitle>
                <IconComponent className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {metric.name === 'Conversion Rate' ? `${metric.value}%` : metric.value.toLocaleString()}
                </div>
                <p className="text-xs text-muted-foreground">
                  {metric.description}
                </p>
                <div className="flex items-center mt-2">
                  {getTrendIcon(metric.trend)}
                  <p className={`text-xs ml-1 ${metric.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {metric.change >= 0 ? '+' : ''}{metric.change.toFixed(1)}% from last period
                  </p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* User Journey Funnel */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">User Journey Funnel</CardTitle>
          <CardDescription className="text-sm text-muted-foreground">
            Conversion funnel showing user progression through key steps
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {userJourney.map((step, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                      <span className="text-sm font-medium text-blue-600">{index + 1}</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium">{step.step}</p>
                      <p className="text-xs text-muted-foreground">
                        {step.users.toLocaleString()} users • {step.percentage}% conversion
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{step.users.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">
                      {step.dropoff > 0 ? `${step.dropoff}% dropoff` : 'No dropoff'}
                    </p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>0%</span>
                    <span>{step.percentage}% of total users</span>
                    <span>100%</span>
                  </div>
                  <Progress value={step.percentage} className="h-2" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Page Analytics & User Segments */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Page Performance</CardTitle>
            <CardDescription className="text-sm text-muted-foreground">
              Detailed analytics for each page with engagement metrics
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pageAnalytics.map((page, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium">{page.page}</span>
                      {getTrendArrow(page.trend)}
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{page.views.toLocaleString()} views</p>
                      <p className="text-xs text-muted-foreground">{page.uniqueVisitors.toLocaleString()} unique</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-xs">
                    <div>
                      <p className="text-muted-foreground">Avg Time</p>
                      <p className="font-medium">{page.avgTimeOnPage}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Bounce Rate</p>
                      <p className="font-medium">{page.bounceRate}%</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Conversion</p>
                      <p className="font-medium">{page.conversionRate}%</p>
                    </div>
                  </div>
                  <Progress value={page.conversionRate * 10} className="h-1" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">User Segments</CardTitle>
            <CardDescription className="text-sm text-muted-foreground">
              Behavior analysis by user segment and engagement level
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {userSegments.map((segment, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${segment.color}`}></div>
                      <div>
                        <p className="text-sm font-medium">{segment.segment}</p>
                        <p className="text-xs text-muted-foreground">
                          {segment.users.toLocaleString()} users • {segment.percentage}%
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{segment.conversionRate}%</p>
                      <p className="text-xs text-muted-foreground">conversion</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-xs">
                    <div>
                      <p className="text-muted-foreground">Session</p>
                      <p className="font-medium">{segment.avgSessionDuration}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Pages</p>
                      <p className="font-medium">{segment.pagesPerSession}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Engagement</p>
                      <p className="font-medium">High</p>
                    </div>
                  </div>
                  <Progress value={segment.conversionRate * 5} className="h-1" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Device Analytics */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Device Analytics</CardTitle>
          <CardDescription className="text-sm text-muted-foreground">
            User behavior and performance across different devices
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {deviceAnalytics.map((device, index) => {
              const IconComponent = device.icon;
              return (
                <div key={index} className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <IconComponent className="h-6 w-6 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">{device.device}</p>
                      <p className="text-xs text-muted-foreground">
                        {device.users.toLocaleString()} users • {device.percentage}%
                      </p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Avg Session</span>
                      <span className="font-medium">{device.avgSessionDuration}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Bounce Rate</span>
                      <span className="font-medium">{device.bounceRate}%</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Conversion</span>
                      <span className="font-medium">{device.conversionRate}%</span>
                    </div>
                  </div>
                  <Progress value={device.conversionRate * 10} className="h-2" />
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Analytics Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Analytics Actions</CardTitle>
          <CardDescription className="text-sm text-muted-foreground">
            Tools and actions for deeper analysis and reporting
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button variant="outline" className="h-auto p-4 flex flex-col items-start space-y-2 hover:bg-blue-50 hover:border-blue-200 transition-colors">
              <BarChart3 className="h-4 w-4 text-blue-600" />
              <div className="text-left">
                <p className="text-sm font-medium">Custom Reports</p>
                <p className="text-xs text-muted-foreground">Create detailed reports</p>
                <p className="text-xs text-blue-600 mt-1">Advanced analytics</p>
              </div>
            </Button>

            <Button variant="outline" className="h-auto p-4 flex flex-col items-start space-y-2 hover:bg-green-50 hover:border-green-200 transition-colors">
              <Download className="h-4 w-4 text-green-600" />
              <div className="text-left">
                <p className="text-sm font-medium">Export Data</p>
                <p className="text-xs text-muted-foreground">Download analytics data</p>
                <p className="text-xs text-green-600 mt-1">CSV, JSON, PDF</p>
              </div>
            </Button>

            <Button variant="outline" className="h-auto p-4 flex flex-col items-start space-y-2 hover:bg-purple-50 hover:border-purple-200 transition-colors">
              <Target className="h-4 w-4 text-purple-600" />
              <div className="text-left">
                <p className="text-sm font-medium">A/B Testing</p>
                <p className="text-xs text-muted-foreground">Test user experiences</p>
                <p className="text-xs text-purple-600 mt-1">Optimize conversions</p>
              </div>
            </Button>

            <Button variant="outline" className="h-auto p-4 flex flex-col items-start space-y-2 hover:bg-orange-50 hover:border-orange-200 transition-colors">
              <Settings className="h-4 w-4 text-orange-600" />
              <div className="text-left">
                <p className="text-sm font-medium">Analytics Settings</p>
                <p className="text-xs text-muted-foreground">Configure tracking</p>
                <p className="text-xs text-orange-600 mt-1">Customize metrics</p>
              </div>
            </Button>
          </div>

          {/* Quick Insights */}
          <div className="mt-6 pt-4 border-t">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div>
                  <p className="text-sm font-medium">Top Converting Page</p>
                  <p className="text-xs text-muted-foreground">Highest conversion rate</p>
                </div>
                <Badge className="ml-auto bg-green-100 text-green-800">Properties</Badge>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div>
                  <p className="text-sm font-medium">Engagement Score</p>
                  <p className="text-xs text-muted-foreground">Overall user engagement</p>
                </div>
                <Badge className="ml-auto bg-blue-100 text-blue-800">8.5/10</Badge>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <div>
                  <p className="text-sm font-medium">Growth Rate</p>
                  <p className="text-xs text-muted-foreground">User growth this month</p>
                </div>
                <Badge className="ml-auto bg-purple-100 text-purple-800">+12.5%</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
