import { create } from 'zustand';
import { Vehicle } from '@/types/business';

interface VehicleStore {
  vehicles: Vehicle[];
  currentVehicle: Vehicle | null;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  setVehicles: (vehicles: Vehicle[]) => void;
  addVehicle: (vehicle: Vehicle) => void;
  updateVehicle: (vehicle: Vehicle) => void;
  removeVehicle: (vehicleId: string) => void;
  setCurrentVehicle: (vehicle: Vehicle | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
  reset: () => void;
}

const initialState = {
  vehicles: [],
  currentVehicle: null,
  isLoading: false,
  error: null,
};

export const useVehicleStore = create<VehicleStore>((set, _get) => ({
  ...initialState,
  
  setVehicles: (vehicles) => set({ vehicles }),
  
  addVehicle: (vehicle) => set((state) => ({
    vehicles: [...state.vehicles, vehicle],
  })),
  
  updateVehicle: (vehicle) => set((state) => ({
    vehicles: state.vehicles.map((v) => 
      v.id === vehicle.id ? vehicle : v
    ),
    currentVehicle: state.currentVehicle?.id === vehicle.id ? vehicle : state.currentVehicle,
  })),
  
  removeVehicle: (vehicleId) => set((state) => ({
    vehicles: state.vehicles.filter((v) => v.id !== vehicleId),
    currentVehicle: state.currentVehicle?.id === vehicleId ? null : state.currentVehicle,
  })),
  
  setCurrentVehicle: (vehicle) => set({ currentVehicle: vehicle }),
  
  setLoading: (loading) => set({ isLoading: loading }),
  
  setError: (error) => set({ error }),
  
  clearError: () => set({ error: null }),
  
  reset: () => set(initialState),
})); 