import { useState, useEffect, useCallback } from "react";
import { useBlockStore } from "./stores/useBlockStore";
import { blockService } from "@/services/business/blockService";
import { BlockFormData, BlockFilters } from "@/types/business/block";
import { Block } from "@/types/business/property";
import { filterBlocks, validateBlockData } from '@/utils/blockUtils';
import { toast } from "@/components/ui/use-toast";

interface UseBlocksOptions {
  propertyId: string;
  autoLoad?: boolean;
  filters?: BlockFilters;
}

interface UseBlocksReturn {
  // Data
  blocks: Block[];
  filteredBlocks: Block[];
  stats: {
    total: number;
    active: number;
    inactive: number;
    maintenance: number;
    construction: number;
    byType: {
      residential: number;
      commercial: number;
      industrial: number;
      mixedUse: number;
    };
    occupancyRate: number;
    totalUnits: number;
    occupiedUnits: number;
  };
  
  // Loading states
  isLoading: boolean;
  isCreating: boolean;
  isUpdating: boolean;
  isDeleting: boolean;
  
  // Error state
  error: string | null;
  
  // Actions
  createBlock: (data: BlockFormData) => Promise<void>;
  updateBlock: (id: string, data: Partial<BlockFormData>) => Promise<void>;
  deleteBlock: (id: string) => Promise<void>;
  
  // Filter actions
  setFilters: (filters: Partial<BlockFilters>) => void;
  clearFilters: () => void;
  
  // Utility methods
  getBlocksByType: (type: string) => Block[];
  getBlocksByStatus: (status: string) => Block[];
  searchBlocks: (query: string) => Block[];
  validateBlock: (data: Partial<Block>) => { isValid: boolean; errors: string[] };
  
  // Refresh
  refreshBlocks: () => Promise<void>;
}

export function useBlocks({ 
  propertyId, autoLoad = true, filters = { searchQuery: "", typeFilter: "all", statusFilter: "all" } 
}: UseBlocksOptions): UseBlocksReturn {
  // Local state
  const [isLoading, setIsLoading] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [localFilters, setLocalFilters] = useState<BlockFilters>(filters);

  // Store
  const {
    getPropertyBlocks,
    setPropertyBlocks,
    addPropertyBlock,
    updatePropertyBlock,
    deletePropertyBlock,
    getBlocksByType: getStoreBlocksByType,
    getBlocksByStatus: getStoreBlocksByStatus,
    searchBlocks: searchStoreBlocks,
    getBlockStats,
  } = useBlockStore();

  // Service
  const loadBlocks = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await blockService.getPropertyBlocks(propertyId);
      setPropertyBlocks(propertyId, response.blocks as unknown as Block[]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load blocks");
      toast({
        title: "Error",
        description: "Failed to load blocks",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }, [propertyId, setPropertyBlocks]);

  const createBlock = useCallback(async (data: BlockFormData) => {
    setIsCreating(true);
    setError(null);
    
    try {
      const response = await blockService.createBlock(propertyId, data);
      addPropertyBlock(propertyId, response as unknown as Block);
      
      toast({
        title: "Success",
        description: "Block created successfully",
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create block");
      toast({
        title: "Error",
        description: "Failed to create block",
        variant: "destructive",
      });
      throw err;
    } finally {
      setIsCreating(false);
    }
  }, [propertyId, addPropertyBlock]);

  const updateBlock = useCallback(async (id: string, data: Partial<BlockFormData>) => {
    setIsUpdating(true);
    setError(null);
    
    try {
      const response = await blockService.updateBlock(propertyId, id, data);
      updatePropertyBlock(propertyId, id, response as unknown as Partial<Block>);
      
      toast({
        title: "Success",
        description: "Block updated successfully",
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update block");
      toast({
        title: "Error",
        description: "Failed to update block",
        variant: "destructive",
      });
      throw err;
    } finally {
      setIsUpdating(false);
    }
  }, [propertyId, updatePropertyBlock]);

  const deleteBlock = useCallback(async (id: string) => {
    setIsDeleting(true);
    setError(null);
    
    try {
      await blockService.deleteBlock(propertyId, id);
      deletePropertyBlock(propertyId, id);
      
      toast({
        title: "Success",
        description: "Block deleted successfully",
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete block");
      toast({
        title: "Error",
        description: "Failed to delete block",
        variant: "destructive",
      });
      throw err;
    } finally {
      setIsDeleting(false);
    }
  }, [propertyId, deletePropertyBlock]);

  const setFilters = useCallback((newFilters: Partial<BlockFilters>) => {
    setLocalFilters((prev: BlockFilters) => ({ ...prev, ...newFilters }));
  }, []);

  const clearFilters = useCallback(() => {
    setLocalFilters({ searchQuery: "", typeFilter: "all", statusFilter: "all" } as BlockFilters);
  }, []);

  const getBlocksByType = useCallback((type: string) => {
    return getStoreBlocksByType(type);
  }, [getStoreBlocksByType]);

  const getBlocksByStatus = useCallback((status: string) => {
    return getStoreBlocksByStatus(status);
  }, [getStoreBlocksByStatus]);

  const searchBlocks = useCallback((query: string) => {
    return searchStoreBlocks(query);
  }, [searchStoreBlocks]);

  const validateBlock = useCallback((data: Partial<Block>) => {
    return validateBlockData(data as Partial<Block>);
  }, []);

  const refreshBlocks = useCallback(async () => {
    await loadBlocks();
  }, [loadBlocks]);

  // Get data from store
  const blocks = getPropertyBlocks(propertyId);
  const filteredBlocks = filterBlocks(blocks, localFilters);
  const stats = getBlockStats();

  // Auto-load on mount
  useEffect(() => {
    if (autoLoad) {
      loadBlocks();
    }
  }, [autoLoad, loadBlocks]);

  return {
    blocks,
    filteredBlocks,
    stats,
    isLoading,
    isCreating,
    isUpdating,
    isDeleting,
    error,
    createBlock,
    updateBlock,
    deleteBlock,
    setFilters,
    clearFilters,
    getBlocksByType,
    getBlocksByStatus,
    searchBlocks,
    validateBlock,
    refreshBlocks,
  };
} 