import { apiClient } from "../api/client";
import { Tenant } from "@/types/business";

export class TenantService {
  async getTenants(): Promise<{ data: Tenant[]; status: number; message: string }> {
    return apiClient.get<Tenant[]>('/tenants');
  }

  async getTenant(id: string): Promise<{ data: Tenant; status: number; message: string }> {
    return apiClient.get<Tenant>(`/tenants/${id}`);
  }

  async createTenant(data: Omit<Tenant, "id" | "createdAt" | "updatedAt">): Promise<{ data: Tenant; status: number; message: string }> {
    return apiClient.post<Tenant>('/tenants', data);
  }

  async updateTenant(id: string, data: Partial<Tenant>): Promise<{ data: Tenant; status: number; message: string }> {
    return apiClient.patch<Tenant>(`/tenants/${id}`, data);
  }

  async deleteTenant(id: string): Promise<{ message: string }> {
    const response = await apiClient.delete<{ message: string }>(`/tenants/${id}`);
    return response.data;
  }

  async getTenantsByProperty(propertyId: string): Promise<{ data: Tenant[]; status: number; message: string }> {
    return apiClient.get<Tenant[]>(`/properties/${propertyId}/tenants`);
  }

  async getTenantsByUnit(unitId: string): Promise<{ data: Tenant[]; status: number; message: string }> {
    return apiClient.get<Tenant[]>(`/units/${unitId}/tenants`);
  }

  async getTenantStats(): Promise<{
    totalTenants: number;
    activeTenants: number;
    pendingTenants: number;
    overdueTenants: number;
    totalRevenue: number;
    averageRent: number;
  }> {
    const response = await apiClient.get<{
      totalTenants: number;
      activeTenants: number;
      pendingTenants: number;
      overdueTenants: number;
      totalRevenue: number;
      averageRent: number;
    }>('/tenants/stats');
    return response.data;
  }

  async getTenantDocuments(id: string): Promise<{
    documents: unknown[];
    total: number;
  }> {
    const response = await apiClient.get<{
      documents: unknown[];
      total: number;
    }>(`/tenants/${id}/documents`);
    return response.data;
  }

  async uploadTenantDocument(id: string, file: File, type: string): Promise<{ documentUrl: string }> {
    const formData = new FormData();
    formData.append('document', file);
    formData.append('type', type);
    
    const response = await apiClient.upload<{ documentUrl: string }>(`/tenants/${id}/documents`, formData);
    return response.data;
  }

  async getTenantPayments(id: string): Promise<{
    payments: unknown[];
    total: number;
  }> {
    const response = await apiClient.get<{
      payments: unknown[];
      total: number;
    }>(`/tenants/${id}/payments`);
    return response.data;
  }

  async recordPayment(id: string, payment: {
    amount: number;
    method: string;
    date: Date;
    description?: string;
  }): Promise<{ message: string }> {
    const response = await apiClient.post<{ message: string }>(`/tenants/${id}/payments`, payment);
    return response.data;
  }
}

export const tenantService = new TenantService(); 