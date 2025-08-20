import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Property, Unit, Tenant, Resident, Vehicle, AccessPoint, PropertyPass, ParkingSpace } from '@/types/business';
import { propertyService } from '@/services/business/propertyService';

// Enhanced Property State with cross-entity relationships
interface EnhancedPropertyState {
  // Core data
  properties: Property[];
  currentProperty: Property | null;
  
  // Cross-entity relationships
  propertyUnits: Record<string, Unit[]>;
  propertyTenants: Record<string, Tenant[]>;
  propertyResidents: Record<string, Resident[]>;
  propertyVehicles: Record<string, Vehicle[]>;
  propertyParking: Record<string, ParkingSpace[]>;
  propertyAccessPoints: Record<string, AccessPoint[]>;
  propertyPasses: Record<string, PropertyPass[]>;
  
  // Unit-specific relationships
  unitTenants: Record<string, Tenant>;
  unitResidents: Record<string, Resident[]>;
  unitVehicles: Record<string, Vehicle[]>;
  unitParking: Record<string, ParkingSpace[]>;
  
  // UI state
  isLoading: boolean;
  error: string | null;
  filters: PropertyFilters;
  pagination: PaginationState;
}

interface PropertyFilters {
  search: string;
  status: string;
  type: string;
  city: string;
}

interface PaginationState {
  page: number;
  limit: number;
  total: number;
}

const initialState: EnhancedPropertyState = {
  properties: [],
  currentProperty: null,
  propertyUnits: {},
  propertyTenants: {},
  propertyResidents: {},
  propertyVehicles: {},
  propertyParking: {},
  propertyAccessPoints: {},
  propertyPasses: {},
  unitTenants: {},
  unitResidents: {},
  unitVehicles: {},
  unitParking: {},
  isLoading: false,
  error: null,
  filters: {
    search: '',
    status: '',
    type: '',
    city: '',
  },
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
  },
};

// Async thunks
export const fetchProperties = createAsyncThunk(
  'enhancedProperty/fetchProperties',
  async (_, { rejectWithValue }) => {
    try {
      const response = await propertyService.getProperties();
      return response.data;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to fetch properties');
    }
  }
);

export const fetchPropertyWithRelations = createAsyncThunk(
  'enhancedProperty/fetchPropertyWithRelations',
  async (propertyId: string, { rejectWithValue }) => {
    try {
      const [propertyResponse, unitsResponse, tenantsResponse, parkingResponse] = await Promise.all([
        propertyService.getProperty(propertyId),
        propertyService.getPropertyUnits(propertyId),
        propertyService.getPropertyTenants(propertyId),
        propertyService.getPropertyParking(propertyId),
      ]);

      return {
        property: propertyResponse.data,
        units: unitsResponse.units,
        tenants: tenantsResponse.tenants,
        parking: parkingResponse.parkingSpaces,
      };
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to fetch property with relations');
    }
  }
);

export const createProperty = createAsyncThunk(
  'enhancedProperty/createProperty',
  async (propertyData: Partial<Property>, { rejectWithValue }) => {
    try {
      const response = await propertyService.createProperty(propertyData as Property);
      return response.data;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to create property');
    }
  }
);

export const updateProperty = createAsyncThunk(
  'enhancedProperty/updateProperty',
  async ({ id, data }: { id: string; data: Partial<Property> }, { rejectWithValue }) => {
    try {
      const response = await propertyService.updateProperty(id, data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to update property');
    }
  }
);

export const deleteProperty = createAsyncThunk(
  'enhancedProperty/deleteProperty',
  async (id: string, { rejectWithValue }) => {
    try {
      await propertyService.deleteProperty(id);
      return id;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to delete property');
    }
  }
);

// Enhanced Property Slice
export const enhancedPropertySlice = createSlice({
  name: 'enhancedProperty',
  initialState,
  reducers: {
    setCurrentProperty: (state, action: PayloadAction<Property | null>) => {
      state.currentProperty = action.payload;
    },
    setPropertyUnits: (state, action: PayloadAction<{ propertyId: string; units: Unit[] }>) => {
      const { propertyId, units } = action.payload;
      state.propertyUnits[propertyId] = units;
    },
    setPropertyTenants: (state, action: PayloadAction<{ propertyId: string; tenants: Tenant[] }>) => {
      const { propertyId, tenants } = action.payload;
      state.propertyTenants[propertyId] = tenants;
    },
    setPropertyResidents: (state, action: PayloadAction<{ propertyId: string; residents: Resident[] }>) => {
      const { propertyId, residents } = action.payload;
      state.propertyResidents[propertyId] = residents;
    },
    setPropertyVehicles: (state, action: PayloadAction<{ propertyId: string; vehicles: Vehicle[] }>) => {
      const { propertyId, vehicles } = action.payload;
      state.propertyVehicles[propertyId] = vehicles;
    },
    setPropertyParking: (state, action: PayloadAction<{ propertyId: string; parking: ParkingSpace[] }>) => {
      const { propertyId, parking } = action.payload;
      state.propertyParking[propertyId] = parking;
    },
    setPropertyAccessPoints: (state, action: PayloadAction<{ propertyId: string; accessPoints: AccessPoint[] }>) => {
      const { propertyId, accessPoints } = action.payload;
      state.propertyAccessPoints[propertyId] = accessPoints;
    },
    setPropertyPasses: (state, action: PayloadAction<{ propertyId: string; passes: PropertyPass[] }>) => {
      const { propertyId, passes } = action.payload;
      state.propertyPasses[propertyId] = passes;
    },
    setUnitTenant: (state, action: PayloadAction<{ unitId: string; tenant: Tenant }>) => {
      const { unitId, tenant } = action.payload;
      state.unitTenants[unitId] = tenant;
    },
    setUnitResidents: (state, action: PayloadAction<{ unitId: string; residents: Resident[] }>) => {
      const { unitId, residents } = action.payload;
      state.unitResidents[unitId] = residents;
    },
    setUnitVehicles: (state, action: PayloadAction<{ unitId: string; vehicles: Vehicle[] }>) => {
      const { unitId, vehicles } = action.payload;
      state.unitVehicles[unitId] = vehicles;
    },
    setUnitParking: (state, action: PayloadAction<{ unitId: string; parking: ParkingSpace[] }>) => {
      const { unitId, parking } = action.payload;
      state.unitParking[unitId] = parking;
    },
    setFilters: (state, action: PayloadAction<Partial<PropertyFilters>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    setPagination: (state, action: PayloadAction<Partial<PaginationState>>) => {
      state.pagination = { ...state.pagination, ...action.payload };
    },
    clearError: (state) => {
      state.error = null;
    },
    resetState: (_state) => {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Properties
      .addCase(fetchProperties.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchProperties.fulfilled, (state, action) => {
        state.isLoading = false;
        state.properties = action.payload;
      })
      .addCase(fetchProperties.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Fetch Property with Relations
      .addCase(fetchPropertyWithRelations.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchPropertyWithRelations.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentProperty = action.payload.property;
        state.propertyUnits[action.payload.property.id] = action.payload.units;
        state.propertyTenants[action.payload.property.id] = action.payload.tenants;
        state.propertyParking[action.payload.property.id] = action.payload.parking;
      })
      .addCase(fetchPropertyWithRelations.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Create Property
      .addCase(createProperty.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createProperty.fulfilled, (state, action) => {
        state.isLoading = false;
        state.properties.push(action.payload);
      })
      .addCase(createProperty.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Update Property
      .addCase(updateProperty.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateProperty.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.properties.findIndex(p => p.id === action.payload.id);
        if (index !== -1) {
          state.properties[index] = action.payload;
        }
        if (state.currentProperty?.id === action.payload.id) {
          state.currentProperty = action.payload;
        }
      })
      .addCase(updateProperty.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Delete Property
      .addCase(deleteProperty.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteProperty.fulfilled, (state, action) => {
        state.isLoading = false;
        state.properties = state.properties.filter(p => p.id !== action.payload);
        if (state.currentProperty?.id === action.payload) {
          state.currentProperty = null;
        }
      })
      .addCase(deleteProperty.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const {
  setCurrentProperty,
  setPropertyUnits,
  setPropertyTenants,
  setPropertyResidents,
  setPropertyVehicles,
  setPropertyParking,
  setPropertyAccessPoints,
  setPropertyPasses,
  setUnitTenant,
  setUnitResidents,
  setUnitVehicles,
  setUnitParking,
  setFilters,
  setPagination,
  clearError,
  resetState,
} = enhancedPropertySlice.actions;

export default enhancedPropertySlice.reducer; 