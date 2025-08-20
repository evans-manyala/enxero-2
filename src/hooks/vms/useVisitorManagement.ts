// Visitor Management Hook
// Handles visitor-specific operations and state management

import { useCallback, useMemo } from 'react';
import { useVisitorStore } from '@/hooks/stores/unifiedStoreHook';
import { Visitor } from '@/types/business/visitor';
import { calculateVisitorStats } from '@/utils/vms/visitorUtils';

interface VisitorFilters {
  status?: string;
  type?: string;
  searchQuery?: string;
}

export interface UseVisitorManagementReturn {
  visitors: Visitor[];
  currentVisitor: Visitor | null;
  isLoading: boolean;
  error: string | null;
  stats: {
    totalVisitors: number;
    checkedIn: number;
    checkedOut: number;
    expected: number;
    blacklisted: number;
  };
  
  // Actions
  addVisitor: (visitor: Omit<Visitor, 'id'>) => void;
  updateVisitor: (id: string, visitor: Partial<Visitor>) => void;
  deleteVisitor: (id: string) => void;
  getVisitor: (id: string) => Visitor | undefined;
  filterVisitors: (filters: VisitorFilters) => Visitor[];
  searchVisitors: (query: string) => Visitor[];
}

export function useVisitorManagement(): UseVisitorManagementReturn {
  const { state } = useVisitorStore();
  
  const visitors = useMemo(() => {
    return (state as Record<string, unknown>).visitors as Visitor[] || [];
  }, [state]);
  
  const currentVisitor = useMemo(() => {
    return (state as Record<string, unknown>).currentVisitor as Visitor | null || null;
  }, [state]);
  
  const isLoading = useMemo(() => {
    return (state as Record<string, unknown>).isLoading as boolean || false;
  }, [state]);
  
  const error = useMemo(() => {
    return (state as Record<string, unknown>).error as string | null || null;
  }, [state]);

  const stats = useMemo(() => {
    return calculateVisitorStats(visitors);
  }, [visitors]);

  const addVisitor = useCallback((visitor: Omit<Visitor, 'id'>) => {
    // TODO: Implement via store setState
    console.log('Add visitor:', visitor);
  }, []);

  const updateVisitor = useCallback((id: string, visitor: Partial<Visitor>) => {
    // TODO: Implement via store setState
    console.log('Update visitor:', id, visitor);
  }, []);

  const deleteVisitor = useCallback((id: string) => {
    // TODO: Implement via store setState
    console.log('Delete visitor:', id);
  }, []);

  const getVisitor = useCallback((id: string) => {
    return visitors.find((v: Visitor) => v.id === id);
  }, [visitors]);

  const filterVisitors = useCallback((filters: VisitorFilters) => {
    return visitors.filter((visitor: Visitor) => {
      if (filters.status && visitor.status !== filters.status) return false;
      if (filters.type && visitor.visitorType !== filters.type) return false;
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        return (
          visitor.fullName.toLowerCase().includes(query) ||
          visitor.email?.toLowerCase().includes(query) ||
          visitor.phone.toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [visitors]);

  const searchVisitors = useCallback((query: string) => {
    const searchLower = query.toLowerCase();
    return visitors.filter((visitor: Visitor) =>
      visitor.fullName.toLowerCase().includes(searchLower) ||
      visitor.email?.toLowerCase().includes(searchLower) ||
      visitor.phone.toLowerCase().includes(searchLower)
    );
  }, [visitors]);

  return {
    visitors,
    currentVisitor,
    isLoading,
    error,
    stats,
    addVisitor,
    updateVisitor,
    deleteVisitor,
    getVisitor,
    filterVisitors,
    searchVisitors,
  };
}
