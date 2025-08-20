import { useState, useEffect, useCallback } from "react";
import { useParams } from "next/navigation";
import { propertyService } from "@/services/business/propertyService";
import { usePropertyStore } from '@/types/state/zustand-property';
import { useTenantStore } from '@/types/state/zustand-tenant';
import { useParkingStore } from '@/types/state/zustand-parking';
import { Property, Unit, Block, Tenant, ParkingSpace } from "@/types/business";

interface UsePropertyDataReturn {
  // Property data
  property: Property | undefined;
  isLoading: boolean;
  error: string | null;
  
  // Property-specific data
  units: Unit[];
  blocks: Block[];
  tenants: Tenant[];
  parkingSpaces: ParkingSpace[];
  
  // Loading states
  isLoadingUnits: boolean;
  isLoadingBlocks: boolean;
  isLoadingTenants: boolean;
  isLoadingParking: boolean;
  
  // Error states
  unitsError: string | null;
  blocksError: string | null;
  tenantsError: string | null;
  parkingError: string | null;
  
  // Refresh methods
  refreshProperty: () => Promise<void>;
  refreshUnits: () => Promise<void>;
  refreshBlocks: () => Promise<void>;
  refreshTenants: () => Promise<void>;
  refreshParking: () => Promise<void>;
  
  // Validation
  isValidProperty: boolean;
  propertyId: string | undefined;
}

export function usePropertyData(): UsePropertyDataReturn {
  const params = useParams();
  const propertyId = params.propertyId as string;
  
  // Store hooks
  const { getProperty, setPropertyUnits, setPropertyBlocks, setPropertyTenants, setPropertyParking } = usePropertyStore();
  const { setPropertyTenants: setTenantStorePropertyTenants } = useTenantStore();
  const { setPropertyParking: setParkingStorePropertyParking } = useParkingStore();
  
  // Property state
  const [property, setProperty] = useState<Property | undefined>();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Property-specific data state
  const [units, setUnits] = useState<Unit[]>([]);
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [parkingSpaces, setParkingSpaces] = useState<ParkingSpace[]>([]);
  
  // Loading states
  const [isLoadingUnits, setIsLoadingUnits] = useState(false);
  const [isLoadingBlocks, setIsLoadingBlocks] = useState(false);
  const [isLoadingTenants, setIsLoadingTenants] = useState(false);
  const [isLoadingParking, setIsLoadingParking] = useState(false);
  
  // Error states
  const [unitsError, setUnitsError] = useState<string | null>(null);
  const [blocksError, setBlocksError] = useState<string | null>(null);
  const [tenantsError, setTenantsError] = useState<string | null>(null);
  const [parkingError, setParkingError] = useState<string | null>(null);
  
  // Load property data
  const loadProperty = useCallback(async () => {
    if (!propertyId) {
      setError("Property ID is required");
      setIsLoading(false);
      return;
    }
    
    try {
      setIsLoading(true);
      setError(null);
      
      // Try to get from store first
      let propertyData = getProperty(propertyId);
      
      // If not in store, fetch from API
      if (!propertyData) {
        const response = await propertyService.getProperty(propertyId);
        propertyData = response.data;
      }
      
      setProperty(propertyData);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load property");
    } finally {
      setIsLoading(false);
    }
  }, [propertyId, getProperty, setProperty, setError, setIsLoading]);
  
  // Load property units
  const loadUnits = useCallback(async () => {
    if (!propertyId) return;
    
    try {
      setIsLoadingUnits(true);
      setUnitsError(null);
      
      const response = await propertyService.getPropertyUnits(propertyId);
      setUnits(response.units);
      setPropertyUnits(propertyId, response.units);
    } catch (err) {
      setUnitsError(err instanceof Error ? err.message : "Failed to load units");
    } finally {
      setIsLoadingUnits(false);
    }
  }, [propertyId, setUnits, setPropertyUnits, setUnitsError, setIsLoadingUnits]);
  
  // Load property blocks
  const loadBlocks = useCallback(async () => {
    if (!propertyId) return;
    
    try {
      setIsLoadingBlocks(true);
      setBlocksError(null);
      
      const response = await propertyService.getPropertyBlocks(propertyId);
      setBlocks(response.blocks);
      setPropertyBlocks(propertyId, response.blocks);
    } catch (err) {
      setBlocksError(err instanceof Error ? err.message : "Failed to load blocks");
    } finally {
      setIsLoadingBlocks(false);
    }
  }, [propertyId, setBlocks, setPropertyBlocks, setBlocksError, setIsLoadingBlocks]);
  
  // Load property tenants
  const loadTenants = useCallback(async () => {
    if (!propertyId) return;
    
    try {
      setIsLoadingTenants(true);
      setTenantsError(null);
      
      const response = await propertyService.getPropertyTenants(propertyId);
      setTenants(response.tenants);
      setPropertyTenants(propertyId, response.tenants);
      setTenantStorePropertyTenants(propertyId, response.tenants);
    } catch (err) {
      setTenantsError(err instanceof Error ? err.message : "Failed to load tenants");
    } finally {
      setIsLoadingTenants(false);
    }
  }, [propertyId, setTenants, setPropertyTenants, setTenantStorePropertyTenants, setTenantsError, setIsLoadingTenants]);
  
  // Load property parking
  const loadParking = useCallback(async () => {
    if (!propertyId) return;
    
    try {
      setIsLoadingParking(true);
      setParkingError(null);
      
      const response = await propertyService.getPropertyParking(propertyId);
      setParkingSpaces(response.parkingSpaces);
      setPropertyParking(propertyId, response.parkingSpaces);
      setParkingStorePropertyParking(propertyId, response.parkingSpaces);
    } catch (err) {
      setParkingError(err instanceof Error ? err.message : "Failed to load parking spaces");
    } finally {
      setIsLoadingParking(false);
    }
  }, [propertyId, setParkingSpaces, setPropertyParking, setParkingStorePropertyParking, setParkingError, setIsLoadingParking]);
  
  // Load all property data
  const loadAllPropertyData = useCallback(async () => {
    if (!propertyId) return;
    
    await Promise.all([
      loadProperty(),
      loadUnits(),
      loadBlocks(),
      loadTenants(),
      loadParking(),
    ]);
  }, [propertyId, loadProperty, loadUnits, loadBlocks, loadTenants, loadParking]);
  
  // Refresh methods
  const refreshProperty = async () => {
    await loadProperty();
  };
  
  const refreshUnits = async () => {
    await loadUnits();
  };
  
  const refreshBlocks = async () => {
    await loadBlocks();
  };
  
  const refreshTenants = async () => {
    await loadTenants();
  };
  
  const refreshParking = async () => {
    await loadParking();
  };
  
  // Load data when propertyId changes
  useEffect(() => {
    if (propertyId) {
      loadAllPropertyData();
    }
  }, [propertyId, loadAllPropertyData]);
  
  return {
    property,
    isLoading,
    error,
    units,
    blocks,
    tenants,
    parkingSpaces,
    isLoadingUnits,
    isLoadingBlocks,
    isLoadingTenants,
    isLoadingParking,
    unitsError,
    blocksError,
    tenantsError,
    parkingError,
    refreshProperty,
    refreshUnits,
    refreshBlocks,
    refreshTenants,
    refreshParking,
    isValidProperty: !!propertyId && !!property,
    propertyId,
  };
} 