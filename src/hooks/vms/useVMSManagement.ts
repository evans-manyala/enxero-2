import { useState, useCallback, useMemo } from 'react';
import { useVisitorStore } from '@/hooks/stores/unifiedStoreHook';
import { visitorService } from '@/services/business/visitorService';
import { Visitor, Pass } from '@/types/business';
import { useVMSLoading } from '@/components/ui/loading/VMSLoadingStates';
import { useVMSErrorHandler } from '@/components/error/VMSErrorBoundary';
import { toast } from '@/components/ui/use-toast';
import {
  filterVisitors,
  calculateVisitorStats,
  validateVisitorData,
  generateVisitorId,
} from '@/utils/vms/visitorUtils';
import { filterPasses, calculatePassStats, validatePassData, generatePassId, getExpiringPasses,  } from '@/utils/vms/passUtils';

export interface VMSFilters {
  visitors: {
    search: string;
    status: 'all' | 'checked-in' | 'checked-out' | 'expected';
    visitorType: string;
    isBlacklisted: boolean;
  };
  passes: {
    search: string;
    status: 'all' | 'active' | 'expired' | 'revoked';
    type: string;
  };
}

export interface VMSStats {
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
}

// Helper function to convert PassAnalytics to the format expected by VMSStats
const convertPassStats = (passStats: { 
  totalPasses: number; 
  activePasses: number; 
  expiredPasses: number; 
  revokedPasses: number; 
  expiringSoon: number; 
}) => ({
  total: passStats.totalPasses,
  active: passStats.activePasses,
  expired: passStats.expiredPasses,
  revoked: passStats.revokedPasses,
  expiringSoon: passStats.expiringSoon,
});

export const useVMSManagement = () => {
  const { state } = useVisitorStore();
  const { loadingStates, isLoading, withLoading } = useVMSLoading();
  const { handleError } = useVMSErrorHandler();

  // Extract data from state with proper typing
  const visitors = useMemo(() => {
    return (state as Record<string, unknown>).visitors as Visitor[] || [];
  }, [state]);
  
  const passes = useMemo(() => {
    return (state as Record<string, unknown>).passes as Pass[] || [];
  }, [state]);

  // State management
  const [filters, setFilters] = useState<VMSFilters>({
    visitors: {
      search: '',
      status: 'all',
      visitorType: '',
      isBlacklisted: false,
    },
    passes: {
      search: '',
      status: 'all',
      type: '',
    },
  });

  const [selectedVisitors, setSelectedVisitors] = useState<string[]>([]);
  const [selectedPasses, setSelectedPasses] = useState<string[]>([]);

  // Computed values
  const filteredVisitors = useMemo(() => {
    return filterVisitors(visitors, {
      search: filters.visitors.search,
      status: filters.visitors.status === 'all' ? undefined : filters.visitors.status,
      visitorType: filters.visitors.visitorType || undefined,
      isBlacklisted: filters.visitors.isBlacklisted ? true : undefined,
    });
  }, [visitors, filters.visitors]);

  const filteredPasses = useMemo(() => {
    return filterPasses(passes, {
      search: filters.passes.search,
      status: filters.passes.status === 'all' ? undefined : filters.passes.status,
      type: (filters.passes.type as 'visitor' | 'contractor' | 'delivery' | 'service') || undefined,
    }, visitors);
  }, [passes, visitors, filters.passes]);

  const stats = useMemo((): VMSStats => {
    const visitorStats = calculateVisitorStats(visitors);
    const passStats = calculatePassStats(passes);
    
    return {
      visitors: {
        total: visitorStats.totalVisitors,
        checkedIn: visitorStats.checkedIn,
        checkedOut: visitorStats.checkedOut,
        expected: visitorStats.expected,
        blacklisted: visitorStats.blacklisted,
      },
      passes: convertPassStats(passStats),
    };
  }, [visitors, passes]);

  const expiringPasses = useMemo(() => {
    return getExpiringPasses(passes, 7);
  }, [passes]);

  // Visitor operations
  const createVisitor = useCallback(async (visitorData: Omit<Visitor, 'id' | 'createdAt' | 'updatedAt'>) => {
    return withLoading('create-visitor', async () => {
      try {
        // Validate data
        const validation = validateVisitorData(visitorData);
        if (!validation.isValid) {
          throw new Error(validation.errors.join(', '));
        }

        // Generate ID
        const visitorWithId = {
          ...visitorData,
          id: generateVisitorId(),
        };

        // Call service
        const response = await visitorService.createVisitor(visitorWithId);
        
        // Update store
        // Note: This would need to be implemented based on your store structure
        // For now, we'll just return the response
        
        toast({
          title: 'Visitor created successfully',
          description: `${visitorData.fullName} has been registered.`,
        });

        return response.data;
      } catch (error) {
        handleError(error as Error, 'createVisitor');
        throw error;
      }
    });
  }, [handleError, withLoading]);

  const updateVisitorHandler = useCallback(async (id: string, data: Partial<Visitor>) => {
    return withLoading('update-visitor', async () => {
      try {
        const response = await visitorService.updateVisitor(id, data);
        
        toast({
          title: 'Visitor updated successfully',
          description: 'Visitor information has been updated.',
        });

        return response.data;
      } catch (error) {
        handleError(error as Error, 'updateVisitor');
        throw error;
      }
    });
  }, [handleError, withLoading]);

  const deleteVisitorHandler = useCallback(async (id: string) => {
    return withLoading('delete-visitor', async () => {
      try {
        await visitorService.deleteVisitor(id);
        // Note: This would need to be implemented based on your store structure
        // For now, we'll just return the response
        
        toast({
          title: 'Visitor deleted successfully',
          description: 'Visitor has been removed from the system.',
        });
      } catch (error) {
        handleError(error as Error, 'deleteVisitor');
        throw error;
      }
    });
  }, [handleError, withLoading]);

  const checkInVisitor = useCallback(async (id: string) => {
    return withLoading('check-in', async () => {
      try {
        const response = await visitorService.checkInVisitor(id);
        // Note: This would need to be implemented based on your store structure
        // For now, we'll just return the response
        
        toast({
          title: 'Check-in successful',
          description: 'Visitor has been checked in.',
        });

        return response.data;
      } catch (error) {
        handleError(error as Error, 'checkInVisitor');
        throw error;
      }
    });
  }, [handleError, withLoading]);

  const checkOutVisitor = useCallback(async (id: string) => {
    return withLoading('check-out', async () => {
      try {
        const response = await visitorService.checkOutVisitor(id);
        // Note: This would need to be implemented based on your store structure
        // For now, we'll just return the response
        
        toast({
          title: 'Check-out successful',
          description: 'Visitor has been checked out.',
        });

        return response.data;
      } catch (error) {
        handleError(error as Error, 'checkOutVisitor');
        throw error;
      }
    });
  }, [handleError, withLoading]);

  const blacklistVisitor = useCallback(async (id: string, reason: string) => {
    return withLoading('blacklist', async () => {
      try {
        const response = await visitorService.blacklistVisitor(id, reason);
        // Note: This would need to be implemented based on your store structure
        // For now, we'll just return the response
        
        toast({
          title: 'Visitor blacklisted',
          description: 'Visitor has been added to the blacklist.',
        });

        return response.data;
      } catch (error) {
        handleError(error as Error, 'blacklistVisitor');
        throw error;
      }
    });
  }, [handleError, withLoading]);

  // Pass operations
  const createPass = useCallback(async (passData: Omit<Pass, 'id' | 'createdAt' | 'updatedAt'>) => {
    return withLoading('create-pass', async () => {
      try {
        // Validate data
        const validation = validatePassData(passData);
        if (!validation.isValid) {
          throw new Error(validation.errors.join(', '));
        }

        // Generate ID and QR code
        const passWithId = {
          ...passData,
          id: generatePassId(),
          qrCode: `qr-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`,
        };

        // Call service
        const response = await visitorService.createPass(passWithId);
        
        // Update store
        // Note: This would need to be implemented based on your store structure
        // For now, we'll just return the response
        
        toast({
          title: 'Pass created successfully',
          description: 'New pass has been generated.',
        });

        return response.data;
      } catch (error) {
        handleError(error as Error, 'createPass');
        throw error;
      }
    });
  }, [handleError, withLoading]);

  const updatePassHandler = useCallback(async (id: string, data: Partial<Pass>) => {
    return withLoading('update-pass', async () => {
      try {
        const response = await visitorService.updatePass(id, data);
        
        toast({
          title: 'Pass updated successfully',
          description: 'Pass information has been updated.',
        });

        return response.data;
      } catch (error) {
        handleError(error as Error, 'updatePass');
        throw error;
      }
    });
  }, [handleError, withLoading]);

  const deletePassHandler = useCallback(async (id: string) => {
    return withLoading('delete-pass', async () => {
      try {
        await visitorService.deletePass(id);
        // Note: This would need to be implemented based on your store structure
        // For now, we'll just return the response
        
        toast({
          title: 'Pass deleted successfully',
          description: 'Pass has been removed from the system.',
        });
      } catch (error) {
        handleError(error as Error, 'deletePass');
        throw error;
      }
    });
  }, [handleError, withLoading]);

  const revokePass = useCallback(async (id: string) => {
    return withLoading('revoke-pass', async () => {
      try {
        const response = await visitorService.revokePass(id);
        // Note: This would need to be implemented based on your store structure
        // For now, we'll just return the response
        
        toast({
          title: 'Pass revoked successfully',
          description: 'Pass has been revoked and is no longer valid.',
        });

        return response.data;
      } catch (error) {
        handleError(error as Error, 'revokePass');
        throw error;
      }
    });
  }, [handleError, withLoading]);

  // Filter operations
  const updateVisitorFilters = useCallback((newFilters: Partial<VMSFilters['visitors']>) => {
    setFilters(prev => ({
      ...prev,
      visitors: { ...prev.visitors, ...newFilters },
    }));
  }, []);

  const updatePassFilters = useCallback((newFilters: Partial<VMSFilters['passes']>) => {
    setFilters(prev => ({
      ...prev,
      passes: { ...prev.passes, ...newFilters },
    }));
  }, []);

  const clearFilters = useCallback(() => {
    setFilters({
      visitors: {
        search: '',
        status: 'all',
        visitorType: '',
        isBlacklisted: false,
      },
      passes: {
        search: '',
        status: 'all',
        type: '',
      },
    });
  }, []);

  // Selection operations
  const toggleVisitorSelection = useCallback((id: string) => {
    setSelectedVisitors(prev => 
      prev.includes(id) 
        ? prev.filter(vId => vId !== id)
        : [...prev, id]
    );
  }, []);

  const togglePassSelection = useCallback((id: string) => {
    setSelectedPasses(prev => 
      prev.includes(id) 
        ? prev.filter(pId => pId !== id)
        : [...prev, id]
    );
  }, []);

  const clearSelections = useCallback(() => {
    setSelectedVisitors([]);
    setSelectedPasses([]);
  }, []);

  // Bulk operations
  const bulkCheckIn = useCallback(async () => {
    return withLoading('bulk-check-in', async () => {
      try {
        const promises = selectedVisitors.map(id => checkInVisitor(id));
        await Promise.all(promises);
        
        toast({
          title: 'Bulk check-in successful',
          description: `${selectedVisitors.length} visitors have been checked in.`,
        });
        
        clearSelections();
      } catch (error) {
        handleError(error as Error, 'bulkCheckIn');
        throw error;
      }
    });
  }, [selectedVisitors, checkInVisitor, clearSelections, handleError, withLoading]);

  const bulkRevokePasses = useCallback(async () => {
    return withLoading('bulk-revoke', async () => {
      try {
        const promises = selectedPasses.map(id => revokePass(id));
        await Promise.all(promises);
        
        toast({
          title: 'Bulk revoke successful',
          description: `${selectedPasses.length} passes have been revoked.`,
        });
        
        clearSelections();
      } catch (error) {
        handleError(error as Error, 'bulkRevokePasses');
        throw error;
      }
    });
  }, [selectedPasses, revokePass, clearSelections, handleError, withLoading]);

  return {
    // Data
    visitors: filteredVisitors,
    passes: filteredPasses,
    stats,
    expiringPasses,
    
    // Loading states
    loadingStates,
    isLoading,
    
    // Filters
    filters,
    updateVisitorFilters,
    updatePassFilters,
    clearFilters,
    
    // Selection
    selectedVisitors,
    selectedPasses,
    toggleVisitorSelection,
    togglePassSelection,
    clearSelections,
    
    // Visitor operations
    createVisitor,
    updateVisitor: updateVisitorHandler,
    deleteVisitor: deleteVisitorHandler,
    checkInVisitor,
    checkOutVisitor,
    blacklistVisitor,
    
    // Pass operations
    createPass,
    updatePass: updatePassHandler,
    deletePass: deletePassHandler,
    revokePass,
    
    // Bulk operations
    bulkCheckIn,
    bulkRevokePasses,
  };
}; 