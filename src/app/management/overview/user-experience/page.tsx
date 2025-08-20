"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/unified';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/unified';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Users,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  BarChart3,
  Activity,
  Heart,
  MessageSquare,
  Eye,
  MousePointer,
  Smartphone,
  Tablet,
  Laptop,
  Target,
  Zap,
  Clock
} from 'lucide-react';

interface UserEngagementMetric {
  name: string;
  value: number;
  target: number;
  unit: string;
  status: 'excellent' | 'good' | 'needs-improvement' | 'poor';
  trend: number;
}

interface UserSatisfactionMetric {
  metric: string;
  score: number;
  responses: number;
  trend: number;
  category: 'overall' | 'ease-of-use' | 'performance' | 'design' | 'functionality';
}

interface UserBehavior {
  action: string;
  count: number;
  percentage: number;
  avgTime: number;
  trend: number;
}

interface DeviceEngagement {
  device: string;
  sessions: number;
  avgSessionDuration: number;
  bounceRate: number;
  conversionRate: number;
  satisfaction: number;
}

export default function UserExperiencePage() {
  const [timeRange, setTimeRange] = useState('24h');
  const [_lastUpdated, setLastUpdated] = useState<string>('Just now');

  const [userEngagement, setUserEngagement] = useState<UserEngagementMetric[]>([
    {
      name: 'Active Users',
      value: 1247,
      target: 1000,
      unit: 'users',
      status: 'excellent',
      trend: 12.5
    },
    {
      name: 'Session Duration',
      value: 8.5,
      target: 5.0,
      unit: 'minutes',
      status: 'excellent',
      trend: 15.2
    },
    {
      name: 'Page Views per Session',
      value: 4.2,
      target: 3.0,
      unit: 'pages',
      status: 'good',
      trend: 8.7
    },
    {
      name: 'Bounce Rate',
      value: 32,
      target: 40,
      unit: '%',
      status: 'good',
      trend: -5.3
    },
    {
      name: 'Return Rate',
      value: 68,
      target: 60,
      unit: '%',
      status: 'excellent',
      trend: 7.8
    }
  ]);

  const [userSatisfaction, _setUserSatisfaction] = useState<UserSatisfactionMetric[]>([
    {
      metric: 'Overall Satisfaction',
      score: 4.6,
      responses: 892,
      trend: 0.2,
      category: 'overall'
    },
    {
      metric: 'Ease of Use',
      score: 4.4,
      responses: 756,
      trend: 0.1,
      category: 'ease-of-use'
    },
    {
      metric: 'Performance',
      score: 4.3,
      responses: 634,
      trend: 0.3,
      category: 'performance'
    },
    {
      metric: 'Design & UI',
      score: 4.7,
      responses: 823,
      trend: 0.4,
      category: 'design'
    },
    {
      metric: 'Functionality',
      score: 4.5,
      responses: 678,
      trend: 0.2,
      category: 'functionality'
    }
  ]);

  const [userBehavior, _setUserBehavior] = useState<UserBehavior[]>([
    {
      action: 'Property Search',
      count: 2341,
      percentage: 45,
      avgTime: 2.3,
      trend: 12.5
    },
    {
      action: 'Document Upload',
      count: 1234,
      percentage: 24,
      avgTime: 1.8,
      trend: 8.7
    },
    {
      action: 'Report Generation',
      count: 892,
      percentage: 17,
      avgTime: 3.2,
      trend: 15.3
    },
    {
      action: 'User Management',
      count: 567,
      percentage: 11,
      avgTime: 1.5,
      trend: 5.2
    },
    {
      action: 'Settings Configuration',
      count: 234,
      percentage: 4,
      avgTime: 2.1,
      trend: -2.1
    }
  ]);

  const [deviceEngagement, _setDeviceEngagement] = useState<DeviceEngagement[]>([
    {
      device: 'Desktop',
      sessions: 1247,
      avgSessionDuration: 9.2,
      bounceRate: 28,
      conversionRate: 12.5,
      satisfaction: 4.6
    },
    {
      device: 'Mobile',
      sessions: 892,
      avgSessionDuration: 6.8,
      bounceRate: 38,
      conversionRate: 8.3,
      satisfaction: 4.3
    },
    {
      device: 'Tablet',
      sessions: 334,
      avgSessionDuration: 7.5,
      bounceRate: 32,
      conversionRate: 10.2,
      satisfaction: 4.4
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent':
        return 'text-green-600';
      case 'good':
        return 'text-blue-600';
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
      case 'excellent':
        return <Badge className="bg-green-100 text-green-800">Excellent</Badge>;
      case 'good':
        return <Badge className="bg-blue-100 text-blue-800">Good</Badge>;
      case 'needs-improvement':
        return <Badge className="bg-yellow-100 text-yellow-800">Needs Improvement</Badge>;
      case 'poor':
        return <Badge className="bg-red-100 text-red-800">Poor</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800">Unknown</Badge>;
    }
  };

  const getTrendIcon = (trend: number) => {
    if (trend > 0) return <TrendingUp className="h-3 w-3 text-green-500" />;
    if (trend < 0) return <TrendingDown className="h-3 w-3 text-red-500" />;
    return <Activity className="h-3 w-3 text-gray-500" />;
  };

  const getSatisfactionColor = (score: number) => {
    if (score >= 4.5) return 'text-green-600';
    if (score >= 4.0) return 'text-blue-600';
    if (score >= 3.5) return 'text-yellow-600';
    return 'text-red-600';
  };

  const refreshData = () => {
    setLastUpdated('Just now');
    // Simulate data refresh
    setTimeout(() => {
      setUserEngagement(prev => prev.map(metric => ({
        ...metric,
        value: metric.value + Math.floor((Math.random() - 0.5) * 50),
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

  const overallSatisfaction = userSatisfaction.find(s => s.category === 'overall')?.score || 0;
  const totalSessions = deviceEngagement.reduce((acc, device) => acc + device.sessions, 0);
  const avgSessionDuration = deviceEngagement.reduce((acc, device) => acc + device.avgSessionDuration, 0) / deviceEngagement.length;
  const avgBounceRate = deviceEngagement.reduce((acc, device) => acc + device.bounceRate, 0) / deviceEngagement.length;

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">User Experience Monitoring</h1>
          <p className="text-sm text-muted-foreground">
            Track user engagement, satisfaction, and interaction patterns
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
            <CardTitle className="text-sm font-medium">Overall Satisfaction</CardTitle>
            <Heart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{overallSatisfaction}/5.0</div>
            <p className="text-xs text-muted-foreground">
              Average user satisfaction score
            </p>
            <p className="text-xs text-muted-foreground">
              Based on {userSatisfaction.find(s => s.category === 'overall')?.responses} responses
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Sessions</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalSessions.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Total user sessions today
            </p>
            <p className="text-xs text-muted-foreground flex items-center">
              <TrendingUp className="h-3 w-3 mr-1 text-green-500" />
              +8.5% from yesterday
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Session Duration</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgSessionDuration.toFixed(1)}m</div>
            <p className="text-xs text-muted-foreground">
              Time users spend on site
            </p>
            <p className="text-xs text-muted-foreground">
              Higher engagement indicator
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Bounce Rate</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgBounceRate.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">
              Users leaving after one page
            </p>
            <p className="text-xs text-muted-foreground">
              Lower is better for engagement
            </p>
          </CardContent>
        </Card>
      </div>

      {/* User Engagement Metrics */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">User Engagement Metrics</CardTitle>
          <CardDescription className="text-sm text-muted-foreground">
            Key indicators of how users interact with your application
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {userEngagement.map((metric, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium">{metric.name}</span>
                    {getTrendIcon(metric.trend)}
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`text-sm font-medium ${getStatusColor(metric.status)}`}>
                      {metric.value.toLocaleString()}{metric.unit}
                    </span>
                    {getStatusBadge(metric.status)}
                  </div>
                </div>
                <div className="text-xs text-muted-foreground">
                  {metric.name === 'Active Users' && 'Number of users currently using the application'}
                  {metric.name === 'Session Duration' && 'Average time users spend per session'}
                  {metric.name === 'Page Views per Session' && 'How many pages users visit per session'}
                  {metric.name === 'Bounce Rate' && 'Percentage of users who leave after viewing one page'}
                  {metric.name === 'Return Rate' && 'Percentage of users who return to the application'}
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>0</span>
                    <span>Target: {metric.target.toLocaleString()}{metric.unit}</span>
                    <span>{(metric.target * 1.5).toLocaleString()}{metric.unit}</span>
                  </div>
                  <Progress
                    value={(metric.value / (metric.target * 1.5)) * 100}
                    className="h-2"
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* User Satisfaction */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">User Satisfaction Scores</CardTitle>
          <CardDescription className="text-sm text-muted-foreground">
            Detailed breakdown of user satisfaction across different aspects
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {userSatisfaction.map((satisfaction, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-4">
                  <div>
                    <h3 className="text-sm font-medium">{satisfaction.metric}</h3>
                    <p className="text-xs text-muted-foreground">
                      {satisfaction.responses.toLocaleString()} responses
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground">Score</p>
                    <p className={`text-sm font-medium ${getSatisfactionColor(satisfaction.score)}`}>
                      {satisfaction.score}/5.0
                    </p>
                    <p className="text-xs text-muted-foreground">Out of 5 stars</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground">Trend</p>
                    <p className={`text-sm font-medium ${satisfaction.trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {satisfaction.trend > 0 ? '+' : ''}{satisfaction.trend.toFixed(1)}
                    </p>
                    <p className="text-xs text-muted-foreground">vs last period</p>
                  </div>
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className={`w-3 h-3 rounded-sm ${
                          i < Math.floor(satisfaction.score) 
                            ? 'bg-yellow-400' 
                            : i < satisfaction.score 
                              ? 'bg-yellow-200' 
                              : 'bg-gray-200'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* User Behavior Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">User Behavior Patterns</CardTitle>
            <CardDescription className="text-sm text-muted-foreground">
              Most common user actions and their engagement levels
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {userBehavior.map((behavior, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <MousePointer className="h-4 w-4 text-blue-500" />
                    <div>
                      <p className="text-sm font-medium">{behavior.action}</p>
                      <p className="text-xs text-muted-foreground">
                        {behavior.count.toLocaleString()} actions
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{behavior.avgTime}s</p>
                    <p className="text-xs text-muted-foreground">avg time</p>
                    <p className={`text-xs ${behavior.trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {behavior.trend > 0 ? '+' : ''}{behavior.trend}%
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Device Engagement</CardTitle>
            <CardDescription className="text-sm text-muted-foreground">
              How users engage across different devices and platforms
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {deviceEngagement.map((device, index) => (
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
                    <p className="text-sm font-medium">{device.avgSessionDuration}m</p>
                    <p className="text-xs text-muted-foreground">avg session</p>
                    <p className="text-xs text-muted-foreground">
                      {device.satisfaction}/5.0 satisfaction
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* User Experience Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">User Experience Actions</CardTitle>
          <CardDescription className="text-sm text-muted-foreground">
            Tools and actions to improve user experience and satisfaction
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button variant="outline" className="h-auto p-4 flex flex-col items-start space-y-2 hover:bg-blue-50 hover:border-blue-200 transition-colors">
              <MessageSquare className="h-4 w-4 text-blue-600" />
              <div className="text-left">
                <p className="text-sm font-medium">Feedback Survey</p>
                <p className="text-xs text-muted-foreground">Collect user feedback</p>
                <p className="text-xs text-blue-600 mt-1">Improve satisfaction</p>
              </div>
            </Button>
            
            <Button variant="outline" className="h-auto p-4 flex flex-col items-start space-y-2 hover:bg-green-50 hover:border-green-200 transition-colors">
              <Eye className="h-4 w-4 text-green-600" />
              <div className="text-left">
                <p className="text-sm font-medium">User Journey Map</p>
                <p className="text-xs text-muted-foreground">Analyze user paths</p>
                <p className="text-xs text-green-600 mt-1">Optimize flow</p>
              </div>
            </Button>
            
            <Button variant="outline" className="h-auto p-4 flex flex-col items-start space-y-2 hover:bg-purple-50 hover:border-purple-200 transition-colors">
              <BarChart3 className="h-4 w-4 text-purple-600" />
              <div className="text-left">
                <p className="text-sm font-medium">A/B Testing</p>
                <p className="text-xs text-muted-foreground">Test improvements</p>
                <p className="text-xs text-purple-600 mt-1">Data-driven decisions</p>
              </div>
            </Button>

            <Button variant="outline" className="h-auto p-4 flex flex-col items-start space-y-2 hover:bg-orange-50 hover:border-orange-200 transition-colors">
              <Zap className="h-4 w-4 text-orange-600" />
              <div className="text-left">
                <p className="text-sm font-medium">UX Audit</p>
                <p className="text-xs text-muted-foreground">Comprehensive review</p>
                <p className="text-xs text-orange-600 mt-1">Identify issues</p>
              </div>
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="mt-6 pt-4 border-t">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div>
                  <p className="text-sm font-medium">Satisfaction Score</p>
                  <p className="text-xs text-muted-foreground">Overall user happiness</p>
                </div>
                <Badge className="ml-auto bg-green-100 text-green-800">{overallSatisfaction}/5.0</Badge>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div>
                  <p className="text-sm font-medium">Engagement Rate</p>
                  <p className="text-xs text-muted-foreground">User interaction level</p>
                </div>
                <Badge className="ml-auto bg-blue-100 text-blue-800">High</Badge>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <div>
                  <p className="text-sm font-medium">Retention Rate</p>
                  <p className="text-xs text-muted-foreground">User return frequency</p>
                </div>
                <Badge className="ml-auto bg-purple-100 text-purple-800">68%</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
