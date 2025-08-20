import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Activity, Database, Zap, Clock, AlertTriangle, CheckCircle, RefreshCw, TrendingUp, TrendingDown, BarChart3, Trash2 } from 'lucide-react';
import { SubscriptionOptimizer } from '@/utils/subscription/performanceUtils';

interface PerformanceMonitorProps {
  optimizer: SubscriptionOptimizer;
  refreshInterval?: number; // in milliseconds
}

interface PerformanceStats {
  cache: {
    size: number;
    keys: string[];
    memoryUsage: number;
  };
  batchQueue: number;
  metrics: {
    averageDuration: number;
    successRate: number;
    slowestOperations: Array<{
      operation: string;
      avgDuration: number;
    }>;
  };
}

export function PerformanceMonitor({ 
  optimizer, refreshInterval = 5000 
}: PerformanceMonitorProps) {
  const [stats, setStats] = useState<PerformanceStats | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date());
  const [autoRefresh, setAutoRefresh] = useState(true);

  const loadStats = useCallback(async () => {
    try {
      setIsLoading(true);
      const performanceStats = optimizer.getPerformanceStats();
      setStats(performanceStats as PerformanceStats);
      setLastRefresh(new Date());
    } catch (error) {
      console.error('Failed to load performance stats:', error);
    } finally {
      setIsLoading(false);
    }
  }, [optimizer]);

  useEffect(() => {
    loadStats();

    if (autoRefresh) {
      const interval = setInterval(loadStats, refreshInterval);
      return () => clearInterval(interval);
    }
  }, [autoRefresh, loadStats, refreshInterval]);

  const handleClearCache = () => {
    optimizer.clearAll();
    loadStats();
  };

  const getPerformanceColor = (value: number, threshold: number): string => {
    if (value >= threshold * 0.8) return 'text-green-600';
    if (value >= threshold * 0.6) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getSuccessRateColor = (rate: number): string => {
    if (rate >= 0.95) return 'text-green-600';
    if (rate >= 0.85) return 'text-yellow-600';
    return 'text-red-600';
  };

  const formatDuration = (ms: number): string => {
    if (ms < 1000) return `${ms.toFixed(0)}ms`;
    return `${(ms / 1000).toFixed(2)}s`;
  };

  const formatMemoryUsage = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  if (!stats) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        <span className="ml-2">Loading performance data...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center">
            <Activity className="h-6 w-6 mr-2" />
            Performance Monitor
          </h2>
          <p className="text-muted-foreground">
            Real-time subscription system performance metrics
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={loadStats}
            disabled={isLoading}
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button
            variant={autoRefresh ? 'default' : 'outline'}
            size="sm"
            onClick={() => setAutoRefresh(!autoRefresh)}
          >
            <Clock className="h-4 w-4 mr-2" />
            Auto Refresh
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleClearCache}
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Clear Cache
          </Button>
        </div>
      </div>

      {/* Last Updated */}
      <div className="text-sm text-muted-foreground">
        Last updated: {lastRefresh.toLocaleTimeString()}
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cache Size</CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {stats.cache.size}
            </div>
            <div className="text-xs text-muted-foreground">
              {formatMemoryUsage(stats.cache.memoryUsage)} used
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Batch Queue</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {stats.batchQueue}
            </div>
            <div className="text-xs text-muted-foreground">
              Pending operations
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Duration</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${getPerformanceColor(stats.metrics.averageDuration, 1000)}`}>
              {formatDuration(stats.metrics.averageDuration)}
            </div>
            <div className="text-xs text-muted-foreground">
              Per operation
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${getSuccessRateColor(stats.metrics.successRate)}`}>
              {(stats.metrics.successRate * 100).toFixed(1)}%
            </div>
            <div className="text-xs text-muted-foreground">
              Operations successful
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Cache Details */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Database className="h-5 w-5 mr-2" />
            Cache Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Memory Usage</span>
              <span className="text-sm">{formatMemoryUsage(stats.cache.memoryUsage)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Cached Keys</span>
              <span className="text-sm">{stats.cache.keys.length}</span>
            </div>
            <div className="space-y-2">
              <span className="text-sm font-medium">Recent Keys:</span>
              <div className="flex flex-wrap gap-1">
                {stats.cache.keys.slice(0, 10).map((key, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {key.length > 20 ? `${key.substring(0, 20)}...` : key}
                  </Badge>
                ))}
                {stats.cache.keys.length > 10 && (
                  <Badge variant="outline" className="text-xs">
                    +{stats.cache.keys.length - 10} more
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Performance Metrics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Zap className="h-5 w-5 mr-2" />
            Performance Metrics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Average Duration</span>
                <span className={`text-sm font-medium ${getPerformanceColor(stats.metrics.averageDuration, 1000)}`}>
                  {formatDuration(stats.metrics.averageDuration)}
                </span>
              </div>
              <Progress 
                value={Math.min((stats.metrics.averageDuration / 1000) * 100, 100)} 
                className="h-2" 
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Success Rate</span>
                <span className={`text-sm font-medium ${getSuccessRateColor(stats.metrics.successRate)}`}>
                  {(stats.metrics.successRate * 100).toFixed(1)}%
                </span>
              </div>
              <Progress 
                value={stats.metrics.successRate * 100} 
                className="h-2" 
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Slowest Operations */}
      {stats.metrics.slowestOperations.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingDown className="h-5 w-5 mr-2" />
              Slowest Operations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {stats.metrics.slowestOperations.slice(0, 5).map((operation, index) => (
                <div key={index} className="flex items-center justify-between p-2 border rounded">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium">{operation.operation}</span>
                    {index === 0 && <Badge variant="destructive" className="text-xs">Slowest</Badge>}
                  </div>
                  <span className={`text-sm font-medium ${getPerformanceColor(operation.avgDuration, 1000)}`}>
                    {formatDuration(operation.avgDuration)}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* System Health */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Activity className="h-5 w-5 mr-2" />
            System Health
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Cache Health</span>
              <div className="flex items-center space-x-2">
                {stats.cache.size > 0 ? (
                  <>
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-green-600">Healthy</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm text-yellow-600">Empty</span>
                  </>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Batch Processing</span>
              <div className="flex items-center space-x-2">
                {stats.batchQueue === 0 ? (
                  <>
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-green-600">Idle</span>
                  </>
                ) : (
                  <>
                    <Activity className="h-4 w-4 text-blue-500 animate-pulse" />
                    <span className="text-sm text-blue-600">{stats.batchQueue} pending</span>
                  </>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Performance</span>
              <div className="flex items-center space-x-2">
                {stats.metrics.averageDuration < 500 ? (
                  <>
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-green-600">Excellent</span>
                  </>
                ) : stats.metrics.averageDuration < 1000 ? (
                  <>
                    <AlertTriangle className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm text-yellow-600">Good</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="h-4 w-4 text-red-500" />
                    <span className="text-sm text-red-600">Slow</span>
                  </>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Reliability</span>
              <div className="flex items-center space-x-2">
                {stats.metrics.successRate >= 0.95 ? (
                  <>
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-green-600">Excellent</span>
                  </>
                ) : stats.metrics.successRate >= 0.85 ? (
                  <>
                    <AlertTriangle className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm text-yellow-600">Good</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="h-4 w-4 text-red-500" />
                    <span className="text-sm text-red-600">Poor</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Performance Trends */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <TrendingUp className="h-5 w-5 mr-2" />
            Performance Trends
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {stats.cache.size}
                </div>
                <div className="text-xs text-muted-foreground">Cached Items</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {formatDuration(stats.metrics.averageDuration)}
                </div>
                <div className="text-xs text-muted-foreground">Avg Response</div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">
                {(stats.metrics.successRate * 100).toFixed(1)}%
              </div>
              <div className="text-sm text-muted-foreground">Success Rate</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
} 