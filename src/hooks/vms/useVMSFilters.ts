// VMS Filters Hook
// Handles VMS filtering and search functionality

import { useCallback, useState } from 'react';
import { Visitor, Pass } from '@/types/business/visitor';

export interface VMSFilters {
  visitors: {
    status?: 'checked-in' | 'checked-out' | 'expected';
    type?: 'visitor' | 'contractor' | 'delivery' | 'service';
    searchQuery?: string;
    dateRange?: {
      start: Date;
      end: Date;
    };
  };
  passes: {
    type?: 'visitor' | 'contractor' | 'delivery' | 'service';
    status?: 'active' | 'expired' | 'revoked';
    searchQuery?: string;
    expiryRange?: {
      start: Date;
      end: Date;
    };
  };
  general: {
    propertyId?: string;
    blockId?: string;
    unitId?: string;
  };
}

export interface UseVMSFiltersReturn {
  filters: VMSFilters;
  setFilters: (filters: Partial<VMSFilters>) => void;
  clearFilters: () => void;
  resetFilters: () => void;
  
  // Filter functions
  filterVisitors: (visitors: Visitor[]) => Visitor[];
  filterPasses: (passes: Pass[]) => Pass[];
  
  // Search functions
  searchVisitors: (visitors: Visitor[], query: string) => Visitor[];
  searchPasses: (passes: Pass[], query: string) => Pass[];
  
  // Utility functions
  getActiveFilters: () => string[];
  hasActiveFilters: () => boolean;
}

export function useVMSFilters(): UseVMSFiltersReturn {
  const [filters, setFiltersState] = useState<VMSFilters>({
    visitors: {},
    passes: {},
    general: {},
  });

  const setFilters = useCallback((newFilters: Partial<VMSFilters>) => {
    setFiltersState(prev => ({
      ...prev,
      ...newFilters,
    }));
  }, []);

  const clearFilters = useCallback(() => {
    setFiltersState({
      visitors: {},
      passes: {},
      general: {},
    });
  }, []);

  const resetFilters = useCallback(() => {
    setFiltersState({
      visitors: {},
      passes: {},
      general: {},
    });
  }, []);

  const filterVisitors = useCallback((visitors: Visitor[]) => {
    return visitors.filter(visitor => {
      // Status filter
      if (filters.visitors.status && visitor.status !== filters.visitors.status) {
        return false;
      }

      // Type filter
      if (filters.visitors.type && visitor.visitorType !== filters.visitors.type) {
        return false;
      }

      // Search query filter
      if (filters.visitors.searchQuery) {
        const query = filters.visitors.searchQuery.toLowerCase();
        const matchesSearch = 
          visitor.fullName.toLowerCase().includes(query) ||
          (visitor.email?.toLowerCase().includes(query) || false) ||
          visitor.phone.toLowerCase().includes(query);
        
        if (!matchesSearch) {
          return false;
        }
      }

      // Date range filter - using checkInTime instead of expectedArrival
      if (filters.visitors.dateRange) {
        const visitDate = new Date(visitor.checkInTime);
        const { start, end } = filters.visitors.dateRange;
        
        if (visitDate < start || visitDate > end) {
          return false;
        }
      }

      // General filters - Visitor doesn't have propertyId, so we'll skip this filter
      // if (filters.general.propertyId && visitor.propertyId !== filters.general.propertyId) {
      //   return false;
      // }

      return true;
    });
  }, [filters]);

  const filterPasses = useCallback((passes: Pass[]) => {
    return passes.filter(pass => {
      // Type filter
      if (filters.passes.type && pass.type !== filters.passes.type) {
        return false;
      }

      // Status filter
      if (filters.passes.status && pass.status !== filters.passes.status) {
        return false;
      }

      // Search query filter - Pass doesn't have visitorName or passNumber, so we'll search by id and visitorId
      if (filters.passes.searchQuery) {
        const query = filters.passes.searchQuery.toLowerCase();
        const matchesSearch = 
          pass.id.toLowerCase().includes(query) ||
          pass.visitorId.toLowerCase().includes(query);
        
        if (!matchesSearch) {
          return false;
        }
      }

      // Expiry range filter - using validUntil instead of expiryDate
      if (filters.passes.expiryRange) {
        const expiryDate = new Date(pass.validUntil);
        const { start, end } = filters.passes.expiryRange;
        
        if (expiryDate < start || expiryDate > end) {
          return false;
        }
      }

      // General filters - Pass doesn't have propertyId, so we'll skip this filter
      // if (filters.general.propertyId && pass.propertyId !== filters.general.propertyId) {
      //   return false;
      // }

      return true;
    });
  }, [filters]);

  const searchVisitors = useCallback((visitors: Visitor[], query: string) => {
    const searchLower = query.toLowerCase();
    return visitors.filter(visitor =>
      visitor.fullName.toLowerCase().includes(searchLower) ||
      (visitor.email?.toLowerCase().includes(searchLower) || false) ||
      visitor.phone.toLowerCase().includes(searchLower)
    );
  }, []);

  const searchPasses = useCallback((passes: Pass[], query: string) => {
    const searchLower = query.toLowerCase();
    return passes.filter(pass =>
      pass.id.toLowerCase().includes(searchLower) ||
      pass.visitorId.toLowerCase().includes(searchLower)
    );
  }, []);

  const getActiveFilters = useCallback(() => {
    const activeFilters: string[] = [];

    // Visitor filters
    if (filters.visitors.status) activeFilters.push(`Status: ${filters.visitors.status}`);
    if (filters.visitors.type) activeFilters.push(`Type: ${filters.visitors.type}`);
    if (filters.visitors.searchQuery) activeFilters.push(`Search: ${filters.visitors.searchQuery}`);
    if (filters.visitors.dateRange) activeFilters.push('Date Range');

    // Pass filters
    if (filters.passes.type) activeFilters.push(`Pass Type: ${filters.passes.type}`);
    if (filters.passes.status) activeFilters.push(`Pass Status: ${filters.passes.status}`);
    if (filters.passes.searchQuery) activeFilters.push(`Pass Search: ${filters.passes.searchQuery}`);
    if (filters.passes.expiryRange) activeFilters.push('Expiry Range');

    // General filters
    if (filters.general.propertyId) activeFilters.push('Property Filter');
    if (filters.general.blockId) activeFilters.push('Block Filter');
    if (filters.general.unitId) activeFilters.push('Unit Filter');

    return activeFilters;
  }, [filters]);

  const hasActiveFilters = useCallback(() => {
    return getActiveFilters().length > 0;
  }, [getActiveFilters]);

  return {
    filters,
    setFilters,
    clearFilters,
    resetFilters,
    filterVisitors,
    filterPasses,
    searchVisitors,
    searchPasses,
    getActiveFilters,
    hasActiveFilters,
  };
}
