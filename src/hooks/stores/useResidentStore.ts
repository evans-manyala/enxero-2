import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { Resident } from '@/types/business/resident';

interface ResidentStore {
  // State
  residents: Resident[];
  currentResident: Resident | null;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  getPropertyResidents: (propertyId: string) => Resident[];
  setPropertyResidents: (propertyId: string, residents: Resident[]) => void;
  addPropertyResident: (propertyId: string, resident: Resident) => void;
  updatePropertyResident: (propertyId: string, residentId: string, updates: Partial<Resident>) => void;
  deletePropertyResident: (propertyId: string, residentId: string) => void;
  getResidentsByUnit: (propertyId: string, unitId: string) => Resident[];
  getResidentsByStatus: (propertyId: string, status: Resident['status']) => Resident[];
  searchResidents: (propertyId: string, query: string) => Resident[];
  
  // Loading states
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setCurrentResident: (resident: Resident | null) => void;
}

export const useResidentStore = create<ResidentStore>()(
  devtools(
    persist(
      (set, get) => ({
        // Initial state
        residents: [],
        currentResident: null,
        isLoading: false,
        error: null,
        
        // Actions
        getPropertyResidents: (propertyId: string) => {
          return get().residents.filter(resident => resident.propertyId === propertyId);
        },
        
        setPropertyResidents: (propertyId: string, residents: Resident[]) => {
          const existingResidents = get().residents.filter(resident => resident.propertyId !== propertyId);
          set({ residents: [...existingResidents, ...residents] });
        },
        
        addPropertyResident: (propertyId: string, resident: Resident) => {
          set(state => ({ residents: [...state.residents, resident] }));
        },
        
        updatePropertyResident: (propertyId: string, residentId: string, updates: Partial<Resident>) => {
          set(state => ({
            residents: state.residents.map(resident => 
              resident.id === residentId ? { ...resident, ...updates } : resident
            )
          }));
        },
        
        deletePropertyResident: (propertyId: string, residentId: string) => {
          set(state => ({
            residents: state.residents.filter(resident => resident.id !== residentId)
          }));
        },
        
        getResidentsByUnit: (propertyId: string, unitId: string) => {
          return get().residents.filter(resident => 
            resident.propertyId === propertyId && resident.unitId === unitId
          );
        },
        
        getResidentsByStatus: (propertyId: string, status: Resident['status']) => {
          return get().residents.filter(resident => 
            resident.propertyId === propertyId && resident.status === status
          );
        },
        
        searchResidents: (propertyId: string, query: string) => {
          const residents = get().residents.filter(resident => resident.propertyId === propertyId);
          return residents.filter(resident => 
            resident.name.toLowerCase().includes(query.toLowerCase()) ||
            resident.email?.toLowerCase().includes(query.toLowerCase()) ||
            resident.phone?.toLowerCase().includes(query.toLowerCase())
          );
        },
        
        setLoading: (loading: boolean) => set({ isLoading: loading }),
        setError: (error: string | null) => set({ error }),
        setCurrentResident: (resident: Resident | null) => set({ currentResident: resident }),
      }),
      {
        name: 'resident-store',
      }
    )
  )
);
