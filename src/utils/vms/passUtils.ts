import { Pass, Visitor } from '@/types/business';

/**
 * Pass utility functions for VMS operations
 * All functions are pure and stateless for better testing and performance
 */

export interface PassFilters {
  search?: string;
  status?: 'active' | 'expired' | 'revoked';
  type?: 'visitor' | 'contractor' | 'delivery' | 'service';
  dateRange?: {
    start: Date;
    end: Date;
  };
}

export interface PassAnalytics {
  totalPasses: number;
  activePasses: number;
  expiredPasses: number;
  revokedPasses: number;
  expiringSoon: number;
  averagePassDuration: number;
  popularPassTypes: Array<{ type: string; count: number }>;
}

/**
 * Filter passes based on multiple criteria
 */
export const filterPasses = (
  passes: Pass[],
  filters: PassFilters,
  visitors: Visitor[]
): Pass[] => {
  return passes.filter(pass => {
    // Search filter (search by visitor name)
    if (filters.search) {
      const visitor = visitors.find(v => v.id === pass.visitorId);
      if (!visitor) return false;
      
      const searchLower = filters.search.toLowerCase();
      const matchesSearch = visitor.fullName.toLowerCase().includes(searchLower);
      
      if (!matchesSearch) return false;
    }

    // Status filter
    if (filters.status && pass.status !== filters.status) {
      return false;
    }

    // Type filter
    if (filters.type && pass.type !== filters.type) {
      return false;
    }

    // Date range filter
    if (filters.dateRange) {
      const validFrom = new Date(pass.validFrom);
      if (validFrom < filters.dateRange.start || validFrom > filters.dateRange.end) {
        return false;
      }
    }

    return true;
  });
};

/**
 * Calculate pass statistics
 */
export const calculatePassStats = (passes: Pass[]): PassAnalytics => {
  const totalPasses = passes.length;
  const activePasses = passes.filter(p => p.status === 'active').length;
  const expiredPasses = passes.filter(p => p.status === 'expired').length;
  const revokedPasses = passes.filter(p => p.status === 'revoked').length;

  // Calculate expiring soon (within 7 days)
  const now = new Date();
  const sevenDaysFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  const expiringSoon = passes.filter(pass => {
    if (pass.status !== 'active') return false;
    const validUntil = new Date(pass.validUntil);
    return validUntil <= sevenDaysFromNow && validUntil > now;
  }).length;

  // Calculate average pass duration
  const completedPasses = passes.filter(p => p.status === 'expired' || p.status === 'revoked');
  const totalDuration = completedPasses.reduce((sum, pass) => {
    const duration = new Date(pass.validUntil).getTime() - new Date(pass.validFrom).getTime();
    return sum + duration;
  }, 0);
  
  const averagePassDuration = completedPasses.length > 0 
    ? totalDuration / completedPasses.length 
    : 0;

  // Calculate popular pass types
  const typeCounts = passes.reduce((acc, pass) => {
    acc[pass.type] = (acc[pass.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const popularPassTypes = Object.entries(typeCounts)
    .map(([type, count]) => ({ type, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  return {
    totalPasses,
    activePasses,
    expiredPasses,
    revokedPasses,
    expiringSoon,
    averagePassDuration,
    popularPassTypes,
  };
};

/**
 * Check if pass is currently active
 */
export const isPassActive = (pass: Pass): boolean => {
  const now = new Date();
  const validFrom = new Date(pass.validFrom);
  const validUntil = new Date(pass.validUntil);
  
  return pass.status === 'active' && 
         now >= validFrom && 
         now <= validUntil;
};

/**
 * Check if pass is expired
 */
export const isPassExpired = (pass: Pass): boolean => {
  const now = new Date();
  const validUntil = new Date(pass.validUntil);
  
  return now > validUntil;
};

/**
 * Check if pass expires soon (within specified days)
 */
export const isPassExpiringSoon = (pass: Pass, days: number = 7): boolean => {
  if (pass.status !== 'active') return false;
  
  const now = new Date();
  const validUntil = new Date(pass.validUntil);
  const daysFromNow = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
  
  return validUntil <= daysFromNow && validUntil > now;
};

/**
 * Get days until pass expires
 */
export const getDaysUntilExpiry = (pass: Pass): number | null => {
  if (pass.status !== 'active') return null;
  
  const now = new Date();
  const validUntil = new Date(pass.validUntil);
  const diffTime = validUntil.getTime() - now.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  return diffDays > 0 ? diffDays : null;
};

/**
 * Generate QR code data for pass
 */
export const generatePassQRData = (pass: Pass, visitor: Visitor): string => {
  const qrData = {
    passId: pass.id,
    visitorId: pass.visitorId,
    visitorName: visitor.fullName,
    validFrom: pass.validFrom,
    validUntil: pass.validUntil,
    type: pass.type,
    status: pass.status,
  };
  
  return JSON.stringify(qrData);
};

/**
 * Validate QR code data
 */
export const validatePassQRData = (qrData: string): {
  isValid: boolean;
  data?: unknown;
  error?: string;
} => {
  try {
    const data = JSON.parse(qrData);
    
    // Check required fields
    if (!data.passId || !data.visitorId || !data.validUntil) {
      return { isValid: false, error: 'Invalid QR code format' };
    }
    
    // Check if pass is still valid
    const now = new Date();
    const validUntil = new Date(data.validUntil);
    
    if (now > validUntil) {
      return { isValid: false, error: 'Pass has expired' };
    }
    
    return { isValid: true, data };
  } catch {
    return { isValid: false, error: 'Invalid QR code data' };
  }
};

/**
 * Generate pass ID with proper formatting
 */
export const generatePassId = (): string => {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 8);
  return `PASS-${timestamp}-${random}`.toUpperCase();
};

/**
 * Calculate pass duration in hours
 */
export const getPassDurationHours = (pass: Pass): number => {
  const validFrom = new Date(pass.validFrom);
  const validUntil = new Date(pass.validUntil);
  const durationMs = validUntil.getTime() - validFrom.getTime();
  return Math.ceil(durationMs / (1000 * 60 * 60));
};

/**
 * Format pass duration for display
 */
export const formatPassDuration = (pass: Pass): string => {
  const hours = getPassDurationHours(pass);
  
  if (hours < 24) {
    return `${hours}h`;
  }
  
  const days = Math.floor(hours / 24);
  const remainingHours = hours % 24;
  
  if (remainingHours === 0) {
    return `${days}d`;
  }
  
  return `${days}d ${remainingHours}h`;
};

/**
 * Get passes expiring within specified days
 */
export const getExpiringPasses = (passes: Pass[], days: number = 7): Pass[] => {
  return passes.filter(pass => isPassExpiringSoon(pass, days));
};

/**
 * Get active passes for a visitor
 */
export const getVisitorActivePasses = (visitorId: string, passes: Pass[]): Pass[] => {
  return passes.filter(pass => 
    pass.visitorId === visitorId && isPassActive(pass)
  );
};

/**
 * Check if visitor can have multiple passes
 */
export const canVisitorHaveMultiplePasses = (
  visitorId: string, 
  passes: Pass[], 
  settings: { allowMultiplePasses: boolean }
): boolean => {
  if (!settings.allowMultiplePasses) {
    const activePasses = getVisitorActivePasses(visitorId, passes);
    return activePasses.length === 0;
  }
  
  return true;
};

/**
 * Validate pass data before submission
 */
export const validatePassData = (pass: Partial<Pass>): {
  isValid: boolean;
  errors: string[];
} => {
  const errors: string[] = [];

  if (!pass.visitorId) {
    errors.push('Visitor is required');
  }

  if (!pass.type) {
    errors.push('Pass type is required');
  }

  if (!pass.validFrom) {
    errors.push('Valid from date is required');
  }

  if (!pass.validUntil) {
    errors.push('Valid until date is required');
  }

  if (pass.validFrom && pass.validUntil) {
    const validFrom = new Date(pass.validFrom);
    const validUntil = new Date(pass.validUntil);
    
    if (validFrom >= validUntil) {
      errors.push('Valid until date must be after valid from date');
    }
    
    if (validFrom < new Date()) {
      errors.push('Valid from date cannot be in the past');
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}; 