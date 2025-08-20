// VMS Analytics Hook
// Handles VMS analytics and reporting operations

import { useCallback, useMemo } from 'react';
import { useVisitorStore } from '@/hooks/stores/unifiedStoreHook';
import { Visitor, Pass } from '@/types/business/visitor';
import { calculateVisitorStats } from '@/utils/vms/visitorUtils';
import { calculatePassStats } from '@/utils/vms/passUtils';

export interface VMSAnalytics {
  visitors: {
    total: number;
    checkedIn: number;
    checkedOut: number;
    expected: number;
    blacklisted: number;
  };
  passes: {
    total: number;
    active: number;
    expired: number;
    revoked: number;
    expiringSoon: number;
  };
  trends: {
    dailyVisitors: number[];
    weeklyVisitors: number[];
    monthlyVisitors: number[];
  };
  topVisitors: Array<{
    id: string;
    name: string;
    visitCount: number;
    lastVisit: Date;
  }>;
}

export interface UseVMSAnalyticsReturn {
  analytics: VMSAnalytics;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  generateAnalytics: (dateRange?: { start: Date; end: Date }) => void;
  exportReport: (format: 'pdf' | 'csv' | 'excel') => void;
  getTrends: (period: 'daily' | 'weekly' | 'monthly') => number[];
  getTopVisitors: (limit?: number) => Array<{
    id: string;
    name: string;
    visitCount: number;
    lastVisit: Date;
  }>;
}

export function useVMSAnalytics(): UseVMSAnalyticsReturn {
  const { state } = useVisitorStore();
  
  const visitors = useMemo(() => {
    return (state as Record<string, unknown>).visitors as Visitor[] || [];
  }, [state]);
  
  const passes = useMemo(() => {
    return (state as Record<string, unknown>).passes as Pass[] || [];
  }, [state]);
  
  const isLoading = useMemo(() => {
    return (state as Record<string, unknown>).isLoading as boolean || false;
  }, [state]);
  
  const error = useMemo(() => {
    return (state as Record<string, unknown>).error as string | null || null;
  }, [state]);

  const analytics = useMemo(() => {
    const visitorStats = calculateVisitorStats(visitors);
    const passStats = calculatePassStats(passes);

    // Mock trends data
    const trends = {
      dailyVisitors: [10, 15, 12, 18, 20, 16, 14],
      weeklyVisitors: [85, 92, 78, 95, 88, 91, 87],
      monthlyVisitors: [320, 345, 310, 365, 340, 355, 330],
    };

    // Mock top visitors data
    const topVisitors = visitors
      .slice(0, 5)
      .map((visitor: Visitor) => ({
        id: visitor.id,
        name: visitor.fullName,
        visitCount: Math.floor(Math.random() * 10) + 1,
        lastVisit: new Date(),
      }));

    return {
      visitors: {
        total: visitorStats.totalVisitors,
        checkedIn: visitorStats.checkedIn,
        checkedOut: visitorStats.checkedOut,
        expected: visitorStats.expected,
        blacklisted: visitorStats.blacklisted,
      },
      passes: {
        total: passStats.totalPasses,
        active: passStats.activePasses,
        expired: passStats.expiredPasses,
        revoked: passStats.revokedPasses,
        expiringSoon: passStats.expiringSoon,
      },
      trends,
      topVisitors,
    };
  }, [visitors, passes]);

  const generateAnalytics = useCallback((dateRange?: { start: Date; end: Date }) => {
    // TODO: Implement analytics generation
    console.log('Generate analytics:', dateRange);
  }, []);

  const exportReport = useCallback((format: 'pdf' | 'csv' | 'excel') => {
    // TODO: Implement report export
    console.log('Export report:', format);
  }, []);

  const getTrends = useCallback((period: 'daily' | 'weekly' | 'monthly') => {
    switch (period) {
      case 'daily':
        return analytics.trends.dailyVisitors;
      case 'weekly':
        return analytics.trends.weeklyVisitors;
      case 'monthly':
        return analytics.trends.monthlyVisitors;
      default:
        return [];
    }
  }, [analytics.trends]);

  const getTopVisitors = useCallback((limit = 5) => {
    return analytics.topVisitors.slice(0, limit);
  }, [analytics.topVisitors]);

  return {
    analytics,
    isLoading,
    error,
    generateAnalytics,
    exportReport,
    getTrends,
    getTopVisitors,
  };
}
