"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/unified';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/unified';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  CheckCircle,
  XCircle,
  Activity,
  Bug,
  Shield,
  FileText,
  Globe,
  Eye,
  Settings
} from 'lucide-react';

interface ErrorMetric {
  name: string;
  count: number;
  percentage: number;
  severity: 'critical' | 'high' | 'medium' | 'low';
  trend: number;
  affectedUsers: number;
}

interface JavaScriptError {
  id: string;
  message: string;
  stack: string;
  file: string;
  line: number;
  column: number;
  severity: 'critical' | 'high' | 'medium' | 'low';
  occurrences: number;
  lastSeen: string;
  status: 'active' | 'resolved' | 'investigating';
  affectedUsers: number;
  browser: string;
  device: string;
}

interface APIError {
  endpoint: string;
  method: string;
  statusCode: number;
  count: number;
  avgResponseTime: number;
  errorRate: number;
  lastOccurrence: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
}

interface ErrorTrend {
  period: string;
  totalErrors: number;
  criticalErrors: number;
  resolvedErrors: number;
  newErrors: number;
}

export default function ClientErrorsPage() {
  const [timeRange, setTimeRange] = useState('24h');
  const [_lastUpdated, setLastUpdated] = useState<string>('Just now');
  const [_selectedSeverity, _setSelectedSeverity] = useState('all');

  const [errorMetrics, setErrorMetrics] = useState<ErrorMetric[]>([
    {
      name: 'JavaScript Errors',
      count: 156,
      percentage: 45,
      severity: 'high',
      trend: 12.5,
      affectedUsers: 89
    },
    {
      name: 'API Timeouts',
      count: 89,
      percentage: 26,
      severity: 'medium',
      trend: -8.3,
      affectedUsers: 45
    },
    {
      name: 'Network Errors',
      count: 67,
      percentage: 19,
      severity: 'medium',
      trend: 5.2,
      affectedUsers: 34
    },
    {
      name: 'Resource Load Failures',
      count: 34,
      percentage: 10,
      severity: 'low',
      trend: -15.7,
      affectedUsers: 12
    }
  ]);

  const [javascriptErrors, _setJavascriptErrors] = useState<JavaScriptError[]>([
    {
      id: 'ERR-001',
      message: 'Cannot read property \'length\' of undefined',
      stack: 'TypeError: Cannot read property \'length\' of undefined\n    at processData (app.js:45:12)\n    at handleSubmit (form.js:23:8)',
      file: '/src/components/forms/PropertyForm.tsx',
      line: 45,
      column: 12,
      severity: 'high',
      occurrences: 23,
      lastSeen: '2 minutes ago',
      status: 'active',
      affectedUsers: 15,
      browser: 'Chrome 120.0',
      device: 'Desktop'
    },
    {
      id: 'ERR-002',
      message: 'Network request failed',
      stack: 'FetchError: Network request failed\n    at fetchData (api.js:67:15)\n    at loadProperties (propertyService.js:34:9)',
      file: '/src/services/api/client.ts',
      line: 67,
      column: 15,
      severity: 'critical',
      occurrences: 45,
      lastSeen: '5 minutes ago',
      status: 'investigating',
      affectedUsers: 28,
      browser: 'Firefox 119.0',
      device: 'Mobile'
    },
    {
      id: 'ERR-003',
      message: 'Component is trying to render null',
      stack: 'ReactError: Component is trying to render null\n    at renderComponent (react.js:234:7)\n    at UserList (UserList.tsx:56:12)',
      file: '/src/components/user-management/UserList.tsx',
      line: 56,
      column: 12,
      severity: 'medium',
      occurrences: 12,
      lastSeen: '15 minutes ago',
      status: 'resolved',
      affectedUsers: 8,
      browser: 'Safari 17.0',
      device: 'Tablet'
    }
  ]);

  const [apiErrors, _setApiErrors] = useState<APIError[]>([
    {
      endpoint: '/api/properties',
      method: 'GET',
      statusCode: 500,
      count: 34,
      avgResponseTime: 2500,
      errorRate: 8.5,
      lastOccurrence: '3 minutes ago',
      severity: 'high'
    },
    {
      endpoint: '/api/users',
      method: 'POST',
      statusCode: 400,
      count: 23,
      avgResponseTime: 1200,
      errorRate: 5.2,
      lastOccurrence: '8 minutes ago',
      severity: 'medium'
    },
    {
      endpoint: '/api/reports',
      method: 'GET',
      statusCode: 504,
      count: 12,
      avgResponseTime: 8000,
      errorRate: 12.3,
      lastOccurrence: '1 minute ago',
      severity: 'critical'
    }
  ]);

  const [errorTrends, _setErrorTrends] = useState<ErrorTrend[]>([
    { period: 'Last Hour', totalErrors: 45, criticalErrors: 8, resolvedErrors: 12, newErrors: 5 },
    { period: 'Last 6 Hours', totalErrors: 156, criticalErrors: 23, resolvedErrors: 45, newErrors: 18 },
    { period: 'Last 24 Hours', totalErrors: 567, criticalErrors: 89, resolvedErrors: 234, newErrors: 67 },
    { period: 'Last 7 Days', totalErrors: 2345, criticalErrors: 345, resolvedErrors: 1234, newErrors: 234 }
  ]);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'text-red-600';
      case 'high':
        return 'text-orange-600';
      case 'medium':
        return 'text-yellow-600';
      case 'low':
        return 'text-blue-600';
      default:
        return 'text-gray-600';
    }
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'critical':
        return <Badge className="bg-red-100 text-red-800">Critical</Badge>;
      case 'high':
        return <Badge className="bg-orange-100 text-orange-800">High</Badge>;
      case 'medium':
        return <Badge className="bg-yellow-100 text-yellow-800">Medium</Badge>;
      case 'low':
        return <Badge className="bg-blue-100 text-blue-800">Low</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800">Unknown</Badge>;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-red-100 text-red-800">Active</Badge>;
      case 'investigating':
        return <Badge className="bg-yellow-100 text-yellow-800">Investigating</Badge>;
      case 'resolved':
        return <Badge className="bg-green-100 text-green-800">Resolved</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800">Unknown</Badge>;
    }
  };

  const getTrendIcon = (trend: number) => {
    if (trend > 0) return <TrendingUp className="h-3 w-3 text-red-500" />;
    if (trend < 0) return <TrendingDown className="h-3 w-3 text-green-500" />;
    return <Activity className="h-3 w-3 text-gray-500" />;
  };

  const refreshData = () => {
    setLastUpdated('Just now');
    // Simulate data refresh
    setTimeout(() => {
      setErrorMetrics(prev => prev.map(metric => ({
        ...metric,
        count: metric.count + Math.floor((Math.random() - 0.5) * 10),
        trend: metric.trend + (Math.random() - 0.5) * 5
      })));
    }, 1000);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdated('Just now');
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  const totalErrors = errorMetrics.reduce((acc, metric) => acc + metric.count, 0);
  const criticalErrors = errorMetrics.filter(m => m.severity === 'critical').reduce((acc, m) => acc + m.count, 0);
  const affectedUsers = errorMetrics.reduce((acc, metric) => acc + metric.affectedUsers, 0);
  const errorRate = (totalErrors / 1000) * 100; // Assuming 1000 total requests

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">Client Errors Monitoring</h1>
          <p className="text-sm text-muted-foreground">
            Track JavaScript errors, API failures, and client-side issues
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1h">Last Hour</SelectItem>
              <SelectItem value="24h">Last 24h</SelectItem>
              <SelectItem value="7d">Last 7 Days</SelectItem>
              <SelectItem value="30d">Last 30 Days</SelectItem>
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
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Errors</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalErrors}</div>
            <p className="text-xs text-muted-foreground">
              Errors in the last {timeRange}
            </p>
            <p className="text-xs text-muted-foreground">
              {errorRate.toFixed(1)}% error rate
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical Errors</CardTitle>
            <XCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{criticalErrors}</div>
            <p className="text-xs text-muted-foreground">
              High priority issues
            </p>
            <p className="text-xs text-muted-foreground">
              Require immediate attention
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Affected Users</CardTitle>
            <Globe className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{affectedUsers}</div>
            <p className="text-xs text-muted-foreground">
              Users experiencing issues
            </p>
            <p className="text-xs text-muted-foreground">
              Impact on user experience
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Resolved Today</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">23</div>
            <p className="text-xs text-muted-foreground">
              Issues fixed today
            </p>
            <p className="text-xs text-muted-foreground">
              Improving stability
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Error Categories */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Error Categories</CardTitle>
          <CardDescription className="text-sm text-muted-foreground">
            Breakdown of different types of client-side errors
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {errorMetrics.map((metric, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium">{metric.name}</span>
                    {getTrendIcon(metric.trend)}
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`text-sm font-medium ${getSeverityColor(metric.severity)}`}>
                      {metric.count} errors
                    </span>
                    {getSeverityBadge(metric.severity)}
                  </div>
                </div>
                <div className="text-xs text-muted-foreground">
                  {metric.name === 'JavaScript Errors' && 'Runtime errors in client-side JavaScript code'}
                  {metric.name === 'API Timeouts' && 'Requests that exceed timeout limits'}
                  {metric.name === 'Network Errors' && 'Failed network requests and connectivity issues'}
                  {metric.name === 'Resource Load Failures' && 'Failed loading of images, scripts, or other resources'}
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>0</span>
                    <span>{metric.percentage}% of total errors</span>
                    <span>{metric.affectedUsers} users affected</span>
                  </div>
                  <Progress
                    value={metric.percentage}
                    className="h-2"
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* JavaScript Errors */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">JavaScript Errors</CardTitle>
          <CardDescription className="text-sm text-muted-foreground">
            Detailed view of runtime JavaScript errors with stack traces
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {javascriptErrors.map((error, index) => (
              <div key={index} className="border rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Bug className="h-4 w-4 text-red-500" />
                    <div>
                      <h3 className="text-sm font-medium">{error.message}</h3>
                      <p className="text-xs text-muted-foreground">
                        {error.file}:{error.line}:{error.column}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {getSeverityBadge(error.severity)}
                    {getStatusBadge(error.status)}
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  <div>
                    <p className="text-muted-foreground">Occurrences</p>
                    <p className="font-medium">{error.occurrences}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Affected Users</p>
                    <p className="font-medium">{error.affectedUsers}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Last Seen</p>
                    <p className="font-medium">{error.lastSeen}</p>
                  </div>
                </div>

                                 <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded text-xs font-mono border border-gray-200 dark:border-gray-700">
                   <p className="text-gray-700 dark:text-gray-300 mb-1 font-medium">Stack Trace:</p>
                   <pre className="whitespace-pre-wrap text-gray-900 dark:text-gray-100">{error.stack}</pre>
                 </div>

                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <div className="flex items-center space-x-4">
                    <span>{error.browser}</span>
                    <span>{error.device}</span>
                  </div>
                  <Button variant="outline" size="sm">
                    <Eye className="h-3 w-3 mr-1" />
                    View Details
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* API Errors */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">API Response Errors</CardTitle>
            <CardDescription className="text-sm text-muted-foreground">
              Failed API requests and their impact on user experience
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {apiErrors.map((apiError, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${
                      apiError.severity === 'critical' ? 'bg-red-500' :
                      apiError.severity === 'high' ? 'bg-orange-500' :
                      apiError.severity === 'medium' ? 'bg-yellow-500' : 'bg-blue-500'
                    }`} />
                    <div>
                      <p className="text-sm font-medium">{apiError.method} {apiError.endpoint}</p>
                      <p className="text-xs text-muted-foreground">
                        Status: {apiError.statusCode} • {apiError.count} errors
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{apiError.avgResponseTime}ms</p>
                    <p className="text-xs text-muted-foreground">{apiError.errorRate}% error rate</p>
                    <p className="text-xs text-muted-foreground">{apiError.lastOccurrence}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Error Trends</CardTitle>
            <CardDescription className="text-sm text-muted-foreground">
              How error rates have changed over time
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {errorTrends.map((trend, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="text-sm font-medium">{trend.period}</p>
                    <p className="text-xs text-muted-foreground">
                      {trend.newErrors} new, {trend.resolvedErrors} resolved
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{trend.totalErrors}</p>
                    <p className="text-xs text-red-600">{trend.criticalErrors} critical</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Error Resolution Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Error Resolution Actions</CardTitle>
          <CardDescription className="text-sm text-muted-foreground">
            Tools and actions to resolve and prevent client-side errors
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button variant="outline" className="h-auto p-4 flex flex-col items-start space-y-2 hover:bg-blue-50 hover:border-blue-200 transition-colors">
              <Bug className="h-4 w-4 text-blue-600" />
              <div className="text-left">
                <p className="text-sm font-medium">Error Analysis</p>
                <p className="text-xs text-muted-foreground">Deep dive into error patterns</p>
                <p className="text-xs text-blue-600 mt-1">Identify root causes</p>
              </div>
            </Button>
            
            <Button variant="outline" className="h-auto p-4 flex flex-col items-start space-y-2 hover:bg-green-50 hover:border-green-200 transition-colors">
              <Shield className="h-4 w-4 text-green-600" />
              <div className="text-left">
                <p className="text-sm font-medium">Error Prevention</p>
                <p className="text-xs text-muted-foreground">Implement safeguards</p>
                <p className="text-xs text-green-600 mt-1">Reduce future errors</p>
              </div>
            </Button>
            
            <Button variant="outline" className="h-auto p-4 flex flex-col items-start space-y-2 hover:bg-purple-50 hover:border-purple-200 transition-colors">
              <FileText className="h-4 w-4 text-purple-600" />
              <div className="text-left">
                <p className="text-sm font-medium">Error Report</p>
                <p className="text-xs text-muted-foreground">Generate detailed report</p>
                <p className="text-xs text-purple-600 mt-1">Share with team</p>
              </div>
            </Button>

            <Button variant="outline" className="h-auto p-4 flex flex-col items-start space-y-2 hover:bg-orange-50 hover:border-orange-200 transition-colors">
              <Settings className="h-4 w-4 text-orange-600" />
              <div className="text-left">
                <p className="text-sm font-medium">Error Settings</p>
                <p className="text-xs text-muted-foreground">Configure monitoring</p>
                <p className="text-xs text-orange-600 mt-1">Customize alerts</p>
              </div>
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="mt-6 pt-4 border-t">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <div>
                  <p className="text-sm font-medium">Error Rate</p>
                  <p className="text-xs text-muted-foreground">Current error percentage</p>
                </div>
                <Badge className="ml-auto bg-red-100 text-red-800">{errorRate.toFixed(1)}%</Badge>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <div>
                  <p className="text-sm font-medium">Critical Issues</p>
                  <p className="text-xs text-muted-foreground">High priority errors</p>
                </div>
                <Badge className="ml-auto bg-orange-100 text-orange-800">{criticalErrors}</Badge>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div>
                  <p className="text-sm font-medium">Resolution Rate</p>
                  <p className="text-xs text-muted-foreground">Errors fixed today</p>
                </div>
                <Badge className="ml-auto bg-green-100 text-green-800">23</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
