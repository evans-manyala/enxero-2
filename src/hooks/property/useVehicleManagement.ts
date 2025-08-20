import { useState, useEffect, useCallback } from 'react';
import { useParams } from 'next/navigation';
import { vehicleService } from '@/services/business/vehicleService';
import { Vehicle, VehicleFormData } from '@/types/business';
import { useVehicleStore } from '@/store/unified';

export function useVehicleManagement() {
  const params = useParams();
  const propertyId = params.propertyId as string;
  const unitId = params.unitId as string;
  
  const { vehicles, setVehicles, addVehicle, updateVehicle, removeVehicle } = useVehicleStore();
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);

  const loadVehicles = useCallback(async () => {
    if (!propertyId) return;
    
    try {
      setIsLoading(true);
      setError(null);
      
      const response = unitId 
        ? await vehicleService.getUnitVehicles(unitId)
        : await vehicleService.getPropertyVehicles(propertyId);
      
      setVehicles(response.vehicles);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load vehicles');
    } finally {
      setIsLoading(false);
    }
  }, [propertyId, unitId, setVehicles]);

  const createVehicle = async (data: VehicleFormData) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const response = await vehicleService.createVehicle({
        ...data,
        propertyId,
        unitId,
      });
      
      addVehicle(response.vehicle);
      setIsDialogOpen(false);
      setEditingVehicle(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create vehicle');
    } finally {
      setIsLoading(false);
    }
  };

  const updateVehicleHandler = async (id: string, data: Partial<VehicleFormData>) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const response = await vehicleService.updateVehicle(id, data);
      updateVehicle(response.vehicle);
      setIsDialogOpen(false);
      setEditingVehicle(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update vehicle');
    } finally {
      setIsLoading(false);
    }
  };

  const deleteVehicle = async (id: string) => {
    try {
      setIsLoading(true);
      setError(null);
      
      await vehicleService.deleteVehicle(id);
      removeVehicle(id);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete vehicle');
    } finally {
      setIsLoading(false);
    }
  };

  const startEditing = (vehicle: Vehicle) => {
    setEditingVehicle(vehicle);
    setIsDialogOpen(true);
  };

  useEffect(() => {
    loadVehicles();
  }, [propertyId, unitId, loadVehicles]);

  return {
    vehicles,
    isLoading,
    error,
    isDialogOpen,
    editingVehicle,
    setIsDialogOpen,
    createVehicle,
    updateVehicle: updateVehicleHandler,
    deleteVehicle,
    startEditing,
    refreshVehicles: loadVehicles,
  };
} 