"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/unified';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/unified';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Users,
  Activity,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Smartphone,
  Tablet,
  Laptop,
  MapPin,
  Eye,
  BarChart3,
  Wifi,
  WifiOff,
  Target,
  Settings,
  Play,
  Pause
} from 'lucide-react';

interface ActiveUser {
  id: string;
  name: string;
  email: string;
  location: string;
  device: string;
  browser: string;
  currentPage: string;
  sessionDuration: string;
  lastActivity: string;
  status: 'active' | 'idle' | 'away';
  connection: 'online' | 'offline' | 'slow';
}

interface RealTimeMetric {
  name: string;
  value: number;
  change: number;
  trend: 'up' | 'down' | 'stable';
  description: string;
}

interface PageActivity {
  page: string;
  users: number;
  percentage: number;
  avgTime: string;
  trend: number;
}

interface DeviceUsage {
  device: string;
  users: number;
  percentage: number;
  icon: React.ComponentType<{ className?: string }>;
}

interface LocationData {
  country: string;
  users: number;
  percentage: number;
  flag: string;
}

export default function RealTimeUsersPage() {
  const [isLive, setIsLive] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<string>('Just now');
  const [timeRange, setTimeRange] = useState('1h');

  const [_activeUsers, setActiveUsers] = useState<ActiveUser[]>([
    {
      id: '1',
      name: 'John Smith',
      email: 'john@company.com',
      location: 'New York, US',
      device: 'Desktop',
      browser: 'Chrome 120.0',
      currentPage: '/dashboard',
      sessionDuration: '45m 23s',
      lastActivity: '2 seconds ago',
      status: 'active',
      connection: 'online'
    },
    {
      id: '2',
      name: 'Sarah Johnson',
      email: 'sarah@company.com',
      location: 'London, UK',
      device: 'Mobile',
      browser: 'Safari 17.0',
      currentPage: '/properties',
      sessionDuration: '12m 45s',
      lastActivity: '1 minute ago',
      status: 'idle',
      connection: 'online'
    },
    {
      id: '3',
      name: 'Mike Chen',
      email: 'mike@company.com',
      location: 'Toronto, CA',
      device: 'Tablet',
      browser: 'Firefox 119.0',
      currentPage: '/reports',
      sessionDuration: '1h 23m',
      lastActivity: '30 seconds ago',
      status: 'active',
      connection: 'slow'
    }
  ]);

  // Simulate 100+ users for demonstration
  const generateMockUsers = (count: number) => {
    const users: ActiveUser[] = [];
    const names = ['Alex', 'Emma', 'David', 'Lisa', 'James', 'Maria', 'Robert', 'Anna', 'Michael', 'Sarah'];
    const locations = ['New York, US', 'London, UK', 'Toronto, CA', 'Berlin, DE', 'Sydney, AU', 'Paris, FR', 'Tokyo, JP', 'Mumbai, IN'];
    const devices = ['Desktop', 'Mobile', 'Tablet'];
    const browsers = ['Chrome 120.0', 'Safari 17.0', 'Firefox 119.0', 'Edge 120.0'];
    const pages = ['/dashboard', '/properties', '/reports', '/settings', '/users', '/analytics'];
    const statuses: ('active' | 'idle' | 'away')[] = ['active', 'idle', 'away'];
    const connections: ('online' | 'offline' | 'slow')[] = ['online', 'offline', 'slow'];

    for (let i = 1; i <= count; i++) {
      users.push({
        id: i.toString(),
        name: `${names[i % names.length]} ${Math.floor(i / names.length) + 1}`,
        email: `user${i}@company.com`,
        location: locations[i % locations.length],
        device: devices[i % devices.length],
        browser: browsers[i % browsers.length],
        currentPage: pages[i % pages.length],
        sessionDuration: `${Math.floor(Math.random() * 60) + 5}m ${Math.floor(Math.random() * 60)}s`,
        lastActivity: `${Math.floor(Math.random() * 60)} seconds ago`,
        status: statuses[i % statuses.length],
        connection: connections[i % connections.length]
      });
    }
    return users;
  };

  const [allActiveUsers] = useState<ActiveUser[]>(generateMockUsers(156)); // Simulate 156 users
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [deviceFilter, setDeviceFilter] = useState('all');

  const [realTimeMetrics, setRealTimeMetrics] = useState<RealTimeMetric[]>([
    {
      name: 'Active Users',
      value: 156,
      change: 12.5,
      trend: 'up',
      description: 'Users currently browsing the site'
    },
    {
      name: 'Live Sessions',
      value: 89,
      change: -3.2,
      trend: 'down',
      description: 'Active browser sessions'
    },
    {
      name: 'Page Views/min',
      value: 234,
      change: 8.7,
      trend: 'up',
      description: 'Page views in the last minute'
    },
    {
      name: 'Avg Session',
      value: 23,
      change: 5.1,
      trend: 'up',
      description: 'Average session duration (minutes)'
    }
  ]);

  const [pageActivity, _setPageActivity] = useState<PageActivity[]>([
    { page: '/dashboard', users: 45, percentage: 28.8, avgTime: '5m 23s', trend: 12.5 },
    { page: '/properties', users: 34, percentage: 21.8, avgTime: '8m 45s', trend: -5.2 },
    { page: '/reports', users: 23, percentage: 14.7, avgTime: '12m 12s', trend: 8.7 },
    { page: '/settings', users: 18, percentage: 11.5, avgTime: '3m 45s', trend: -2.1 },
    { page: '/users', users: 15, percentage: 9.6, avgTime: '6m 30s', trend: 15.3 }
  ]);

  const [deviceUsage, _setDeviceUsage] = useState<DeviceUsage[]>([
    { device: 'Desktop', users: 89, percentage: 57.1, icon: Laptop },
    { device: 'Mobile', users: 45, percentage: 28.8, icon: Smartphone },
    { device: 'Tablet', users: 22, percentage: 14.1, icon: Tablet }
  ]);

  const [locationData, _setLocationData] = useState<LocationData[]>([
    { country: 'United States', users: 67, percentage: 42.9, flag: '🇺🇸' },
    { country: 'United Kingdom', users: 34, percentage: 21.8, flag: '🇬🇧' },
    { country: 'Canada', users: 23, percentage: 14.7, flag: '🇨🇦' },
    { country: 'Germany', users: 18, percentage: 11.5, flag: '🇩🇪' },
    { country: 'Australia', users: 14, percentage: 9.0, flag: '🇦🇺' }
  ]);

  const _getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'text-green-600';
      case 'idle':
        return 'text-yellow-600';
      case 'away':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800">Active</Badge>;
      case 'idle':
        return <Badge className="bg-yellow-100 text-yellow-800">Idle</Badge>;
      case 'away':
        return <Badge className="bg-red-100 text-red-800">Away</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800">Unknown</Badge>;
    }
  };

  const getConnectionIcon = (connection: string) => {
    switch (connection) {
      case 'online':
        return <Wifi className="h-3 w-3 text-green-500" />;
      case 'offline':
        return <WifiOff className="h-3 w-3 text-red-500" />;
      case 'slow':
        return <Wifi className="h-3 w-3 text-yellow-500" />;
      default:
        return <Wifi className="h-3 w-3 text-gray-500" />;
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-3 w-3 text-green-500" />;
      case 'down':
        return <TrendingDown className="h-3 w-3 text-red-500" />;
      default:
        return <Activity className="h-3 w-3 text-gray-500" />;
    }
  };

  const toggleLive = () => {
    setIsLive(!isLive);
  };

  const refreshData = () => {
    setLastUpdated('Just now');
    // Simulate data refresh
    setTimeout(() => {
      setRealTimeMetrics(prev => prev.map(metric => ({
        ...metric,
        value: metric.value + Math.floor((Math.random() - 0.5) * 10),
        change: metric.change + (Math.random() - 0.5) * 5
      })));
    }, 1000);
  };

  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      setLastUpdated('Just now');
      // Simulate real-time updates
      setActiveUsers(prev => prev.map(user => ({
        ...user,
        lastActivity: `${Math.floor(Math.random() * 60)} seconds ago`
      })));
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, [isLive]);

  // Filter and pagination logic
  const filteredUsers = allActiveUsers.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
    const matchesDevice = deviceFilter === 'all' || user.device === deviceFilter;
    return matchesSearch && matchesStatus && matchesDevice;
  });

  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);
  const startIndex = (currentPage - 1) * usersPerPage;
  const endIndex = startIndex + usersPerPage;
  const currentUsers = filteredUsers.slice(startIndex, endIndex);

  const _totalActiveUsers = realTimeMetrics.find(m => m.name === 'Active Users')?.value || 0;
  const _totalSessions = realTimeMetrics.find(m => m.name === 'Live Sessions')?.value || 0;
  const _pageViewsPerMin = realTimeMetrics.find(m => m.name === 'Page Views/min')?.value || 0;

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">Real-time Users</h1>
          <p className="text-sm text-muted-foreground">
            Monitor active users, live sessions, and real-time activity
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant={isLive ? "default" : "outline"}
            size="sm"
            onClick={toggleLive}
            className={isLive ? "bg-green-600 hover:bg-green-700" : ""}
          >
            {isLive ? <Pause className="h-4 w-4 mr-2" /> : <Play className="h-4 w-4 mr-2" />}
            {isLive ? "Live" : "Paused"}
          </Button>
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="15m">Last 15m</SelectItem>
              <SelectItem value="1h">Last Hour</SelectItem>
              <SelectItem value="6h">Last 6 Hours</SelectItem>
              <SelectItem value="24h">Last 24 Hours</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm" onClick={refreshData}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Live Status */}
      {isLive && (
        <div className="flex items-center gap-2 text-sm text-green-600 bg-green-50 dark:bg-green-900/20 p-3 rounded-lg border border-green-200 dark:border-green-800">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span>Live data updating every 5 seconds</span>
          <span className="text-muted-foreground">• Last updated: {lastUpdated}</span>
        </div>
      )}

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {realTimeMetrics.map((metric, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{metric.name}</CardTitle>
              {getTrendIcon(metric.trend)}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                {metric.description}
              </p>
              <p className={`text-xs ${metric.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {metric.change >= 0 ? '+' : ''}{metric.change.toFixed(1)}% from last hour
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Active Users List */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg font-semibold">Active Users</CardTitle>
              <CardDescription className="text-sm text-muted-foreground">
                Users currently browsing the application with real-time status
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="bg-blue-100 text-blue-800">
                {filteredUsers.length} of {allActiveUsers.length} users
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1">
                             <input
                 type="text"
                 placeholder="Search users by name, email, or location..."
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
                 className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
               />
            </div>
            <div className="flex gap-2">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="idle">Idle</SelectItem>
                  <SelectItem value="away">Away</SelectItem>
                </SelectContent>
              </Select>
              <Select value={deviceFilter} onValueChange={setDeviceFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Device" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Devices</SelectItem>
                  <SelectItem value="Desktop">Desktop</SelectItem>
                  <SelectItem value="Mobile">Mobile</SelectItem>
                  <SelectItem value="Tablet">Tablet</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Users List */}
          <div className="space-y-4">
            {currentUsers.map((user, _index) => (
              <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    {getConnectionIcon(user.connection)}
                    <div className={`w-2 h-2 rounded-full ${
                      user.status === 'active' ? 'bg-green-500' :
                      user.status === 'idle' ? 'bg-yellow-500' : 'bg-red-500'
                    }`} />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 text-xs">
                  <div className="text-center">
                    <p className="text-muted-foreground">Current Page</p>
                    <p className="font-medium">{user.currentPage}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-muted-foreground">Session</p>
                    <p className="font-medium">{user.sessionDuration}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-muted-foreground">Last Activity</p>
                    <p className="font-medium">{user.lastActivity}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-muted-foreground">Device</p>
                    <p className="font-medium">{user.device}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-muted-foreground">Location</p>
                    <p className="font-medium flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {user.location}
                    </p>
                  </div>
                  {getStatusBadge(user.status)}
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-6 pt-4 border-t">
              <div className="text-sm text-muted-foreground">
                Showing {startIndex + 1} to {Math.min(endIndex, filteredUsers.length)} of {filteredUsers.length} users
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                >
                  Previous
                </Button>
                <div className="flex items-center gap-1">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    const pageNum = i + 1;
                    return (
                      <Button
                        key={pageNum}
                        variant={currentPage === pageNum ? "default" : "outline"}
                        size="sm"
                        onClick={() => setCurrentPage(pageNum)}
                        className="w-8 h-8 p-0"
                      >
                        {pageNum}
                      </Button>
                    );
                  })}
                  {totalPages > 5 && (
                    <>
                      <span className="text-muted-foreground">...</span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage(totalPages)}
                        className="w-8 h-8 p-0"
                      >
                        {totalPages}
                      </Button>
                    </>
                  )}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                >
                  Next
                </Button>
              </div>
            </div>
          )}

          {/* No Results */}
          {currentUsers.length === 0 && (
            <div className="text-center py-8">
              <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No users found matching your criteria</p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearchTerm('');
                  setStatusFilter('all');
                  setDeviceFilter('all');
                  setCurrentPage(1);
                }}
                className="mt-2"
              >
                Clear Filters
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Page Activity & Device Usage */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Page Activity</CardTitle>
            <CardDescription className="text-sm text-muted-foreground">
              Most visited pages and user engagement
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pageActivity.map((page, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium">{page.page}</span>
                      {getTrendIcon(page.trend > 0 ? 'up' : 'down')}
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium">{page.users} users</span>
                      <Badge className="bg-blue-100 text-blue-800">{page.percentage}%</Badge>
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Avg time: {page.avgTime} • {page.trend > 0 ? '+' : ''}{page.trend}% trend
                  </div>
                  <Progress value={page.percentage} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Device Usage</CardTitle>
            <CardDescription className="text-sm text-muted-foreground">
              How users access the application across devices
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {deviceUsage.map((device, index) => {
                const IconComponent = device.icon;
                return (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <IconComponent className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">{device.device}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium">{device.users} users</span>
                        <Badge className="bg-purple-100 text-purple-800">{device.percentage}%</Badge>
                      </div>
                    </div>
                    <Progress value={device.percentage} className="h-2" />
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Geographic Distribution */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Geographic Distribution</CardTitle>
          <CardDescription className="text-sm text-muted-foreground">
            Where your active users are located globally
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {locationData.map((location, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <span className="text-lg">{location.flag}</span>
                  <div>
                    <p className="text-sm font-medium">{location.country}</p>
                    <p className="text-xs text-muted-foreground">{location.users} active users</p>
                  </div>
                </div>
                <Badge className="bg-green-100 text-green-800">{location.percentage}%</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Real-time Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Real-time Actions</CardTitle>
          <CardDescription className="text-sm text-muted-foreground">
            Tools and actions for monitoring and managing live users
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button variant="outline" className="h-auto p-4 flex flex-col items-start space-y-2 hover:bg-blue-50 hover:border-blue-200 transition-colors">
              <Eye className="h-4 w-4 text-blue-600" />
              <div className="text-left">
                <p className="text-sm font-medium">User Tracking</p>
                <p className="text-xs text-muted-foreground">Monitor specific users</p>
                <p className="text-xs text-blue-600 mt-1">Real-time analytics</p>
              </div>
            </Button>

            <Button variant="outline" className="h-auto p-4 flex flex-col items-start space-y-2 hover:bg-green-50 hover:border-green-200 transition-colors">
              <Target className="h-4 w-4 text-green-600" />
              <div className="text-left">
                <p className="text-sm font-medium">Session Recording</p>
                <p className="text-xs text-muted-foreground">Record user sessions</p>
                <p className="text-xs text-green-600 mt-1">Understand behavior</p>
              </div>
            </Button>

            <Button variant="outline" className="h-auto p-4 flex flex-col items-start space-y-2 hover:bg-purple-50 hover:border-purple-200 transition-colors">
              <BarChart3 className="h-4 w-4 text-purple-600" />
              <div className="text-left">
                <p className="text-sm font-medium">Live Analytics</p>
                <p className="text-xs text-muted-foreground">Real-time insights</p>
                <p className="text-xs text-purple-600 mt-1">Performance metrics</p>
              </div>
            </Button>

            <Button variant="outline" className="h-auto p-4 flex flex-col items-start space-y-2 hover:bg-orange-50 hover:border-orange-200 transition-colors">
              <Settings className="h-4 w-4 text-orange-600" />
              <div className="text-left">
                <p className="text-sm font-medium">Alert Settings</p>
                <p className="text-xs text-muted-foreground">Configure notifications</p>
                <p className="text-xs text-orange-600 mt-1">Stay informed</p>
              </div>
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="mt-6 pt-4 border-t">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div>
                  <p className="text-sm font-medium">Peak Users</p>
                  <p className="text-xs text-muted-foreground">Highest concurrent users</p>
                </div>
                <Badge className="ml-auto bg-green-100 text-green-800">189 users</Badge>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div>
                  <p className="text-sm font-medium">Avg Session</p>
                  <p className="text-xs text-muted-foreground">Time spent on site</p>
                </div>
                <Badge className="ml-auto bg-blue-100 text-blue-800">23m 45s</Badge>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <div>
                  <p className="text-sm font-medium">Bounce Rate</p>
                  <p className="text-xs text-muted-foreground">Single page sessions</p>
                </div>
                <Badge className="ml-auto bg-purple-100 text-purple-800">12.3%</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
