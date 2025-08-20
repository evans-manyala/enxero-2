import { apiClient } from "../api/client";
import { AccessPoint, PropertyPass, AccessPointFormData, PropertyPassFormData, AccessPointFilters, PropertyPassFilters } from "@/types/business";

export class AccessControlService {
  // Access Point Methods
  async getAccessPoints(filters?: AccessPointFilters): Promise<{
    accessPoints: AccessPoint[];
    total: number;
  }> {
    const response = await apiClient.post<{
      accessPoints: AccessPoint[];
      total: number;
    }>('/access-points/search', filters || {});
    return response.data;
  }

  async getAccessPoint(id: string): Promise<{ accessPoint: AccessPoint }> {
    const response = await apiClient.get<AccessPoint>(`/access-points/${id}`);
    return { accessPoint: response.data };
  }

  async createAccessPoint(data: AccessPointFormData): Promise<{ accessPoint: AccessPoint }> {
    const response = await apiClient.post<AccessPoint>('/access-points', data);
    return { accessPoint: response.data };
  }

  async updateAccessPoint(id: string, data: Partial<AccessPoint>): Promise<{ accessPoint: AccessPoint }> {
    const response = await apiClient.patch<AccessPoint>(`/access-points/${id}`, data);
    return { accessPoint: response.data };
  }

  async deleteAccessPoint(id: string): Promise<{ message: string }> {
    const response = await apiClient.delete<{ message: string }>(`/access-points/${id}`);
    return response.data;
  }

  async getPropertyAccessPoints(propertyId: string): Promise<{
    accessPoints: AccessPoint[];
    total: number;
  }> {
    const response = await apiClient.get<{
      accessPoints: AccessPoint[];
      total: number;
    }>(`/properties/${propertyId}/access-points`);
    return response.data;
  }

  // Property Pass Methods
  async getPropertyPasses(filters?: PropertyPassFilters): Promise<{
    propertyPasses: PropertyPass[];
    total: number;
  }> {
    const response = await apiClient.post<{
      propertyPasses: PropertyPass[];
      total: number;
    }>('/property-passes/search', filters || {});
    return response.data;
  }

  async getPropertyPass(id: string): Promise<{ propertyPass: PropertyPass }> {
    const response = await apiClient.get<PropertyPass>(`/property-passes/${id}`);
    return { propertyPass: response.data };
  }

  async createPropertyPass(data: PropertyPassFormData): Promise<{ propertyPass: PropertyPass }> {
    const response = await apiClient.post<PropertyPass>('/property-passes', data);
    return { propertyPass: response.data };
  }

  async updatePropertyPass(id: string, data: Partial<PropertyPass>): Promise<{ propertyPass: PropertyPass }> {
    const response = await apiClient.patch<PropertyPass>(`/property-passes/${id}`, data);
    return { propertyPass: response.data };
  }

  async deletePropertyPass(id: string): Promise<{ message: string }> {
    const response = await apiClient.delete<{ message: string }>(`/property-passes/${id}`);
    return response.data;
  }

  async getPropertyPassesByProperty(propertyId: string): Promise<{
    propertyPasses: PropertyPass[];
    total: number;
  }> {
    const response = await apiClient.get<{
      propertyPasses: PropertyPass[];
      total: number;
    }>(`/properties/${propertyId}/passes`);
    return response.data;
  }

  async getPropertyPassesByAccessPoint(accessPointId: string): Promise<{
    propertyPasses: PropertyPass[];
    total: number;
  }> {
    const response = await apiClient.get<{
      propertyPasses: PropertyPass[];
      total: number;
    }>(`/access-points/${accessPointId}/passes`);
    return response.data;
  }

  // Pass Generation and Management
  async generatePassCode(accessPointId: string, passType: string): Promise<{
    passNumber: string;
    qrCode: string;
  }> {
    const response = await apiClient.post<{
      passNumber: string;
      qrCode: string;
    }>(`/access-points/${accessPointId}/generate-pass`, {
      passType,
    });
    return response.data;
  }

  async validatePass(passNumber: string, accessPointId: string): Promise<{
    isValid: boolean;
    message: string;
    pass?: PropertyPass;
  }> {
    const response = await apiClient.post<{
      isValid: boolean;
      message: string;
      pass?: PropertyPass;
    }>(`/access-points/${accessPointId}/validate-pass`, {
      passNumber,
    });
    return response.data;
  }

  async revokePass(passId: string): Promise<{ message: string }> {
    const response = await apiClient.patch<{ message: string }>(`/property-passes/${passId}/revoke`, {});
    return response.data;
  }

  async extendPass(passId: string, newExpiryDate: string): Promise<{ propertyPass: PropertyPass }> {
    const response = await apiClient.patch<PropertyPass>(`/property-passes/${passId}/extend`, {
      validUntil: newExpiryDate,
    });
    return { propertyPass: response.data };
  }

  // Access Logging
  async logAccess(accessPointId: string, passNumber: string, success: boolean): Promise<{
    message: string;
  }> {
    const response = await apiClient.post<{ message: string }>(`/access-points/${accessPointId}/log-access`, {
      passNumber,
      success,
      timestamp: new Date().toISOString(),
    });
    return response.data;
  }

  async getAccessLogs(accessPointId: string, _filters?: {
    startDate?: string;
    endDate?: string;
    success?: boolean;
  }): Promise<{
    logs: Array<{
      id: string;
      accessPointId: string;
      passNumber: string;
      success: boolean;
      timestamp: string;
      userAgent?: string;
      ipAddress?: string;
    }>;
    total: number;
  }> {
    const response = await apiClient.get<{
      logs: Array<{
        id: string;
        accessPointId: string;
        passNumber: string;
        success: boolean;
        timestamp: string;
        userAgent?: string;
        ipAddress?: string;
      }>;
      total: number;
    }>(`/access-points/${accessPointId}/logs`);
    return response.data;
  }

  // Statistics and Reports
  async getAccessControlStats(propertyId: string): Promise<{
    totalAccessPoints: number;
    activeAccessPoints: number;
    totalPasses: number;
    activePasses: number;
    expiredPasses: number;
    todayAccessAttempts: number;
    successfulAccesses: number;
    failedAccesses: number;
  }> {
    const response = await apiClient.get<{
      totalAccessPoints: number;
      activeAccessPoints: number;
      totalPasses: number;
      activePasses: number;
      expiredPasses: number;
      todayAccessAttempts: number;
      successfulAccesses: number;
      failedAccesses: number;
    }>(`/properties/${propertyId}/access-control/stats`);
    return response.data;
  }

  async generateAccessReport(propertyId: string, filters?: {
    startDate?: string;
    endDate?: string;
    accessPointId?: string;
  }): Promise<{
    report: {
      totalAccesses: number;
      successfulAccesses: number;
      failedAccesses: number;
      byAccessPoint: Record<string, number>;
      byHour: Record<string, number>;
      byDay: Record<string, number>;
      topPasses: Array<{
        passNumber: string;
        usageCount: number;
        lastUsed: string;
      }>;
    };
  }> {
    const response = await apiClient.post<{
      report: {
        totalAccesses: number;
        successfulAccesses: number;
        failedAccesses: number;
        byAccessPoint: Record<string, number>;
        byHour: Record<string, number>;
        byDay: Record<string, number>;
        topPasses: Array<{
          passNumber: string;
          usageCount: number;
          lastUsed: string;
        }>;
      };
    }>(`/properties/${propertyId}/access-control/report`, filters || {});
    return response.data;
  }
}

export const accessControlService = new AccessControlService(); 