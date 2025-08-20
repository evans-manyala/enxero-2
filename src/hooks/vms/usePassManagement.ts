// Pass Management Hook
// Handles pass-specific operations and state management

import { useCallback, useMemo } from 'react';
import { useVisitorStore } from '@/hooks/stores/unifiedStoreHook';
import { Pass } from '@/types/business/visitor';
import { calculatePassStats } from '@/utils/vms/passUtils';

interface PassFilters {
  type?: string;
  status?: string;
  visitorId?: string;
}

export interface UsePassManagementReturn {
  passes: Pass[];
  currentPass: Pass | null;
  isLoading: boolean;
  error: string | null;
  stats: {
    totalPasses: number;
    activePasses: number;
    expiredPasses: number;
    revokedPasses: number;
    expiringSoon: number;
  };
  
  // Actions
  addPass: (pass: Omit<Pass, 'id'>) => void;
  updatePass: (id: string, pass: Partial<Pass>) => void;
  deletePass: (id: string) => void;
  getPass: (id: string) => Pass | undefined;
  filterPasses: (filters: PassFilters) => Pass[];
  searchPasses: (query: string) => Pass[];
  revokePass: (id: string) => void;
  extendPass: (id: string, newExpiryDate: Date) => void;
}

export function usePassManagement(): UsePassManagementReturn {
  const { state } = useVisitorStore();
  
  const passes = useMemo(() => {
    return (state as Record<string, unknown>).passes as Pass[] || [];
  }, [state]);
  
  const currentPass = useMemo(() => {
    return (state as Record<string, unknown>).currentPass as Pass | null || null;
  }, [state]);
  
  const isLoading = useMemo(() => {
    return (state as Record<string, unknown>).isLoading as boolean || false;
  }, [state]);
  
  const error = useMemo(() => {
    return (state as Record<string, unknown>).error as string | null || null;
  }, [state]);

  const stats = useMemo(() => {
    return calculatePassStats(passes);
  }, [passes]);

  const addPass = useCallback((pass: Omit<Pass, 'id'>) => {
    // TODO: Implement via store setState
    console.log('Add pass:', pass);
  }, []);

  const updatePass = useCallback((id: string, pass: Partial<Pass>) => {
    // TODO: Implement via store setState
    console.log('Update pass:', id, pass);
  }, []);

  const deletePass = useCallback((id: string) => {
    // TODO: Implement via store setState
    console.log('Delete pass:', id);
  }, []);

  const getPass = useCallback((id: string) => {
    return passes.find((p: Pass) => p.id === id);
  }, [passes]);

  const filterPasses = useCallback((filters: PassFilters) => {
    return passes.filter((pass: Pass) => {
      if (filters.type && pass.type !== filters.type) return false;
      if (filters.status && pass.status !== filters.status) return false;
      if (filters.visitorId && pass.visitorId !== filters.visitorId) return false;
      return true;
    });
  }, [passes]);

  const searchPasses = useCallback((query: string) => {
    const searchLower = query.toLowerCase();
    return passes.filter((pass: Pass) =>
      pass.id.toLowerCase().includes(searchLower) ||
      pass.visitorId.toLowerCase().includes(searchLower)
    );
  }, [passes]);

  const revokePass = useCallback((id: string) => {
    // TODO: Implement via store setState
    console.log('Revoke pass:', id);
  }, []);

  const extendPass = useCallback((id: string, newExpiryDate: Date) => {
    // TODO: Implement via store setState
    console.log('Extend pass:', id, newExpiryDate);
  }, []);

  return {
    passes,
    currentPass,
    isLoading,
    error,
    stats,
    addPass,
    updatePass,
    deletePass,
    getPass,
    filterPasses,
    searchPasses,
    revokePass,
    extendPass,
  };
}
