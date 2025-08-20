import { Visitor } from '@/types/business';
import { VisitorStats } from '@/types/business/visitor';

/**
 * Visitor utility functions for VMS operations
 * All functions are pure and stateless for better testing and performance
 */

export interface VisitorFilters {
  search?: string;
  status?: 'checked-in' | 'checked-out' | 'expected';
  visitorType?: string;
  isBlacklisted?: boolean;
  dateRange?: {
    start: Date;
    end: Date;
  };
}

export interface VisitorAnalytics {
  totalVisitors: number;
  checkedIn: number;
  checkedOut: number;
  expected: number;
  averageVisitDuration: number;
  popularVisitorTypes: Array<{ type: string; count: number }>;
  dailyVisitors: Array<{ date: string; count: number }>;
}

/**
 * Filter visitors based on multiple criteria
 */
export const filterVisitors = (
  visitors: Visitor[],
  filters: VisitorFilters
): Visitor[] => {
  return visitors.filter(visitor => {
    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      const matchesSearch = 
        visitor.fullName.toLowerCase().includes(searchLower) ||
        visitor.phone.toLowerCase().includes(searchLower) ||
        visitor.host.toLowerCase().includes(searchLower) ||
        visitor.houseNumber.toLowerCase().includes(searchLower);
      
      if (!matchesSearch) return false;
    }

    // Status filter
    if (filters.status && visitor.status !== filters.status) {
      return false;
    }

    // Visitor type filter
    if (filters.visitorType && visitor.visitorType !== filters.visitorType) {
      return false;
    }

    // Blacklist filter
    if (filters.isBlacklisted !== undefined && visitor.isBlacklisted !== filters.isBlacklisted) {
      return false;
    }

    // Date range filter
    if (filters.dateRange) {
      const visitDate = new Date(visitor.checkInTime);
      if (visitDate < filters.dateRange.start || visitDate > filters.dateRange.end) {
        return false;
      }
    }

    return true;
  });
};

/**
 * Calculate visitor statistics
 */
export const calculateVisitorStats = (visitors: Visitor[]): VisitorStats => {
  const totalVisitors = visitors.length;
  const checkedIn = visitors.filter(v => v.status === 'checked-in').length;
  const checkedOut = visitors.filter(v => v.status === 'checked-out').length;
  const expected = visitors.filter(v => v.status === 'expected').length;
  const blacklisted = visitors.filter(v => v.isBlacklisted).length;

  return {
    totalVisitors,
    checkedIn,
    checkedOut,
    expected,
    blacklisted,
  };
};

/**
 * Calculate detailed visitor analytics
 */
export const calculateVisitorAnalytics = (visitors: Visitor[]): VisitorAnalytics => {
  const stats = calculateVisitorStats(visitors);
  
  // Calculate average visit duration
  const completedVisits = visitors.filter(v => 
    v.status === 'checked-out' && v.checkInTime && v.checkOutTime
  );
  
  const totalDuration = completedVisits.reduce((sum, visitor) => {
    const duration = new Date(visitor.checkOutTime!).getTime() - 
                    new Date(visitor.checkInTime).getTime();
    return sum + duration;
  }, 0);
  
  const averageVisitDuration = completedVisits.length > 0 
    ? totalDuration / completedVisits.length 
    : 0;

  // Calculate popular visitor types
  const typeCounts = visitors.reduce((acc, visitor) => {
    acc[visitor.visitorType] = (acc[visitor.visitorType] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const popularVisitorTypes = Object.entries(typeCounts)
    .map(([type, count]) => ({ type, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  // Calculate daily visitors (last 30 days)
  const dailyVisitors = Array.from({ length: 30 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    
    const count = visitors.filter(visitor => {
      const visitDate = new Date(visitor.checkInTime).toISOString().split('T')[0];
      return visitDate === dateStr;
    }).length;

    return { date: dateStr, count };
  }).reverse();

  return {
    totalVisitors: stats.totalVisitors,
    checkedIn: stats.checkedIn,
    checkedOut: stats.checkedOut,
    expected: stats.expected,
    averageVisitDuration,
    popularVisitorTypes,
    dailyVisitors,
  };
};

/**
 * Validate visitor data before submission
 */
export const validateVisitorData = (visitor: Partial<Visitor>): {
  isValid: boolean;
  errors: string[];
} => {
  const errors: string[] = [];

  if (!visitor.fullName?.trim()) {
    errors.push('Full name is required');
  }

  if (!visitor.phone?.trim()) {
    errors.push('Phone number is required');
  } else if (!/^[\+]?[1-9][\d]{0,15}$/.test(visitor.phone.replace(/\s/g, ''))) {
    errors.push('Invalid phone number format');
  }

  if (!visitor.idNumber?.trim()) {
    errors.push('ID number is required');
  }

  if (!visitor.houseNumber?.trim()) {
    errors.push('House number is required');
  }

  if (!visitor.host?.trim()) {
    errors.push('Host name is required');
  }

  if (visitor.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(visitor.email)) {
    errors.push('Invalid email format');
  }

  if (visitor.numberOfVisitors && visitor.numberOfVisitors < 1) {
    errors.push('Number of visitors must be at least 1');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

/**
 * Generate visitor ID with proper formatting
 */
export const generateVisitorId = (): string => {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 8);
  return `VIS-${timestamp}-${random}`.toUpperCase();
};

/**
 * Check if visitor is currently checked in
 */
export const isVisitorCheckedIn = (visitor: Visitor): boolean => {
  return visitor.status === 'checked-in' && 
         visitor.checkInTime && 
         !visitor.checkOutTime;
};

/**
 * Calculate visitor's current visit duration
 */
export const getCurrentVisitDuration = (visitor: Visitor): number | null => {
  if (!isVisitorCheckedIn(visitor)) return null;
  
  const checkInTime = new Date(visitor.checkInTime).getTime();
  const currentTime = Date.now();
  return currentTime - checkInTime;
};

/**
 * Format visit duration for display
 */
export const formatVisitDuration = (durationMs: number): string => {
  const hours = Math.floor(durationMs / (1000 * 60 * 60));
  const minutes = Math.floor((durationMs % (1000 * 60 * 60)) / (1000 * 60));
  
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  return `${minutes}m`;
};

/**
 * Get visitor's visit history
 */
export const getVisitorHistory = (visitorId: string, allVisitors: Visitor[]): Visitor[] => {
  return allVisitors
    .filter(visitor => 
      visitor.fullName === allVisitors.find(v => v.id === visitorId)?.fullName ||
      visitor.phone === allVisitors.find(v => v.id === visitorId)?.phone
    )
    .sort((a, b) => new Date(b.checkInTime).getTime() - new Date(a.checkInTime).getTime());
}; 