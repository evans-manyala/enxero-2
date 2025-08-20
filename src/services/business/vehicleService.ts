import { apiClient } from "../api/client";
import { Vehicle, VehicleFormData, VehicleFilters } from "@/types/business";

export class VehicleService {
  async getVehicles(filters?: VehicleFilters): Promise<{
    vehicles: Vehicle[];
    total: number;
  }> {
    const response = await apiClient.post<{
      vehicles: Vehicle[];
      total: number;
    }>('/vehicles/search', filters || {});
    return response.data;
  }

  async getVehicle(id: string): Promise<{ vehicle: Vehicle }> {
    const response = await apiClient.get<Vehicle>(`/vehicles/${id}`);
    return { vehicle: response.data };
  }

  async createVehicle(data: VehicleFormData): Promise<{ vehicle: Vehicle }> {
    const response = await apiClient.post<Vehicle>('/vehicles', data);
    return { vehicle: response.data };
  }

  async updateVehicle(id: string, data: Partial<Vehicle>): Promise<{ vehicle: Vehicle }> {
    const response = await apiClient.patch<Vehicle>(`/vehicles/${id}`, data);
    return { vehicle: response.data };
  }

  async deleteVehicle(id: string): Promise<{ message: string }> {
    const response = await apiClient.delete<{ message: string }>(`/vehicles/${id}`);
    return response.data;
  }

  async getPropertyVehicles(propertyId: string): Promise<{
    vehicles: Vehicle[];
    total: number;
  }> {
    const response = await apiClient.get<{
      vehicles: Vehicle[];
      total: number;
    }>(`/properties/${propertyId}/vehicles`);
    return response.data;
  }

  async getUnitVehicles(unitId: string): Promise<{
    vehicles: Vehicle[];
    total: number;
  }> {
    const response = await apiClient.get<{
      vehicles: Vehicle[];
      total: number;
    }>(`/units/${unitId}/vehicles`);
    return response.data;
  }

  async assignVehicleToUnit(vehicleId: string, unitId: string): Promise<{ vehicle: Vehicle }> {
    const response = await apiClient.patch<Vehicle>(`/vehicles/${vehicleId}/assign`, {
      unitId,
    });
    return { vehicle: response.data };
  }

  async unassignVehicle(vehicleId: string): Promise<{ vehicle: Vehicle }> {
    const response = await apiClient.patch<Vehicle>(`/vehicles/${vehicleId}/unassign`, {});
    return { vehicle: response.data };
  }

  async getVehicleStats(propertyId?: string): Promise<{
    totalVehicles: number;
    activeVehicles: number;
    maintenanceVehicles: number;
    expiredRegistrations: number;
    expiringSoon: number;
  }> {
    const params = propertyId ? { propertyId } : {};
    const response = await apiClient.get<{
      totalVehicles: number;
      activeVehicles: number;
      maintenanceVehicles: number;
      expiredRegistrations: number;
      expiringSoon: number;
    }>(`/vehicles/stats?${new URLSearchParams(params as Record<string, string>).toString()}`);
    return response.data;
  }

  async checkRegistrationExpiry(vehicleId: string): Promise<{
    isExpired: boolean;
    daysUntilExpiry: number;
    warning: boolean;
  }> {
    const response = await apiClient.get<{
      isExpired: boolean;
      daysUntilExpiry: number;
      warning: boolean;
    }>(`/vehicles/${vehicleId}/registration-status`);
    return response.data;
  }

  async checkInsuranceExpiry(vehicleId: string): Promise<{
    isExpired: boolean;
    daysUntilExpiry: number;
    warning: boolean;
  }> {
    const response = await apiClient.get<{
      isExpired: boolean;
      daysUntilExpiry: number;
      warning: boolean;
    }>(`/vehicles/${vehicleId}/insurance-status`);
    return response.data;
  }

  async generateVehicleReport(propertyId: string, filters?: VehicleFilters): Promise<{
    report: {
      totalVehicles: number;
      byStatus: Record<string, number>;
      byMake: Record<string, number>;
      byOwnerType: Record<string, number>;
      expiringRegistrations: Vehicle[];
      expiringInsurance: Vehicle[];
    };
  }> {
    const response = await apiClient.post<{
      report: {
        totalVehicles: number;
        byStatus: Record<string, number>;
        byMake: Record<string, number>;
        byOwnerType: Record<string, number>;
        expiringRegistrations: Vehicle[];
        expiringInsurance: Vehicle[];
      };
    }>(`/properties/${propertyId}/vehicles/report`, filters || {});
    return response.data;
  }
}

export const vehicleService = new VehicleService(); 