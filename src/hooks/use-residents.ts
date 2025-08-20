import { useState, useEffect, useCallback } from "react";
import { useResidentStore } from "./stores/useResidentStore";
import { residentService } from "@/services/business/residentService";
import { Resident, ResidentFormData, ResidentFilters } from "@/types/business";
import { filterResidents, validateResidentData, calculateResidentStats } from "@/utils/residentUtils";
import { toast } from "@/components/ui/use-toast";

interface UseResidentsOptions {
  propertyId: string;
  autoLoad?: boolean;
  filters?: ResidentFilters;
}

interface UseResidentsReturn {
  // Data
  residents: Resident[];
  filteredResidents: Resident[];
  stats: ReturnType<typeof calculateResidentStats>;
  
  // Loading states
  isLoading: boolean;
  isCreating: boolean;
  isUpdating: boolean;
  isDeleting: boolean;
  
  // Error states
  error: string | null;
  
  // Actions
  loadResidents: () => Promise<void>;
  createResident: (data: ResidentFormData) => Promise<void>;
  updateResident: (id: string, data: Partial<ResidentFormData>) => Promise<void>;
  deleteResident: (id: string) => Promise<void>;
  
  // Filters
  setFilters: (filters: Partial<ResidentFilters>) => void;
  clearFilters: () => void;
  
  // Utilities
  getResidentsByUnit: (unitId: string) => Resident[];
  getResidentsByStatus: (status: Resident["status"]) => Resident[];
  searchResidents: (query: string) => Resident[];
  
  // Validation
  validateResident: (data: Partial<Resident>) => ReturnType<typeof validateResidentData>;
}

export function useResidents({
  propertyId,
  autoLoad = true,
  filters = { searchQuery: "", statusFilter: "all" }
}: UseResidentsOptions): UseResidentsReturn {
  // Store
  const {
    getPropertyResidents,
    setPropertyResidents,
    addPropertyResident,
    updatePropertyResident,
    deletePropertyResident,
    getResidentsByUnit: getStoreResidentsByUnit,
    getResidentsByStatus: getStoreResidentsByStatus,
    searchResidents: searchStoreResidents,
  } = useResidentStore();

  // Local state
  const [isLoading, setIsLoading] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [localFilters, setLocalFilters] = useState<ResidentFilters>(filters);

  // Get residents from store
  const residents = getPropertyResidents(propertyId);

  // Filter residents based on current filters
  const filteredResidents = filterResidents(residents, localFilters);

  // Calculate stats
  const stats = calculateResidentStats(residents);

  // Load residents from API
  const loadResidents = useCallback(async () => {
    if (!propertyId) return;

    try {
      setIsLoading(true);
      setError(null);

      const response = await residentService.getPropertyResidents(propertyId);
      setPropertyResidents(propertyId, response.residents);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to load residents";
      setError(errorMessage);
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }, [propertyId, setPropertyResidents]);

  // Create resident
  const createResident = useCallback(async (data: ResidentFormData) => {
    if (!propertyId) return;

    try {
      setIsCreating(true);
      setError(null);

      // Convert form data to resident data for validation
      const residentDataForValidation: Partial<Resident> = {
        ...data,
        leaseStart: new Date(data.leaseStart),
        leaseEnd: new Date(data.leaseEnd),
        moveInDate: data.moveInDate ? new Date(data.moveInDate) : undefined,
        moveOutDate: data.moveOutDate ? new Date(data.moveOutDate) : undefined,
      };

      // Validate data
      const validation = validateResidentData(residentDataForValidation);
      if (!validation.isValid) {
        setError(validation.errors.join(", "));
        toast({
          title: "Validation Error",
          description: validation.errors.join(", "),
          variant: "destructive",
        });
        return;
      }

      // Convert string dates to Date objects
      const residentData: Resident = {
        ...data,
        id: `RES-${Date.now()}`, // Generate temporary ID
        propertyId,
        leaseStart: new Date(data.leaseStart),
        leaseEnd: new Date(data.leaseEnd),
        moveInDate: data.moveInDate ? new Date(data.moveInDate) : undefined,
        moveOutDate: data.moveOutDate ? new Date(data.moveOutDate) : undefined,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      // Add to store (for immediate UI update)
      addPropertyResident(propertyId, residentData);

      // Call API (in real implementation)
      // const response = await residentService.createResident(propertyId, data);
      // setPropertyResidents(propertyId, [...residents, response]);

      toast({
        title: "Success",
        description: "Resident created successfully",
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to create resident";
      setError(errorMessage);
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsCreating(false);
    }
  }, [propertyId, addPropertyResident]);

  // Update resident
  const updateResident = useCallback(async (id: string, data: Partial<ResidentFormData>) => {
    if (!propertyId) return;

    try {
      setIsUpdating(true);
      setError(null);

      // Convert form data to resident data for validation
      const residentDataForValidation: Partial<Resident> = {
        ...data,
        leaseStart: data.leaseStart ? new Date(data.leaseStart) : undefined,
        leaseEnd: data.leaseEnd ? new Date(data.leaseEnd) : undefined,
        moveInDate: data.moveInDate ? new Date(data.moveInDate) : undefined,
        moveOutDate: data.moveOutDate ? new Date(data.moveOutDate) : undefined,
      };

      // Validate data
      const validation = validateResidentData(residentDataForValidation);
      if (!validation.isValid) {
        setError(validation.errors.join(", "));
        toast({
          title: "Validation Error",
          description: validation.errors.join(", "),
          variant: "destructive",
        });
        return;
      }

      // Convert string dates to Date objects
      const updates: Partial<Resident> = {
        ...data,
        leaseStart: data.leaseStart ? new Date(data.leaseStart) : undefined,
        leaseEnd: data.leaseEnd ? new Date(data.leaseEnd) : undefined,
        moveInDate: data.moveInDate ? new Date(data.moveInDate) : undefined,
        moveOutDate: data.moveOutDate ? new Date(data.moveOutDate) : undefined,
        updatedAt: new Date(),
      };

      // Update in store (for immediate UI update)
      updatePropertyResident(propertyId, id, updates);

      // Call API (in real implementation)
      // await residentService.updateResident(propertyId, id, data);

      toast({
        title: "Success",
        description: "Resident updated successfully",
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to update resident";
      setError(errorMessage);
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsUpdating(false);
    }
  }, [propertyId, updatePropertyResident]);

  // Delete resident
  const deleteResident = useCallback(async (id: string) => {
    if (!propertyId) return;

    try {
      setIsDeleting(true);
      setError(null);

      // Delete from store (for immediate UI update)
      deletePropertyResident(propertyId, id);

      // Call API (in real implementation)
      // await residentService.deleteResident(propertyId, id);

      toast({
        title: "Success",
        description: "Resident deleted successfully",
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to delete resident";
      setError(errorMessage);
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsDeleting(false);
    }
  }, [propertyId, deletePropertyResident]);

  // Set filters
  const setFilters = useCallback((newFilters: Partial<ResidentFilters>) => {
    setLocalFilters(prev => ({ ...prev, ...newFilters }));
  }, []);

  // Clear filters
  const clearFilters = useCallback(() => {
    setLocalFilters({ searchQuery: "", statusFilter: "all" });
  }, []);

  // Utility functions
  const getResidentsByUnit = useCallback((unitId: string) => {
    return getStoreResidentsByUnit(propertyId, unitId);
  }, [propertyId, getStoreResidentsByUnit]);

  const getResidentsByStatus = useCallback((status: Resident["status"]) => {
    return getStoreResidentsByStatus(propertyId, status);
  }, [propertyId, getStoreResidentsByStatus]);

  const searchResidents = useCallback((query: string) => {
    return searchStoreResidents(propertyId, query);
  }, [propertyId, searchStoreResidents]);

  // Validation
  const validateResident = useCallback((data: Partial<Resident>) => {
    return validateResidentData(data);
  }, []);

  // Auto-load residents
  useEffect(() => {
    if (autoLoad && propertyId) {
      loadResidents();
    }
  }, [autoLoad, propertyId, loadResidents]);

  return {
    // Data
    residents,
    filteredResidents,
    stats,
    
    // Loading states
    isLoading,
    isCreating,
    isUpdating,
    isDeleting,
    
    // Error states
    error,
    
    // Actions
    loadResidents,
    createResident,
    updateResident,
    deleteResident,
    
    // Filters
    setFilters,
    clearFilters,
    
    // Utilities
    getResidentsByUnit,
    getResidentsByStatus,
    searchResidents,
    
    // Validation
    validateResident,
  };
} 