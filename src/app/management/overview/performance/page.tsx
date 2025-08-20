"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/unified';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/unified';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Zap, 
  TrendingUp, 
  TrendingDown, 
  RefreshCw, 
  AlertTriangle,
  CheckCircle,
  BarChart3,
  Activity,
  Smartphone,
  Tablet,
  Laptop,
  Download,
  Upload
} from 'lucide-react';

interface PerformanceMetric {
  name: string;
  value: number;
  threshold: number;
  unit: string;
  status: 'good' | 'needs-improvement' | 'poor';
  trend: number;
}

interface PagePerformance {
  page: string;
  loadTime: number;
  fcp: number;
  lcp: number;
  cls: number;
  ttfb: number;
  status: 'good' | 'needs-improvement' | 'poor';
  visits: number;
}

interface DevicePerformance {
  device: string;
  avgLoadTime: number;
  avgFCP: number;
  avgLCP: number;
  avgCLS: number;
  sessions: number;
}

export default function PerformancePage() {
  const [timeRange, setTimeRange] = useState('24h');
  const [_selectedPage, _setSelectedPage] = useState('all');
  const [lastUpdated, setLastUpdated] = useState<string>('Just now');

  const [coreWebVitals, setCoreWebVitals] = useState<PerformanceMetric[]>([
    {
      name: 'Largest Contentful Paint (LCP)',
      value: 2.1,
      threshold: 2.5,
      unit: 's',
      status: 'good',
      trend: -0.3
    },
    {
      name: 'First Contentful Paint (FCP)',
      value: 0.9,
      threshold: 1.8,
      unit: 's',
      status: 'good',
      trend: -0.2
    },
    {
      name: 'Cumulative Layout Shift (CLS)',
      value: 0.05,
      threshold: 0.1,
      unit: '',
      status: 'good',
      trend: -0.02
    },
    {
      name: 'First Input Delay (FID)',
      value: 45,
      threshold: 100,
      unit: 'ms',
      status: 'good',
      trend: -5
    },
    {
      name: 'Time to First Byte (TTFB)',
      value: 180,
      threshold: 600,
      unit: 'ms',
      status: 'good',
      trend: -20
    }
  ]);

  const [pagePerformance, _setPagePerformance] = useState<PagePerformance[]>([
    {
      page: '/dashboard',
      loadTime: 1.8,
      fcp: 0.9,
      lcp: 2.1,
      cls: 0.05,
      ttfb: 180,
      status: 'good',
      visits: 1247
    },
    {
      page: '/users',
      loadTime: 2.3,
      fcp: 1.2,
      lcp: 2.8,
      cls: 0.08,
      ttfb: 220,
      status: 'needs-improvement',
      visits: 892
    },
    {
      page: '/properties',
      loadTime: 1.5,
      fcp: 0.7,
      lcp: 1.9,
      cls: 0.03,
      ttfb: 150,
      status: 'good',
      visits: 1567
    },
    {
      page: '/reports',
      loadTime: 3.2,
      fcp: 1.8,
      lcp: 3.5,
      cls: 0.12,
      ttfb: 350,
      status: 'poor',
      visits: 445
    }
  ]);

  const [devicePerformance, _setDevicePerformance] = useState<DevicePerformance[]>([
    {
      device: 'Desktop',
      avgLoadTime: 1.8,
      avgFCP: 0.9,
      avgLCP: 2.1,
      avgCLS: 0.05,
      sessions: 1247
    },
    {
      device: 'Mobile',
      avgLoadTime: 2.5,
      avgFCP: 1.3,
      avgLCP: 2.8,
      avgCLS: 0.08,
      sessions: 892
    },
    {
      device: 'Tablet',
      avgLoadTime: 2.1,
      avgFCP: 1.1,
      avgLCP: 2.4,
      avgCLS: 0.06,
      sessions: 334
    }
  ]);

  const _getStatusColor = (status: string) => {
    switch (status) {
      case 'good':
        return 'text-green-600';
      case 'needs-improvement':
        return 'text-yellow-600';
      case 'poor':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'good':
        return <Badge className="bg-green-100 text-green-800">Good</Badge>;
      case 'needs-improvement':
        return <Badge className="bg-yellow-100 text-yellow-800">Needs Improvement</Badge>;
      case 'poor':
        return <Badge className="bg-red-100 text-red-800">Poor</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800">Unknown</Badge>;
    }
  };

  const _getProgressColor = (value: number, threshold: number) => {
    const percentage = (value / threshold) * 100;
    if (percentage <= 80) return 'bg-green-500';
    if (percentage <= 120) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getTrendIcon = (trend: number) => {
    if (trend < 0) return <TrendingDown className="h-3 w-3 text-green-500" />;
    if (trend > 0) return <TrendingUp className="h-3 w-3 text-red-500" />;
    return <Activity className="h-3 w-3 text-gray-500" />;
  };

  const refreshData = () => {
    setLastUpdated('Just now');
    // Simulate data refresh
    setTimeout(() => {
      setCoreWebVitals(prev => prev.map(metric => ({
        ...metric,
        value: metric.value + (Math.random() - 0.5) * 0.2,
        trend: metric.trend + (Math.random() - 0.5) * 10
      })));
    }, 1000);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdated('Just now');
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  const overallScore = Math.round(
    coreWebVitals.reduce((acc, metric) => {
      const score = (metric.value / metric.threshold) * 100;
      return acc + Math.min(score, 100);
    }, 0) / coreWebVitals.length
  );

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">Performance Monitoring</h1>
          <p className="text-sm text-muted-foreground">
            Monitor Core Web Vitals and page performance metrics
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

      {/* Performance Score */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                 <Card>
           <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
             <CardTitle className="text-sm font-medium">Overall Score</CardTitle>
             <BarChart3 className="h-4 w-4 text-muted-foreground" />
           </CardHeader>
           <CardContent>
             <div className="text-2xl font-bold">{overallScore}/100</div>
             <p className="text-xs text-muted-foreground">
               Combined performance rating
             </p>
             <p className="text-xs text-muted-foreground">
               Last updated: {lastUpdated}
             </p>
           </CardContent>
         </Card>

                 <Card>
           <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
             <CardTitle className="text-sm font-medium">Avg Page Load</CardTitle>
             <Zap className="h-4 w-4 text-muted-foreground" />
           </CardHeader>
           <CardContent>
             <div className="text-2xl font-bold">
               {(pagePerformance.reduce((acc, page) => acc + page.loadTime, 0) / pagePerformance.length).toFixed(1)}s
             </div>
             <p className="text-xs text-muted-foreground">
               Time for pages to fully load
             </p>
             <p className="text-xs text-muted-foreground flex items-center">
               <TrendingDown className="h-3 w-3 mr-1 text-green-500" />
               -12% from last week
             </p>
           </CardContent>
         </Card>

                 <Card>
           <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
             <CardTitle className="text-sm font-medium">Good Pages</CardTitle>
             <CheckCircle className="h-4 w-4 text-muted-foreground" />
           </CardHeader>
           <CardContent>
             <div className="text-2xl font-bold">
               {pagePerformance.filter(p => p.status === 'good').length}/{pagePerformance.length}
             </div>
             <p className="text-xs text-muted-foreground">
               Pages meeting performance standards
             </p>
             <p className="text-xs text-muted-foreground">
               Fast loading and smooth experience
             </p>
           </CardContent>
         </Card>

                 <Card>
           <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
             <CardTitle className="text-sm font-medium">Issues</CardTitle>
             <AlertTriangle className="h-4 w-4 text-muted-foreground" />
           </CardHeader>
           <CardContent>
             <div className="text-2xl font-bold">
               {pagePerformance.filter(p => p.status === 'poor').length}
             </div>
             <p className="text-xs text-muted-foreground">
               Pages needing attention
             </p>
             <p className="text-xs text-muted-foreground">
               Slow loading or user experience issues
             </p>
           </CardContent>
         </Card>
      </div>

             {/* Core Web Vitals */}
       <Card>
         <CardHeader>
           <CardTitle className="text-lg font-semibold">Core Web Vitals</CardTitle>
           <CardDescription className="text-sm text-muted-foreground">
             Key performance metrics that measure how users experience your website
           </CardDescription>
         </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {coreWebVitals.map((metric, index) => (
              <div key={index} className="space-y-2">
                                 <div className="flex items-center justify-between">
                   <div className="flex items-center space-x-2">
                     <span className="text-sm font-medium">{metric.name}</span>
                     {getTrendIcon(metric.trend)}
                   </div>
                   <div className="flex items-center space-x-2">
                     <span className={`text-sm font-medium ${_getStatusColor(metric.status)}`}>
                       {metric.value}{metric.unit}
                     </span>
                     {getStatusBadge(metric.status)}
                   </div>
                 </div>
                 <div className="text-xs text-muted-foreground">
                   {metric.name === 'Largest Contentful Paint (LCP)' && 'How quickly the main content loads'}
                   {metric.name === 'First Contentful Paint (FCP)' && 'How quickly the first content appears'}
                   {metric.name === 'Cumulative Layout Shift (CLS)' && 'How stable the page layout is'}
                   {metric.name === 'First Input Delay (FID)' && 'How responsive the page is to user interactions'}
                   {metric.name === 'Time to First Byte (TTFB)' && 'How quickly the server responds'}
                 </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>0</span>
                    <span>Threshold: {metric.threshold}{metric.unit}</span>
                    <span>{(metric.threshold * 1.5).toFixed(1)}{metric.unit}</span>
                  </div>
                  <Progress 
                    value={(metric.value / (metric.threshold * 1.5)) * 100} 
                    className="h-2"
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

             {/* Page Performance */}
       <Card>
         <CardHeader>
           <CardTitle className="text-lg font-semibold">Page Performance</CardTitle>
           <CardDescription className="text-sm text-muted-foreground">
             How fast each page loads and performs for users
           </CardDescription>
         </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {pagePerformance.map((page, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-4">
                  <div>
                    <h3 className="text-sm font-medium">{page.page}</h3>
                    <p className="text-xs text-muted-foreground">
                      {page.visits.toLocaleString()} visits
                    </p>
                  </div>
                </div>
                                 <div className="flex items-center space-x-6">
                   <div className="text-center">
                     <p className="text-xs text-muted-foreground">Load Time</p>
                     <p className={`text-sm font-medium ${_getStatusColor(page.status)}`}>
                       {page.loadTime}s
                     </p>
                     <p className="text-xs text-muted-foreground">Total time</p>
                   </div>
                   <div className="text-center">
                     <p className="text-xs text-muted-foreground">LCP</p>
                     <p className={`text-sm font-medium ${_getStatusColor(page.status)}`}>
                       {page.lcp}s
                     </p>
                     <p className="text-xs text-muted-foreground">Main content</p>
                   </div>
                   <div className="text-center">
                     <p className="text-xs text-muted-foreground">CLS</p>
                     <p className={`text-sm font-medium ${_getStatusColor(page.status)}`}>
                       {page.cls}
                     </p>
                     <p className="text-xs text-muted-foreground">Layout stability</p>
                   </div>
                   <div className="text-center">
                     <p className="text-xs text-muted-foreground">TTFB</p>
                     <p className={`text-sm font-medium ${_getStatusColor(page.status)}`}>
                       {page.ttfb}ms
                     </p>
                     <p className="text-xs text-muted-foreground">Server response</p>
                   </div>
                   {getStatusBadge(page.status)}
                 </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Device Performance */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <Card>
           <CardHeader>
             <CardTitle className="text-lg font-semibold">Device Performance</CardTitle>
             <CardDescription className="text-sm text-muted-foreground">
               How the website performs on different devices and screen sizes
             </CardDescription>
           </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {devicePerformance.map((device, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    {device.device === 'Desktop' && <Laptop className="h-4 w-4 text-blue-500" />}
                    {device.device === 'Mobile' && <Smartphone className="h-4 w-4 text-green-500" />}
                    {device.device === 'Tablet' && <Tablet className="h-4 w-4 text-purple-500" />}
                    <div>
                      <p className="text-sm font-medium">{device.device}</p>
                      <p className="text-xs text-muted-foreground">
                        {device.sessions.toLocaleString()} sessions
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{device.avgLoadTime}s</p>
                    <p className="text-xs text-muted-foreground">avg load time</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

                 <Card>
           <CardHeader>
             <CardTitle className="text-lg font-semibold">Performance Trends</CardTitle>
             <CardDescription className="text-sm text-muted-foreground">
               How performance has changed compared to last week
             </CardDescription>
           </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <TrendingDown className="h-4 w-4 text-green-500" />
                  <div>
                    <p className="text-sm font-medium">Page Load Time</p>
                    <p className="text-xs text-muted-foreground">Average across all pages</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-green-600">-15%</p>
                  <p className="text-xs text-muted-foreground">vs last week</p>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <TrendingDown className="h-4 w-4 text-green-500" />
                  <div>
                    <p className="text-sm font-medium">LCP Score</p>
                    <p className="text-xs text-muted-foreground">Largest Contentful Paint</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-green-600">-8%</p>
                  <p className="text-xs text-muted-foreground">vs last week</p>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <TrendingUp className="h-4 w-4 text-red-500" />
                  <div>
                    <p className="text-sm font-medium">CLS Score</p>
                    <p className="text-xs text-muted-foreground">Cumulative Layout Shift</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-red-600">+3%</p>
                  <p className="text-xs text-muted-foreground">vs last week</p>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <TrendingDown className="h-4 w-4 text-green-500" />
                  <div>
                    <p className="text-sm font-medium">TTFB</p>
                    <p className="text-xs text-muted-foreground">Time to First Byte</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-green-600">-12%</p>
                  <p className="text-xs text-muted-foreground">vs last week</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

                    {/* Performance Actions */}
       <Card>
         <CardHeader>
           <CardTitle className="text-lg font-semibold">Performance Actions</CardTitle>
           <CardDescription className="text-sm text-muted-foreground">
             Tools and actions to improve website speed and user experience
           </CardDescription>
         </CardHeader>
         <CardContent>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
             <Button variant="outline" className="h-auto p-4 flex flex-col items-start space-y-2 hover:bg-blue-50 hover:border-blue-200 transition-colors">
               <Download className="h-4 w-4 text-blue-600" />
               <div className="text-left">
                 <p className="text-sm font-medium">Export Report</p>
                 <p className="text-xs text-muted-foreground">Download performance data</p>
                 <p className="text-xs text-blue-600 mt-1">PDF, CSV, JSON formats</p>
               </div>
             </Button>
             
             <Button variant="outline" className="h-auto p-4 flex flex-col items-start space-y-2 hover:bg-green-50 hover:border-green-200 transition-colors">
               <Upload className="h-4 w-4 text-green-600" />
               <div className="text-left">
                 <p className="text-sm font-medium">Optimize Images</p>
                 <p className="text-xs text-muted-foreground">Compress and optimize assets</p>
                 <p className="text-xs text-green-600 mt-1">Save up to 60% bandwidth</p>
               </div>
             </Button>
             
             <Button variant="outline" className="h-auto p-4 flex flex-col items-start space-y-2 hover:bg-purple-50 hover:border-purple-200 transition-colors">
               <BarChart3 className="h-4 w-4 text-purple-600" />
               <div className="text-left">
                 <p className="text-sm font-medium">Performance Audit</p>
                 <p className="text-xs text-muted-foreground">Run detailed analysis</p>
                 <p className="text-xs text-purple-600 mt-1">Get actionable insights</p>
               </div>
             </Button>

             <Button variant="outline" className="h-auto p-4 flex flex-col items-start space-y-2 hover:bg-orange-50 hover:border-orange-200 transition-colors">
               <Zap className="h-4 w-4 text-orange-600" />
               <div className="text-left">
                 <p className="text-sm font-medium">Quick Fix</p>
                 <p className="text-xs text-muted-foreground">Auto-optimize critical issues</p>
                 <p className="text-xs text-orange-600 mt-1">Fix common problems</p>
               </div>
             </Button>
           </div>

           {/* Quick Stats */}
           <div className="mt-6 pt-4 border-t">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
               <div className="flex items-center space-x-3">
                 <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                 <div>
                   <p className="text-sm font-medium">Optimization Score</p>
                   <p className="text-xs text-muted-foreground">Based on current metrics</p>
                 </div>
                 <Badge className="ml-auto bg-green-100 text-green-800">85/100</Badge>
               </div>
               
               <div className="flex items-center space-x-3">
                 <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                 <div>
                   <p className="text-sm font-medium">Last Audit</p>
                   <p className="text-xs text-muted-foreground">Performance check</p>
                 </div>
                 <Badge className="ml-auto bg-blue-100 text-blue-800">2 hours ago</Badge>
               </div>
               
               <div className="flex items-center space-x-3">
                 <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                 <div>
                   <p className="text-sm font-medium">Issues Found</p>
                   <p className="text-xs text-muted-foreground">Requiring attention</p>
                 </div>
                 <Badge className="ml-auto bg-purple-100 text-purple-800">3 issues</Badge>
               </div>
             </div>
           </div>
         </CardContent>
       </Card>
    </div>
  );
}
