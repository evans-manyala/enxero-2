import { create } from "zustand";
import { ParkingSpace } from "@/types/business/property";

interface ParkingStore {
  parkingSpaces: ParkingSpace[];
  addParkingSpace: (parkingSpace: Omit<ParkingSpace, "id">) => void;
  updateParkingSpace: (id: string, parkingSpace: Partial<ParkingSpace>) => void;
  deleteParkingSpace: (id: string) => void;
  getParkingSpace: (id: string) => ParkingSpace | undefined;
  setPropertyParking: (propertyId: string, parkingSpaces: ParkingSpace[]) => void;
}

const initialParkingSpaces: ParkingSpace[] = [];

export const useParkingStore = create<ParkingStore>((set, get) => ({
  parkingSpaces: initialParkingSpaces,
  
  addParkingSpace: (parkingSpace: Omit<ParkingSpace, "id">) => {
    const newParkingSpace: ParkingSpace = {
      ...parkingSpace,
      id: `PARKING-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    set((state: ParkingStore) => ({
      parkingSpaces: [...state.parkingSpaces, newParkingSpace],
    }));
  },

  updateParkingSpace: (id: string, parkingSpace: Partial<ParkingSpace>) => {
    set((state: ParkingStore) => ({
      parkingSpaces: state.parkingSpaces.map((p: ParkingSpace) =>
        p.id === id
          ? { ...p, ...parkingSpace, updatedAt: new Date() }
          : p
      ),
    }));
  },

  deleteParkingSpace: (id: string) => {
    set((state: ParkingStore) => ({
      parkingSpaces: state.parkingSpaces.filter((p: ParkingSpace) => p.id !== id),
    }));
  },

  getParkingSpace: (id: string) => {
    return get().parkingSpaces.find((p: ParkingSpace) => p.id === id);
  },

  setPropertyParking: (propertyId: string, parkingSpaces: ParkingSpace[]) => {
    set((state: ParkingStore) => ({
      parkingSpaces: state.parkingSpaces.filter(p => p.propertyId !== propertyId).concat(parkingSpaces),
    }));
  },
})); 