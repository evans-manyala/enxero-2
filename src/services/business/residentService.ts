import { apiClient } from '../api/client';
import { Resident, ResidentFormData } from '@/types/business';

export class ResidentService {
  // Get all residents for a property
  async getPropertyResidents(propertyId: string): Promise<{
    residents: Resident[];
    total: number;
  }> {
    const response = await apiClient.get<{
      residents: Resident[];
      total: number;
    }>(`/properties/${propertyId}/residents`);
    return response.data;
  }

  // Get a specific resident
  async getResident(propertyId: string, residentId: string): Promise<Resident> {
    const response = await apiClient.get<Resident>(`/properties/${propertyId}/residents/${residentId}`);
    return response.data;
  }

  // Create a new resident
  async createResident(propertyId: string, data: ResidentFormData): Promise<Resident> {
    const response = await apiClient.post<Resident>(`/properties/${propertyId}/residents`, data);
    return response.data;
  }

  // Update a resident
  async updateResident(propertyId: string, residentId: string, data: Partial<ResidentFormData>): Promise<Resident> {
    const response = await apiClient.put<Resident>(`/properties/${propertyId}/residents/${residentId}`, data);
    return response.data;
  }

  // Delete a resident
  async deleteResident(propertyId: string, residentId: string): Promise<void> {
    await apiClient.delete(`/properties/${propertyId}/residents/${residentId}`);
  }

  // Get residents by unit
  async getResidentsByUnit(propertyId: string, unitId: string): Promise<{
    residents: Resident[];
    total: number;
  }> {
    const response = await apiClient.get<{
      residents: Resident[];
      total: number;
    }>(`/properties/${propertyId}/units/${unitId}/residents`);
    return response.data;
  }

  // Search residents
  async searchResidents(propertyId: string, query: string): Promise<{
    residents: Resident[];
    total: number;
  }> {
    const response = await apiClient.get<{
      residents: Resident[];
      total: number;
    }>(`/properties/${propertyId}/residents/search?q=${encodeURIComponent(query)}`);
    return response.data;
  }

  // Get resident statistics
  async getResidentStats(propertyId: string): Promise<{
    total: number;
    active: number;
    inactive: number;
    pending: number;
    suspended: number;
  }> {
    const response = await apiClient.get<{
      total: number;
      active: number;
      inactive: number;
      pending: number;
      suspended: number;
    }>(`/properties/${propertyId}/residents/stats`);
    return response.data;
  }
}

export const residentService = new ResidentService(); 