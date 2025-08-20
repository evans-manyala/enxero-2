import { apiClient } from "../api/client";
import { CreatePropertyRequest } from "@/types/api/requests";
import { PropertyResponse, PropertiesResponse } from "@/types/api/responses";
import { Property, Unit, Block, Tenant, ParkingSpace } from "@/types/business";

export class PropertyService {
  async getProperties(): Promise<PropertiesResponse> {
    return apiClient.get<Property[]>('/properties');
  }

  async getProperty(id: string): Promise<PropertyResponse> {
    return apiClient.get<Property>(`/properties/${id}`);
  }

  async createProperty(data: CreatePropertyRequest): Promise<PropertyResponse> {
    return apiClient.post<Property>('/properties', data);
  }

  async updateProperty(id: string, data: Partial<Property>): Promise<PropertyResponse> {
    return apiClient.patch<Property>(`/properties/${id}`, data);
  }

  async deleteProperty(id: string): Promise<{ message: string }> {
    const response = await apiClient.delete<{ message: string }>(`/properties/${id}`);
    return response.data;
  }

  async getPropertyStats(id: string): Promise<{
    totalUnits: number;
    occupiedUnits: number;
    occupancyRate: number;
    totalRevenue: number;
    averageRent: number;
  }> {
    const response = await apiClient.get<{
      totalUnits: number;
      occupiedUnits: number;
      occupancyRate: number;
      totalRevenue: number;
      averageRent: number;
    }>(`/properties/${id}/stats`);
    return response.data;
  }

  // Property-specific data methods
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

  async getPropertyBlocks(propertyId: string): Promise<{
    blocks: Block[];
    total: number;
  }> {
    const response = await apiClient.get<{
      blocks: Block[];
      total: number;
    }>(`/properties/${propertyId}/blocks`);
    return response.data;
  }

  async getPropertyTenants(propertyId: string): Promise<{
    tenants: Tenant[];
    total: number;
  }> {
    const response = await apiClient.get<{
      tenants: Tenant[];
      total: number;
    }>(`/properties/${propertyId}/tenants`);
    return response.data;
  }

  async getPropertyParking(propertyId: string): Promise<{
    parkingSpaces: ParkingSpace[];
    total: number;
  }> {
    const response = await apiClient.get<{
      parkingSpaces: ParkingSpace[];
      total: number;
    }>(`/properties/${propertyId}/parking`);
    return response.data;
  }

  async getPropertyResidents(propertyId: string): Promise<{
    residents: unknown[];
    total: number;
  }> {
    const response = await apiClient.get<{
      residents: unknown[];
      total: number;
    }>(`/properties/${propertyId}/residents`);
    return response.data;
  }

  async getPropertyVehicles(propertyId: string): Promise<{
    vehicles: unknown[];
    total: number;
  }> {
    const response = await apiClient.get<{
      vehicles: unknown[];
      total: number;
    }>(`/properties/${propertyId}/vehicles`);
    return response.data;
  }

  // Legacy method for backward compatibility
  async getPropertyUnitsLegacy(id: string): Promise<{
    units: unknown[];
    total: number;
  }> {
    return this.getPropertyUnits(id);
  }

  async uploadPropertyImage(id: string, file: File): Promise<{ imageUrl: string }> {
    const formData = new FormData();
    formData.append('image', file);
    
    const response = await apiClient.upload<{ imageUrl: string }>(`/properties/${id}/image`, formData);
    return response.data;
  }

  async getPropertyPlanimetry(id: string): Promise<{
    planimetry: unknown[];
  }> {
    const response = await apiClient.get<{
      planimetry: unknown[];
    }>(`/properties/${id}/planimetry`);
    return response.data;
  }

  async updatePropertyPlanimetry(id: string, planimetry: unknown[]): Promise<{ message: string }> {
    const response = await apiClient.put<{ message: string }>(`/properties/${id}/planimetry`, { planimetry });
    return response.data;
  }
}

export const propertyService = new PropertyService(); 