import { useState, useEffect, useCallback } from "react";
import { useUnitStore } from "./stores/unifiedStoreHook";
import { unitService } from "@/services/business/unitService";
import { UnitFormData, UnitFilters, UnitStats } from "@/types/business/unit";
import { Unit } from "@/types/business/property";
import { filterUnits, validateUnitData } from '@/utils/unitUtils';
import { toast } from "@/components/ui/use-toast";

interface UseUnitsOptions {
  propertyId: string;
  autoLoad?: boolean;
  filters?: UnitFilters;
}

interface UseUnitsReturn {
  // Data
  units: Unit[];
  filteredUnits: Unit[];
  stats: UnitStats;
  
  // Loading states
  isLoading: boolean;
  isCreating: boolean;
  isUpdating: boolean;
  isDeleting: boolean;
  
  // Error state
  error: string | null;
  
  // Actions
  createUnit: (data: UnitFormData) => Promise<void>;
  updateUnit: (id: string, data: Partial<UnitFormData>) => Promise<void>;
  deleteUnit: (id: string) => Promise<void>;
  
  // Filter actions
  setFilters: (filters: Partial<UnitFilters>) => void;
  clearFilters: () => void;
  
  // Utility methods
  getUnitsByBlock: (blockId: string) => Unit[];
  getUnitsByStatus: (status: Unit["status"]) => Unit[];
  getUnitsByType: (type: Unit["type"]) => Unit[];
  searchUnits: (query: string) => Unit[];
  validateUnit: (data: Partial<Unit>) => { isValid: boolean; errors: string[] };
  
  // Refresh
  refreshUnits: () => Promise<void>;
}

export function useUnits({ 
  propertyId, autoLoad = true, filters = { searchQuery: "", statusFilter: "all", typeFilter: "all", tenureFilter: "all", usageFilter: "all" } 
}: UseUnitsOptions): UseUnitsReturn {
  // Local state
  const [isLoading, setIsLoading] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [localFilters, setLocalFilters] = useState<UnitFilters>(filters);
  const [unitsData, setUnitsData] = useState<Record<string, Unit[]>>({});

  // Store
  const _unitStore = useUnitStore();

  // Service
  const loadUnits = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await unitService.getPropertyUnits(propertyId);
      setUnitsData(prev => ({ ...prev, [propertyId]: response.units }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load units");
      toast({
        title: "Error",
        description: "Failed to load units",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }, [propertyId]);

  const createUnit = useCallback(async (data: UnitFormData) => {
    setIsCreating(true);
    setError(null);
    
    try {
      const validation = validateUnitData(data);
      if (!validation.isValid) {
        throw new Error(validation.errors.join(", "));
      }

      const newUnit = await unitService.createUnit(propertyId, data);
      setUnitsData(prev => ({
        ...prev,
        [propertyId]: [...(prev[propertyId] || []), newUnit]
      }));
      
      toast({
        title: "Success",
        description: "Unit created successfully",
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create unit");
      toast({
        title: "Error",
        description: "Failed to create unit",
        variant: "destructive",
      });
      throw err;
    } finally {
      setIsCreating(false);
    }
  }, [propertyId]);

  const updateUnit = useCallback(async (id: string, data: Partial<UnitFormData>) => {
    setIsUpdating(true);
    setError(null);
    
    try {
      const validation = validateUnitData(data);
      if (!validation.isValid) {
        throw new Error(validation.errors.join(", "));
      }

      const updatedUnit = await unitService.updateUnit(propertyId, id, data);
      setUnitsData(prev => ({
        ...prev,
        [propertyId]: (prev[propertyId] || []).map(unit => 
          unit.id === id ? updatedUnit : unit
        )
      }));
      
      toast({
        title: "Success",
        description: "Unit updated successfully",
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update unit");
      toast({
        title: "Error",
        description: "Failed to update unit",
        variant: "destructive",
      });
      throw err;
    } finally {
      setIsUpdating(false);
    }
  }, [propertyId]);

  const deleteUnit = useCallback(async (id: string) => {
    setIsDeleting(true);
    setError(null);
    
    try {
      await unitService.deleteUnit(propertyId, id);
      setUnitsData(prev => ({
        ...prev,
        [propertyId]: (prev[propertyId] || []).filter(unit => unit.id !== id)
      }));
      
      toast({
        title: "Success",
        description: "Unit deleted successfully",
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete unit");
      toast({
        title: "Error",
        description: "Failed to delete unit",
        variant: "destructive",
      });
      throw err;
    } finally {
      setIsDeleting(false);
    }
  }, [propertyId]);

  const setFilters = useCallback((newFilters: Partial<UnitFilters>) => {
    setLocalFilters(prev => ({ ...prev, ...newFilters }));
  }, []);

  const clearFilters = useCallback(() => {
    setLocalFilters({ 
      searchQuery: "", 
      statusFilter: "all", 
      typeFilter: "all", 
      tenureFilter: "all", 
      usageFilter: "all" 
    });
  }, []);

  const getUnitsByBlock = useCallback((blockId: string) => {
    return (unitsData[propertyId] || []).filter(unit => unit.blockId === blockId);
  }, [propertyId, unitsData]);

  const getUnitsByStatus = useCallback((status: Unit["status"]) => {
    return (unitsData[propertyId] || []).filter(unit => unit.status === status);
  }, [propertyId, unitsData]);

  const getUnitsByType = useCallback((type: Unit["type"]) => {
    return (unitsData[propertyId] || []).filter(unit => unit.type === type);
  }, [propertyId, unitsData]);

  const searchUnits = useCallback((query: string) => {
    const units = unitsData[propertyId] || [];
    if (!query) return units;
    
    const lowerQuery = query.toLowerCase();
    return units.filter(unit => 
      unit.unitNumber.toLowerCase().includes(lowerQuery)
    );
  }, [propertyId, unitsData]);

  const validateUnit = useCallback((data: Partial<Unit>) => {
    const errors: string[] = [];
    
    if (data.unitNumber && data.unitNumber.trim() === '') {
      errors.push('Unit number is required');
    }
    
    if (data.size !== undefined && data.size <= 0) {
      errors.push('Size must be greater than 0');
    }
    
    if (data.bedrooms !== undefined && data.bedrooms < 0) {
      errors.push('Bedrooms cannot be negative');
    }
    
    if (data.bathrooms !== undefined && data.bathrooms < 0) {
      errors.push('Bathrooms cannot be negative');
    }
    
    return {
      isValid: errors.length === 0,
      errors
    };
  }, []);

  const refreshUnits = useCallback(async () => {
    await loadUnits();
  }, [loadUnits]);

  // Get data from store
  const units = unitsData[propertyId] || [];
  // Convert units to the expected type for filterUnits function
  const unitsForFilter = units as unknown as import('@/types/business/unit').Unit[];
  const filteredUnits = filterUnits(unitsForFilter, localFilters) as unknown as Unit[];
  
  // Calculate stats - using property Unit type
  const stats: UnitStats = {
    total: units.length,
    occupied: units.filter(u => u.status === "Occupied").length,
    vacant: units.filter(u => u.status === "Vacant").length,
    reserved: units.filter(u => u.status === "Reserved").length,
    underContract: units.filter(u => u.status === "Under contract").length,
    underMaintenance: units.filter(u => u.status === "Under maintenance").length,
    underRenovation: units.filter(u => u.status === "Under renovation").length,
    byType: {
      studio: units.filter(u => u.type === "Studio").length,
      oneBedroom: units.filter(u => u.type === "Apartment" && u.bedrooms === 1).length,
      twoBedroom: units.filter(u => u.type === "Apartment" && u.bedrooms === 2).length,
      threeBedroom: units.filter(u => u.type === "Apartment" && u.bedrooms === 3).length,
      commercial: units.filter(u => u.type === "Office" || u.type === "Shop" || u.type === "Warehouse").length,
    },
    byTenure: {
      ownerOccupied: 0, // Property Unit type doesn't have tenureType
      rental: 0,
      leased: 0,
      sharedOwnership: 0,
    },
    occupancyRate: units.length > 0 ? (units.filter(u => u.status === "Occupied").length / units.length) * 100 : 0,
    averageRent: 0, // Property Unit type doesn't have rent
    totalRevenue: 0,
  };

  // Auto-load on mount
  useEffect(() => {
    if (autoLoad) {
      loadUnits();
    }
  }, [autoLoad, loadUnits]);

  return {
    units,
    filteredUnits,
    stats,
    isLoading,
    isCreating,
    isUpdating,
    isDeleting,
    error,
    createUnit,
    updateUnit,
    deleteUnit,
    setFilters,
    clearFilters,
    getUnitsByBlock,
    getUnitsByStatus,
    getUnitsByType,
    searchUnits,
    validateUnit,
    refreshUnits,
  };
} 