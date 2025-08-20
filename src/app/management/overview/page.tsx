"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/unified';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/unified';
import { Progress } from '@/components/ui/progress';
import { 
  CheckCircle, 
  AlertTriangle, 
  XCircle, 
  Clock, 
  Globe, 
  Users, 
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Monitor,
  Smartphone,
  Tablet,
  Laptop,
  Zap
} from 'lucide-react';

interface FrontendComponent {
  name: string;
  status: 'healthy' | 'warning' | 'error' | 'offline';
  loadTime: number;
  uptime: number;
  lastCheck: string;
}

interface UserMetrics {
  activeUsers: number;
  pageViews: number;
  sessionDuration: number;
  bounceRate: number;
}

interface PerformanceMetrics {
  pageLoadTime: number;
  firstContentfulPaint: number;
  largestContentfulPaint: number;
  cumulativeLayoutShift: number;
}

export default function SystemOverviewPage() {
  const [frontendComponents, _setFrontendComponents] = useState<FrontendComponent[]>([
    {
      name: 'Main Application',
      status: 'healthy',
      loadTime: 1.2,
      uptime: 99.98,
      lastCheck: '2 minutes ago'
    },
    {
      name: 'Authentication Module',
      status: 'healthy',
      loadTime: 0.8,
      uptime: 99.99,
      lastCheck: '1 minute ago'
    },
    {
      name: 'Dashboard Components',
      status: 'warning',
      loadTime: 2.5,
      uptime: 99.95,
      lastCheck: '30 seconds ago'
    },
    {
      name: 'File Upload System',
      status: 'healthy',
      loadTime: 1.8,
      uptime: 99.97,
      lastCheck: '3 minutes ago'
    },
    {
      name: 'Real-time Updates',
      status: 'error',
      loadTime: 5.2,
      uptime: 98.5,
      lastCheck: '5 minutes ago'
    }
  ]);

  const [userMetrics, setUserMetrics] = useState<UserMetrics>({
    activeUsers: 1247,
    pageViews: 8923,
    sessionDuration: 8.5,
    bounceRate: 23.4
  });

  const [performanceMetrics, _setPerformanceMetrics] = useState<PerformanceMetrics>({
    pageLoadTime: 1.8,
    firstContentfulPaint: 0.9,
    largestContentfulPaint: 2.1,
    cumulativeLayoutShift: 0.05
  });

  const [overallStatus, _setOverallStatus] = useState<'healthy' | 'warning' | 'error'>('warning');
  const [lastUpdated, setLastUpdated] = useState<string>('Just now');

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case 'error':
        return <XCircle className="h-4 w-4 text-red-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy':
        return 'bg-green-100 text-green-800';
      case 'warning':
        return 'bg-yellow-100 text-yellow-800';
      case 'error':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPerformanceColor = (value: number, threshold: number) => {
    if (value <= threshold) return 'text-green-600';
    if (value <= threshold * 1.5) return 'text-yellow-600';
    return 'text-red-600';
  };

  const refreshData = () => {
    setLastUpdated('Just now');
    // Simulate data refresh
    setTimeout(() => {
      setUserMetrics({
        activeUsers: Math.floor(Math.random() * 500) + 1000,
        pageViews: Math.floor(Math.random() * 2000) + 8000,
        sessionDuration: Math.random() * 5 + 6,
        bounceRate: Math.random() * 10 + 20
      });
    }, 1000);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdated('Just now');
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  const healthyComponents = frontendComponents.filter(c => c.status === 'healthy').length;
  const totalComponents = frontendComponents.length;

    return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">Frontend System Overview</h1>
          <p className="text-sm text-muted-foreground">
            Monitor client-side performance, user experience, and frontend component health
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant={overallStatus === 'healthy' ? 'default' : overallStatus === 'warning' ? 'secondary' : 'destructive'}>
            {overallStatus === 'healthy' ? 'All Systems Operational' :
             overallStatus === 'warning' ? 'Minor Issues Detected' : 'Critical Issues'}
          </Badge>
          <Button variant="outline" size="sm" onClick={refreshData}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Frontend Status Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Frontend Health</CardTitle>
            <Monitor className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Math.round((healthyComponents / totalComponents) * 100)}%</div>
            <p className="text-xs text-muted-foreground">
              {healthyComponents} of {totalComponents} components healthy
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userMetrics.activeUsers.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <TrendingUp className="h-3 w-3 mr-1 text-green-500" />
              +12% from last hour
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Page Load Time</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{performanceMetrics.pageLoadTime}s</div>
            <p className="text-xs text-muted-foreground">
              Last updated: {lastUpdated}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Client Errors</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">
              1 critical, 2 warnings
            </p>
          </CardContent>
        </Card>
      </div>

             {/* Frontend Component Health */}
       <Card>
         <CardHeader>
           <CardTitle className="text-lg font-semibold">Frontend Component Health</CardTitle>
           <CardDescription className="text-sm text-muted-foreground">
             Real-time status of client-side components and modules
           </CardDescription>
         </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {frontendComponents.map((component, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                                 <div className="flex items-center space-x-4">
                   {getStatusIcon(component.status)}
                   <div>
                     <h3 className="text-sm font-medium">{component.name}</h3>
                     <p className="text-xs text-muted-foreground">
                       Load Time: {component.loadTime}s • Uptime: {component.uptime}%
                     </p>
                   </div>
                 </div>
                <div className="flex items-center space-x-4">
                  <Badge className={getStatusColor(component.status)}>
                    {component.status}
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    {component.lastCheck}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Performance & User Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <Card>
           <CardHeader>
             <CardTitle className="text-lg font-semibold">Core Web Vitals</CardTitle>
             <CardDescription className="text-sm text-muted-foreground">
               Key performance metrics for user experience
             </CardDescription>
           </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Page Load Time</span>
                <span className={`text-sm font-medium ${getPerformanceColor(performanceMetrics.pageLoadTime, 2)}`}>
                  {performanceMetrics.pageLoadTime}s
                </span>
              </div>
              <Progress value={(performanceMetrics.pageLoadTime / 3) * 100} className="h-2" />
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">First Contentful Paint</span>
                <span className={`text-sm font-medium ${getPerformanceColor(performanceMetrics.firstContentfulPaint, 1.5)}`}>
                  {performanceMetrics.firstContentfulPaint}s
                </span>
              </div>
              <Progress value={(performanceMetrics.firstContentfulPaint / 2.5) * 100} className="h-2" />
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Largest Contentful Paint</span>
                <span className={`text-sm font-medium ${getPerformanceColor(performanceMetrics.largestContentfulPaint, 2.5)}`}>
                  {performanceMetrics.largestContentfulPaint}s
                </span>
              </div>
              <Progress value={(performanceMetrics.largestContentfulPaint / 4) * 100} className="h-2" />
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Cumulative Layout Shift</span>
                <span className={`text-sm font-medium ${getPerformanceColor(performanceMetrics.cumulativeLayoutShift, 0.1)}`}>
                  {performanceMetrics.cumulativeLayoutShift}
                </span>
              </div>
              <Progress value={(performanceMetrics.cumulativeLayoutShift / 0.25) * 100} className="h-2" />
            </div>
          </CardContent>
        </Card>

                 <Card>
           <CardHeader>
             <CardTitle className="text-lg font-semibold">User Engagement</CardTitle>
             <CardDescription className="text-sm text-muted-foreground">
               Real-time user activity and engagement metrics
             </CardDescription>
           </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Users className="h-4 w-4 text-blue-500" />
                  <div>
                    <p className="text-sm font-medium">Active Users</p>
                    <p className="text-xs text-muted-foreground">Currently online</p>
                  </div>
                </div>
                <span className="text-lg font-bold">{userMetrics.activeUsers.toLocaleString()}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Globe className="h-4 w-4 text-green-500" />
                  <div>
                    <p className="text-sm font-medium">Page Views</p>
                    <p className="text-xs text-muted-foreground">Last hour</p>
                  </div>
                </div>
                <span className="text-lg font-bold">{userMetrics.pageViews.toLocaleString()}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Clock className="h-4 w-4 text-purple-500" />
                  <div>
                    <p className="text-sm font-medium">Avg Session</p>
                    <p className="text-xs text-muted-foreground">Duration</p>
                  </div>
                </div>
                <span className="text-lg font-bold">{userMetrics.sessionDuration.toFixed(1)}m</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <TrendingDown className="h-4 w-4 text-orange-500" />
                  <div>
                    <p className="text-sm font-medium">Bounce Rate</p>
                    <p className="text-xs text-muted-foreground">Single page sessions</p>
                  </div>
                </div>
                <span className="text-lg font-bold">{userMetrics.bounceRate.toFixed(1)}%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

             {/* Device & Browser Analytics */}
       <Card>
         <CardHeader>
           <CardTitle className="text-lg font-semibold">Device & Browser Analytics</CardTitle>
           <CardDescription className="text-sm text-muted-foreground">
             User device and browser distribution
           </CardDescription>
         </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <Laptop className="h-8 w-8 mx-auto mb-2 text-blue-500" />
              <p className="text-sm font-medium">Desktop</p>
              <p className="text-2xl font-bold">68%</p>
            </div>
            <div className="text-center">
              <Smartphone className="h-8 w-8 mx-auto mb-2 text-green-500" />
              <p className="text-sm font-medium">Mobile</p>
              <p className="text-2xl font-bold">24%</p>
            </div>
            <div className="text-center">
              <Tablet className="h-8 w-8 mx-auto mb-2 text-purple-500" />
              <p className="text-sm font-medium">Tablet</p>
              <p className="text-2xl font-bold">8%</p>
            </div>
            <div className="text-center">
              <Globe className="h-8 w-8 mx-auto mb-2 text-orange-500" />
              <p className="text-sm font-medium">Chrome</p>
              <p className="text-2xl font-bold">72%</p>
            </div>
          </div>
        </CardContent>
      </Card>

             {/* Recent Frontend Events */}
       <Card>
         <CardHeader>
           <CardTitle className="text-lg font-semibold">Recent Frontend Events</CardTitle>
           <CardDescription className="text-sm text-muted-foreground">
             Latest client-side errors and performance events
           </CardDescription>
         </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="h-4 w-4 text-red-500 mt-1" />
              <div>
                <p className="text-sm font-medium">JavaScript error in Dashboard component</p>
                <p className="text-xs text-muted-foreground">5 minutes ago • Chrome 120.0.0</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <AlertTriangle className="h-4 w-4 text-yellow-500 mt-1" />
              <div>
                <p className="text-sm font-medium">Slow API response in User Management</p>
                <p className="text-xs text-muted-foreground">30 seconds ago • Firefox 121.0</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <CheckCircle className="h-4 w-4 text-green-500 mt-1" />
              <div>
                <p className="text-sm font-medium">Performance optimization completed</p>
                <p className="text-xs text-muted-foreground">2 hours ago • All browsers</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <CheckCircle className="h-4 w-4 text-green-500 mt-1" />
              <div>
                <p className="text-sm font-medium">New feature deployment successful</p>
                <p className="text-xs text-muted-foreground">4 hours ago • Production</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
