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
  BarChart3,
  Activity,
  Users,
  Target,
  Star,
  Settings,
  RefreshCw,
  Minus,
  CheckCircle,
  AlertCircle,
  Info,
  MapPin,
  Building,
  Palette,
  HelpCircle
} from 'lucide-react';

interface FeatureUsage {
  name: string;
  category: string;
  totalUsers: number;
  activeUsers: number;
  usageCount: number;
  avgSessionTime: string;
  adoptionRate: number;
  satisfaction: number;
  trend: number;
  status: 'active' | 'declining' | 'growing' | 'stable';
  icon: React.ComponentType<{ className?: string }>;
  description: string;
}

interface FeatureCategory {
  name: string;
  features: number;
  totalUsage: number;
  avgAdoption: number;
  topFeature: string;
  color: string;
}

interface UserEngagement {
  feature: string;
  users: number;
  sessions: number;
  avgTime: string;
  completionRate: number;
  errorRate: number;
  satisfaction: number;
}

interface FeatureTrend {
  feature: string;
  period: string;
  usage: number;
  change: number;
  trend: 'up' | 'down' | 'stable';
}

interface FeatureInsight {
  type: 'success' | 'warning' | 'info' | 'error';
  title: string;
  description: string;
  action: string;
  impact: string;
}

export default function FeatureUsagePage() {
  const [timeRange, setTimeRange] = useState('30d');
  const [_lastUpdated, setLastUpdated] = useState<string>('Just now');

  const [featureUsage, setFeatureUsage] = useState<FeatureUsage[]>([
    {
      name: 'Property Management',
      category: 'Core Business',
      totalUsers: 8900,
      activeUsers: 6700,
      usageCount: 45600,
      avgSessionTime: '12m 45s',
      adoptionRate: 85.3,
      satisfaction: 4.4,
      trend: 15.5,
      status: 'growing',
      icon: Building,
      description: 'Property listing, management, and maintenance tracking'
    },
    {
      name: 'Visitor Management',
      category: 'Security & Access',
      totalUsers: 5600,
      activeUsers: 4200,
      usageCount: 23400,
      avgSessionTime: '8m 23s',
      adoptionRate: 67.2,
      satisfaction: 4.1,
      trend: 12.7,
      status: 'growing',
      icon: Users,
      description: 'Visitor registration, check-in/out, and access control'
    },
    {
      name: 'Track Patrol',
      category: 'Security & Access',
      totalUsers: 3400,
      activeUsers: 2800,
      usageCount: 18900,
      avgSessionTime: '15m 34s',
      adoptionRate: 78.9,
      satisfaction: 4.6,
      trend: 18.3,
      status: 'growing',
      icon: MapPin,
      description: 'Patrol tracking, route management, and incident reporting'
    },
    {
      name: 'Worker Management',
      category: 'Operations',
      totalUsers: 4500,
      activeUsers: 3800,
      usageCount: 25600,
      avgSessionTime: '10m 12s',
      adoptionRate: 72.5,
      satisfaction: 4.2,
      trend: 8.2,
      status: 'growing',
      icon: Users,
      description: 'Worker scheduling, task assignment, and performance tracking'
    },
    {
      name: 'Studio',
      category: 'Content & Design',
      totalUsers: 3200,
      activeUsers: 2100,
      usageCount: 8900,
      avgSessionTime: '25m 45s',
      adoptionRate: 45.8,
      satisfaction: 4.3,
      trend: 22.7,
      status: 'growing',
      icon: Palette,
      description: 'Content creation, design tools, and asset management'
    },
    {
      name: 'Settings',
      category: 'System',
      totalUsers: 7200,
      activeUsers: 6100,
      usageCount: 18900,
      avgSessionTime: '5m 15s',
      adoptionRate: 90.8,
      satisfaction: 4.0,
      trend: 2.1,
      status: 'stable',
      icon: Settings,
      description: 'System configuration, user preferences, and account management'
    },
    {
      name: 'Help',
      category: 'Support',
      totalUsers: 4200,
      activeUsers: 3100,
      usageCount: 12500,
      avgSessionTime: '7m 30s',
      adoptionRate: 58.2,
      satisfaction: 4.5,
      trend: 5.1,
      status: 'stable',
      icon: HelpCircle,
      description: 'Help documentation, tutorials, and support resources'
    }
  ]);

  const [featureCategories, _setFeatureCategories] = useState<FeatureCategory[]>([
    { name: 'Core Business', features: 1, totalUsage: 45600, avgAdoption: 85.3, topFeature: 'Property Management', color: 'bg-blue-500' },
    { name: 'Security & Access', features: 2, totalUsage: 42300, avgAdoption: 73.1, topFeature: 'Track Patrol', color: 'bg-green-500' },
    { name: 'Operations', features: 1, totalUsage: 25600, avgAdoption: 72.5, topFeature: 'Worker Management', color: 'bg-purple-500' },
    { name: 'Content & Design', features: 1, totalUsage: 8900, avgAdoption: 45.8, topFeature: 'Studio', color: 'bg-orange-500' },
    { name: 'System', features: 2, totalUsage: 31400, avgAdoption: 74.5, topFeature: 'Settings', color: 'bg-red-500' }
  ]);

  const [userEngagement, _setUserEngagement] = useState<UserEngagement[]>([
    { feature: 'Property Management', users: 6700, sessions: 45600, avgTime: '12m 45s', completionRate: 92.2, errorRate: 1.8, satisfaction: 4.4 },
    { feature: 'Track Patrol', users: 2800, sessions: 18900, avgTime: '15m 34s', completionRate: 88.5, errorRate: 2.2, satisfaction: 4.6 },
    { feature: 'Worker Management', users: 3800, sessions: 25600, avgTime: '10m 12s', completionRate: 85.1, errorRate: 3.1, satisfaction: 4.2 },
    { feature: 'Studio', users: 2100, sessions: 8900, avgTime: '25m 45s', completionRate: 78.3, errorRate: 4.2, satisfaction: 4.3 }
  ]);

  const [_featureTrends, _setFeatureTrends] = useState<FeatureTrend[]>([
    { feature: 'Property Management', period: 'This Week', usage: 8900, change: 15.5, trend: 'up' },
    { feature: 'Visitor Management', period: 'This Week', usage: 5600, change: 12.7, trend: 'up' },
    { feature: 'Track Patrol', period: 'This Week', usage: 3400, change: 18.3, trend: 'up' },
    { feature: 'Worker Management', period: 'This Week', usage: 4500, change: 8.2, trend: 'up' },
    { feature: 'Studio', period: 'This Week', usage: 3200, change: 22.7, trend: 'up' },
    { feature: 'Settings', period: 'This Week', usage: 7200, change: 2.1, trend: 'up' },
    { feature: 'Help', period: 'This Week', usage: 4200, change: 5.1, trend: 'up' }
  ]);

  const [featureInsights, _setFeatureInsights] = useState<FeatureInsight[]>([
    {
      type: 'success',
      title: 'Studio Feature Growing Rapidly',
      description: 'Studio usage increased by 22.7% this week - highest growth rate',
      action: 'Consider expanding Studio capabilities',
      impact: 'High user engagement'
    },
    {
      type: 'success',
      title: 'Track Patrol Highly Satisfied',
      description: 'Track Patrol has the highest satisfaction score (4.6/5) among features',
      action: 'Use as best practice for other features',
      impact: 'User satisfaction'
    },
    {
      type: 'info',
      title: 'Property Management Most Used',
      description: 'Property Management is the most frequently used feature with 85.3% adoption',
      action: 'Optimize performance for high usage',
      impact: 'Core business feature'
    }
  ]);

  const _getStatusColor = (status: string) => {
    switch (status) {
      case 'growing':
        return 'text-green-600';
      case 'declining':
        return 'text-red-600';
      case 'stable':
        return 'text-blue-600';
      default:
        return 'text-gray-600';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'growing':
        return <Badge className="bg-green-100 text-green-800">Growing</Badge>;
      case 'declining':
        return <Badge className="bg-red-100 text-red-800">Declining</Badge>;
      case 'stable':
        return <Badge className="bg-blue-100 text-blue-800">Stable</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800">Unknown</Badge>;
    }
  };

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

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'warning':
        return <AlertCircle className="h-4 w-4 text-yellow-500" />;
      case 'error':
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      default:
        return <Info className="h-4 w-4 text-blue-500" />;
    }
  };

  const refreshData = () => {
    setLastUpdated('Just now');
    // Simulate data refresh
    setTimeout(() => {
      setFeatureUsage(prev => prev.map(feature => ({
        ...feature,
        usageCount: feature.usageCount + Math.floor((Math.random() - 0.5) * 1000),
        trend: feature.trend + (Math.random() - 0.5) * 5
      })));
    }, 1000);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdated('Just now');
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  const totalFeatures = featureUsage.length;
  const totalUsage = featureUsage.reduce((acc, feature) => acc + feature.usageCount, 0);
  const avgAdoption = featureUsage.reduce((acc, feature) => acc + feature.adoptionRate, 0) / totalFeatures;
  const growingFeatures = featureUsage.filter(f => f.status === 'growing').length;

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">Feature Usage Analytics</h1>
          <p className="text-sm text-muted-foreground">
            Monitor feature adoption, user engagement, and usage patterns across the platform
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
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Features</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalFeatures}</div>
            <p className="text-xs text-muted-foreground">
              Active features being tracked
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Usage</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalUsage.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Feature interactions this period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Adoption</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgAdoption.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">
              Average feature adoption rate
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Growing Features</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{growingFeatures}</div>
            <p className="text-xs text-muted-foreground">
              Features with positive trends
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Feature Usage List */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Feature Usage Overview</CardTitle>
          <CardDescription className="text-sm text-muted-foreground">
            Detailed breakdown of feature usage, adoption rates, and user satisfaction
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {featureUsage.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                        <IconComponent className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <h3 className="text-sm font-medium">{feature.name}</h3>
                          {getStatusBadge(feature.status)}
                        </div>
                        <p className="text-xs text-muted-foreground">{feature.description}</p>
                        <p className="text-xs text-muted-foreground">Category: {feature.category}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-2">
                        {getTrendIcon(feature.trend > 0 ? 'up' : 'down')}
                        <span className={`text-sm font-medium ${feature.trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {feature.trend > 0 ? '+' : ''}{feature.trend.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                    <div>
                      <p className="text-muted-foreground">Total Users</p>
                      <p className="font-medium">{feature.totalUsers.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Usage Count</p>
                      <p className="font-medium">{feature.usageCount.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Adoption Rate</p>
                      <p className="font-medium">{feature.adoptionRate}%</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Satisfaction</p>
                      <div className="flex items-center space-x-1">
                        <span className="font-medium">{feature.satisfaction}</span>
                        <div className="flex">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`h-3 w-3 ${
                                star <= feature.satisfaction ? 'text-yellow-400 fill-current' : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>0%</span>
                      <span>{feature.adoptionRate}% adoption rate</span>
                      <span>100%</span>
                    </div>
                    <Progress value={feature.adoptionRate} className="h-2" />
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Feature Categories & User Engagement */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Feature Categories</CardTitle>
            <CardDescription className="text-sm text-muted-foreground">
              Usage breakdown by feature category
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {featureCategories.map((category, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${category.color}`}></div>
                      <div>
                        <p className="text-sm font-medium">{category.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {category.features} features • {category.totalUsage.toLocaleString()} total usage
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{category.avgAdoption}%</p>
                      <p className="text-xs text-muted-foreground">avg adoption</p>
                    </div>
                  </div>
                  <Progress value={category.avgAdoption} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">User Engagement</CardTitle>
            <CardDescription className="text-sm text-muted-foreground">
              Detailed engagement metrics for top features
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {userEngagement.map((engagement, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{engagement.feature}</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium">{engagement.completionRate}%</span>
                      <span className="text-xs text-muted-foreground">completion</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-xs">
                    <div>
                      <p className="text-muted-foreground">Users</p>
                      <p className="font-medium">{engagement.users.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Avg Time</p>
                      <p className="font-medium">{engagement.avgTime}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Satisfaction</p>
                      <p className="font-medium">{engagement.satisfaction}/5</p>
                    </div>
                  </div>
                  <Progress value={engagement.completionRate} className="h-1" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Feature Insights */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Feature Insights</CardTitle>
          <CardDescription className="text-sm text-muted-foreground">
            Key insights and recommendations based on usage patterns
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {featureInsights.map((insight, index) => (
              <div key={index} className="flex items-start space-x-3 p-4 border rounded-lg">
                {getInsightIcon(insight.type)}
                <div className="flex-1">
                  <h4 className="text-sm font-medium">{insight.title}</h4>
                  <p className="text-xs text-muted-foreground mt-1">{insight.description}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-blue-600 font-medium">{insight.action}</span>
                    <Badge className="text-xs">
                      {insight.impact}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Feature Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Feature Management</CardTitle>
          <CardDescription className="text-sm text-muted-foreground">
            Tools and actions for managing and optimizing feature usage
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button variant="outline" className="h-auto p-4 flex flex-col items-start space-y-2 hover:bg-blue-50 hover:border-blue-200 transition-colors">
              <BarChart3 className="h-4 w-4 text-blue-600" />
              <div className="text-left">
                <p className="text-sm font-medium">Usage Reports</p>
                <p className="text-xs text-muted-foreground">Generate detailed reports</p>
                <p className="text-xs text-blue-600 mt-1">Export analytics</p>
              </div>
            </Button>

            <Button variant="outline" className="h-auto p-4 flex flex-col items-start space-y-2 hover:bg-green-50 hover:border-green-200 transition-colors">
              <Target className="h-4 w-4 text-green-600" />
              <div className="text-left">
                <p className="text-sm font-medium">Feature A/B Testing</p>
                <p className="text-xs text-muted-foreground">Test feature variations</p>
                <p className="text-xs text-green-600 mt-1">Optimize adoption</p>
              </div>
            </Button>

            <Button variant="outline" className="h-auto p-4 flex flex-col items-start space-y-2 hover:bg-purple-50 hover:border-purple-200 transition-colors">
              <Users className="h-4 w-4 text-purple-600" />
              <div className="text-left">
                <p className="text-sm font-medium">User Feedback</p>
                <p className="text-xs text-muted-foreground">Collect user insights</p>
                <p className="text-xs text-purple-600 mt-1">Improve features</p>
              </div>
            </Button>

            <Button variant="outline" className="h-auto p-4 flex flex-col items-start space-y-2 hover:bg-orange-50 hover:border-orange-200 transition-colors">
              <Settings className="h-4 w-4 text-orange-600" />
              <div className="text-left">
                <p className="text-sm font-medium">Feature Settings</p>
                <p className="text-xs text-muted-foreground">Configure tracking</p>
                <p className="text-xs text-orange-600 mt-1">Manage preferences</p>
              </div>
            </Button>
          </div>

                     {/* Quick Stats */}
           <div className="mt-6 pt-4 border-t">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
               <div className="flex items-center space-x-3">
                 <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                 <div>
                   <p className="text-sm font-medium">Most Used Feature</p>
                   <p className="text-xs text-muted-foreground">Highest usage count</p>
                 </div>
                 <Badge className="ml-auto bg-green-100 text-green-800">Property Management</Badge>
               </div>

               <div className="flex items-center space-x-3">
                 <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                 <div>
                   <p className="text-sm font-medium">Highest Satisfaction</p>
                   <p className="text-xs text-muted-foreground">Best user ratings</p>
                 </div>
                 <Badge className="ml-auto bg-blue-100 text-blue-800">Track Patrol</Badge>
               </div>

               <div className="flex items-center space-x-3">
                 <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                 <div>
                   <p className="text-sm font-medium">Fastest Growing</p>
                   <p className="text-xs text-muted-foreground">Highest growth rate</p>
                 </div>
                 <Badge className="ml-auto bg-purple-100 text-purple-800">Studio</Badge>
               </div>
             </div>
           </div>
        </CardContent>
      </Card>
    </div>
  );
}
