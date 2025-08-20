import { apiClient } from '../api/client';
import { Unit, UnitFormData } from '@/types/business';

export class UnitService {
  // Get all units for a property
  async getPropertyUnits(propertyId: string): Promise<{
    units: Unit[];
    total: number;
  }> {
    const response = await apiClient.get<{
      units: Unit[];
      total: number;
    }>(`/properties/${propertyId}/units`);
    return response.data;
  }

  // Get units by block
  async getUnitsByBlock(propertyId: string, blockId: string): Promise<{
    units: Unit[];
    total: number;
  }> {
    const response = await apiClient.get<{
      units: Unit[];
      total: number;
    }>(`/properties/${propertyId}/blocks/${blockId}/units`);
    return response.data;
  }

  // Get a specific unit
  async getUnit(propertyId: string, unitId: string): Promise<Unit> {
    const response = await apiClient.get<Unit>(`/properties/${propertyId}/units/${unitId}`);
    return response.data;
  }

  // Create a new unit
  async createUnit(propertyId: string, data: UnitFormData): Promise<Unit> {
    const response = await apiClient.post<Unit>(`/properties/${propertyId}/units`, data);
    return response.data;
  }

  // Update a unit
  async updateUnit(propertyId: string, unitId: string, data: Partial<UnitFormData>): Promise<Unit> {
    const response = await apiClient.put<Unit>(`/properties/${propertyId}/units/${unitId}`, data);
    return response.data;
  }

  // Delete a unit
  async deleteUnit(propertyId: string, unitId: string): Promise<void> {
    await apiClient.delete(`/properties/${propertyId}/units/${unitId}`);
  }

  // Get units by status
  async getUnitsByStatus(propertyId: string, status: Unit["status"]): Promise<{
    units: Unit[];
    total: number;
  }> {
    const response = await apiClient.get<{
      units: Unit[];
      total: number;
    }>(`/properties/${propertyId}/units?status=${status}`);
    return response.data;
  }

  // Get units by type
  async getUnitsByType(propertyId: string, type: Unit["type"]): Promise<{
    units: Unit[];
    total: number;
  }> {
    const response = await apiClient.get<{
      units: Unit[];
      total: number;
    }>(`/properties/${propertyId}/units?type=${type}`);
    return response.data;
  }

  // Search units
  async searchUnits(propertyId: string, query: string): Promise<{
    units: Unit[];
    total: number;
  }> {
    const response = await apiClient.get<{
      units: Unit[];
      total: number;
    }>(`/properties/${propertyId}/units/search?q=${encodeURIComponent(query)}`);
    return response.data;
  }

  // Get unit statistics
  async getUnitStats(propertyId: string): Promise<{
    total: number;
    occupied: number;
    vacant: number;
    reserved: number;
    underContract: number;
    underMaintenance: number;
    underRenovation: number;
    byType: {
      studio: number;
      oneBedroom: number;
      twoBedroom: number;
      threeBedroom: number;
      commercial: number;
    };
    byTenure: {
      ownerOccupied: number;
      rental: number;
      leased: number;
      sharedOwnership: number;
    };
    occupancyRate: number;
    averageRent: number;
    totalRevenue: number;
  }> {
    const response = await apiClient.get<{
      total: number;
      occupied: number;
      vacant: number;
      reserved: number;
      underContract: number;
      underMaintenance: number;
      underRenovation: number;
      byType: {
        studio: number;
        oneBedroom: number;
        twoBedroom: number;
        threeBedroom: number;
        commercial: number;
      };
      byTenure: {
        ownerOccupied: number;
        rental: number;
        leased: number;
        sharedOwnership: number;
      };
      occupancyRate: number;
      averageRent: number;
      totalRevenue: number;
    }>(`/properties/${propertyId}/units/stats`);
    return response.data;
  }
}

export const unitService = new UnitService(); 