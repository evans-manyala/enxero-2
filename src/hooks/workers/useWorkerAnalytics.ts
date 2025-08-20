import { useState, useCallback, useMemo } from 'react';
import { Worker } from '@/types/business';
import { useWorkerStore } from '@/hooks/stores/useWorkerStore';
import { calculateWorkerPerformance } from '@/utils/business/workerUtils';

interface AnalyticsFilters {
  dateRange: { start: Date; end: Date };
  workerTypes: string[];
  locations: string[];
  statuses: string[];
}

interface PerformanceMetrics {
  totalWorkers: number;
  activeWorkers: number;
  averageAttendanceRate: number;
  averageCompletionRate: number;
  averagePerformanceScore: number;
  topPerformers: Worker[];
  underPerformers: Worker[];
  expiringDocuments: Worker[];
}

interface AttendanceData {
  date: string;
  present: number;
  absent: number;
  late: number;
  total: number;
}

interface ComplianceData {
  expiringLicenses: Worker[];
  expiringPoliceClearances: Worker[];
  missingDocuments: Worker[];
  complianceRate: number;
}

export const useWorkerAnalytics = () => {
  const {
    workers,
    schedules,
    workerStats,
  } = useWorkerStore();

  const [filters, setFilters] = useState<AnalyticsFilters>({
    dateRange: {
      start: new Date(new Date().getFullYear(), 0, 1), // Start of year
      end: new Date(),
    },
    workerTypes: [],
    locations: [],
    statuses: [],
  });

  const [isGeneratingReport, setIsGeneratingReport] = useState(false);

  // Calculate performance metrics
  const performanceMetrics = useMemo((): PerformanceMetrics => {
    const activeWorkers = workers.filter(w => w.status === 'active');
    const workerPerformances = activeWorkers.map(worker => 
      calculateWorkerPerformance(worker, schedules)
    );

    const totalWorkers = workers.length;
    const activeWorkersCount = activeWorkers.length;
    
    const averageAttendanceRate = workerPerformances.length > 0 
      ? workerPerformances.reduce((sum, perf) => sum + perf.attendanceRate, 0) / workerPerformances.length 
      : 0;
    
    const averageCompletionRate = workerPerformances.length > 0 
      ? workerPerformances.reduce((sum, perf) => sum + perf.completionRate, 0) / workerPerformances.length 
      : 0;
    
    const averagePerformanceScore = workerPerformances.length > 0 
      ? workerPerformances.reduce((sum, perf) => sum + perf.performanceScore, 0) / workerPerformances.length 
      : 0;

    // Top performers (top 10%)
    const sortedByPerformance = [...activeWorkers].sort((a, b) => {
      const aPerf = calculateWorkerPerformance(a, schedules);
      const bPerf = calculateWorkerPerformance(b, schedules);
      return bPerf.performanceScore - aPerf.performanceScore;
    });
    const topPerformers = sortedByPerformance.slice(0, Math.ceil(activeWorkers.length * 0.1));

    // Under performers (bottom 10%)
    const underPerformers = sortedByPerformance.slice(-Math.ceil(activeWorkers.length * 0.1));

    // Workers with expiring documents
    const now = new Date();
    const expiringDocuments = workers.filter(worker => {
      const licenseExpiring = worker.licenseExpiry && 
        (worker.licenseExpiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24) <= 30;
      const policeClearanceExpiring = worker.policeClearanceExpiry && 
        (worker.policeClearanceExpiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24) <= 30;
      return licenseExpiring || policeClearanceExpiring;
    });

    return {
      totalWorkers,
      activeWorkers: activeWorkersCount,
      averageAttendanceRate,
      averageCompletionRate,
      averagePerformanceScore,
      topPerformers,
      underPerformers,
      expiringDocuments,
    };
  }, [workers, schedules]);

  // Calculate attendance data
  const attendanceData = useMemo((): AttendanceData[] => {
    const attendanceMap = new Map<string, { present: number; absent: number; late: number; total: number }>();
    
    schedules.forEach(schedule => {
      const dateKey = schedule.date.toISOString().split('T')[0];
      const current = attendanceMap.get(dateKey) || { present: 0, absent: 0, late: 0, total: 0 };
      
      switch (schedule.status) {
        case 'completed':
          current.present++;
          break;
        case 'absent':
          current.absent++;
          break;
        case 'late':
          current.late++;
          break;
      }
      current.total++;
      
      attendanceMap.set(dateKey, current);
    });

    return Array.from(attendanceMap.entries())
      .map(([date, data]) => ({
        date,
        ...data,
      }))
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .slice(-30); // Last 30 days
  }, [schedules]);

  // Calculate compliance data
  const complianceData = useMemo((): ComplianceData => {
    const now = new Date();
    const expiringLicenses = workers.filter(worker => 
      worker.licenseExpiry && 
      (worker.licenseExpiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24) <= 30
    );
    
    const expiringPoliceClearances = workers.filter(worker => 
      worker.policeClearanceExpiry && 
      (worker.policeClearanceExpiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24) <= 30
    );
    
    const missingDocuments = workers.filter(worker => 
      !worker.licenseExpiry || !worker.policeClearanceExpiry
    );
    
    const totalWorkers = workers.length;
    const compliantWorkers = workers.filter(worker => 
      worker.licenseExpiry && 
      worker.policeClearanceExpiry && 
      worker.licenseExpiry > now && 
      worker.policeClearanceExpiry > now
    ).length;
    
    const complianceRate = totalWorkers > 0 ? (compliantWorkers / totalWorkers) * 100 : 0;

    return {
      expiringLicenses,
      expiringPoliceClearances,
      missingDocuments,
      complianceRate,
    };
  }, [workers]);

  // Generate analytics report
  const generateReport = useCallback(async (reportType: 'performance' | 'attendance' | 'compliance' | 'comprehensive') => {
    setIsGeneratingReport(true);
    
    try {
      // Simulate report generation delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const report = {
        type: reportType,
        generatedAt: new Date(),
        filters,
        data: reportType === 'performance' ? performanceMetrics :
              reportType === 'attendance' ? attendanceData :
              reportType === 'compliance' ? complianceData :
              {
                performance: performanceMetrics,
                attendance: attendanceData,
                compliance: complianceData,
              },
      };
      
      setIsGeneratingReport(false);
      return report;
    } catch (error) {
      setIsGeneratingReport(false);
      throw error;
    }
  }, [filters, performanceMetrics, attendanceData, complianceData]);

  // Export analytics data
  const exportAnalytics = useCallback(async (format: 'csv' | 'json' | 'excel', reportType: string) => {
    const report = await generateReport(reportType as 'performance' | 'attendance' | 'compliance' | 'comprehensive');
    
    if (format === 'json') {
      return JSON.stringify(report, null, 2);
    }
    
    if (format === 'csv') {
      // Convert report to CSV format
      const csvData = convertToCSV(report);
      return csvData;
    }
    
    // For Excel format, you would typically use a library like xlsx
    return report;
  }, [generateReport]);

  // Helper function to convert data to CSV
  const convertToCSV = (_data: unknown): string => {
    // Implementation for CSV conversion
    return '';
  };

  // Update filters
  const updateFilters = useCallback((newFilters: Partial<AnalyticsFilters>) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  }, []);

  // Get filtered workers
  const filteredWorkers = useMemo(() => {
    let filtered = workers;
    
    if (filters.workerTypes.length > 0) {
      filtered = filtered.filter(w => filters.workerTypes.includes(w.workerType));
    }
    
    if (filters.locations.length > 0) {
      filtered = filtered.filter(w => filters.locations.includes(w.location));
    }
    
    if (filters.statuses.length > 0) {
      filtered = filtered.filter(w => filters.statuses.includes(w.status));
    }
    
    return filtered;
  }, [workers, filters]);

  // Get analytics summary
  const analyticsSummary = useMemo(() => {
    return {
      totalWorkers: workers.length,
      activeWorkers: workers.filter(w => w.status === 'active').length,
      averageAttendance: performanceMetrics.averageAttendanceRate,
      complianceRate: complianceData.complianceRate,
      alerts: {
        expiringDocuments: performanceMetrics.expiringDocuments.length,
        underPerformers: performanceMetrics.underPerformers.length,
        missingDocuments: complianceData.missingDocuments.length,
      },
    };
  }, [workers, performanceMetrics, complianceData]);

  return {
    // State
    filters,
    isGeneratingReport,
    
    // Data
    performanceMetrics,
    attendanceData,
    complianceData,
    analyticsSummary,
    filteredWorkers,
    
    // Actions
    updateFilters,
    generateReport,
    exportAnalytics,
    
    // Stats from store
    workerStats,
  };
}; 