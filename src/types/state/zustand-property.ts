import { create } from "zustand";
import { Property, Unit, Block, ParkingSpace } from "@/types/business/property";
import { Tenant } from "@/types/business/tenant";

interface PropertyStore {
  properties: Property[];
  addProperty: (property: Omit<Property, "id">) => void;
  updateProperty: (id: string, property: Partial<Property>) => void;
  deleteProperty: (id: string) => void;
  getProperty: (id: string) => Property | undefined;
  setPropertyUnits: (propertyId: string, units: Unit[]) => void;
  setPropertyBlocks: (propertyId: string, blocks: Block[]) => void;
  setPropertyTenants: (propertyId: string, tenants: Tenant[]) => void;
  setPropertyParking: (propertyId: string, parkingSpaces: ParkingSpace[]) => void;
}

const initialProperties: Property[] = [
  {
    id: "1",
    name: "Sunset Villa",
    location: {
      lat: 34.0259,
      long: -118.7798
    },
    type: "Residential",
    physicalAddress: "123 Ocean Drive, Malibu, CA 90265",
    city: "Malibu",
    manager: "John Smith",
    status: 'active',
    blocks: [],
    commonAreas: [],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export const usePropertyStore = create<PropertyStore>((set, get) => ({
  properties: initialProperties,
  
  addProperty: (property: Omit<Property, "id">) => {
    const newProperty: Property = {
      ...property,
      id: `PROP-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    set((state: PropertyStore) => ({
      properties: [...state.properties, newProperty],
    }));
  },

  updateProperty: (id: string, property: Partial<Property>) => {
    set((state: PropertyStore) => ({
      properties: state.properties.map((p: Property) =>
        p.id === id
          ? { ...p, ...property, updatedAt: new Date() }
          : p
      ),
    }));
  },

  deleteProperty: (id: string) => {
    set((state: PropertyStore) => ({
      properties: state.properties.filter((p: Property) => p.id !== id),
    }));
  },

  getProperty: (id: string) => {
    return get().properties.find((p: Property) => p.id === id);
  },

  setPropertyUnits: (propertyId: string, units: Unit[]) => {
    set((state: PropertyStore) => ({
      properties: state.properties.map(p => 
        p.id === propertyId 
          ? { ...p, blocks: p.blocks.map(block => ({ ...block, units })) }
          : p
      ),
    }));
  },

  setPropertyBlocks: (propertyId: string, blocks: Block[]) => {
    set((state: PropertyStore) => ({
      properties: state.properties.map(p => 
        p.id === propertyId 
          ? { ...p, blocks }
          : p
      ),
    }));
  },

  setPropertyTenants: (propertyId: string, tenants: Tenant[]) => {
    // This would need to be implemented based on how tenants are stored
    // For now, we'll just store them in the property store
    set((state: PropertyStore) => ({
      properties: state.properties.map(p => 
        p.id === propertyId 
          ? { ...p, tenants }
          : p
      ),
    }));
  },

  setPropertyParking: (propertyId: string, parkingSpaces: ParkingSpace[]) => {
    // This would need to be implemented based on how parking is stored
    // For now, we'll just store them in the property store
    set((state: PropertyStore) => ({
      properties: state.properties.map(p => 
        p.id === propertyId 
          ? { ...p, parkingSpaces }
          : p
      ),
    }));
  },
})); 