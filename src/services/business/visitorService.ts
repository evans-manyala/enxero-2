import { apiClient } from "../api/client";
import { Visitor, Pass } from "@/types/business";

export class VisitorService {
  async getVisitors(): Promise<{ data: Visitor[]; status: number; message: string }> {
    return apiClient.get<Visitor[]>('/visitors');
  }

  async getVisitor(id: string): Promise<{ data: Visitor; status: number; message: string }> {
    return apiClient.get<Visitor>(`/visitors/${id}`);
  }

  async createVisitor(data: Omit<Visitor, "id" | "createdAt" | "updatedAt">): Promise<{ data: Visitor; status: number; message: string }> {
    return apiClient.post<Visitor>('/visitors', data);
  }

  async updateVisitor(id: string, data: Partial<Visitor>): Promise<{ data: Visitor; status: number; message: string }> {
    return apiClient.patch<Visitor>(`/visitors/${id}`, data);
  }

  async deleteVisitor(id: string): Promise<{ message: string }> {
    const response = await apiClient.delete<{ message: string }>(`/visitors/${id}`);
    return response.data;
  }

  async checkInVisitor(id: string): Promise<{ data: Visitor; status: number; message: string }> {
    return apiClient.post<Visitor>(`/visitors/${id}/check-in`, {});
  }

  async checkOutVisitor(id: string): Promise<{ data: Visitor; status: number; message: string }> {
    return apiClient.post<Visitor>(`/visitors/${id}/check-out`, {});
  }

  async getVisitorStats(): Promise<{
    totalVisitors: number;
    checkedIn: number;
    checkedOut: number;
    expected: number;
    blacklisted: number;
  }> {
    const response = await apiClient.get<{
      totalVisitors: number;
      checkedIn: number;
      checkedOut: number;
      expected: number;
      blacklisted: number;
    }>('/visitors/stats');
    return response.data;
  }

  async getPasses(): Promise<{ data: Pass[]; status: number; message: string }> {
    return apiClient.get<Pass[]>('/passes');
  }

  async getPass(id: string): Promise<{ data: Pass; status: number; message: string }> {
    return apiClient.get<Pass>(`/passes/${id}`);
  }

  async createPass(data: Omit<Pass, "id" | "createdAt" | "updatedAt">): Promise<{ data: Pass; status: number; message: string }> {
    return apiClient.post<Pass>('/passes', data);
  }

  async updatePass(id: string, data: Partial<Pass>): Promise<{ data: Pass; status: number; message: string }> {
    return apiClient.patch<Pass>(`/passes/${id}`, data);
  }

  async deletePass(id: string): Promise<{ message: string }> {
    const response = await apiClient.delete<{ message: string }>(`/passes/${id}`);
    return response.data;
  }

  async revokePass(id: string): Promise<{ data: Pass; status: number; message: string }> {
    return apiClient.post<Pass>(`/passes/${id}/revoke`, {});
  }

  async getExpiringPasses(days: number = 7): Promise<{ data: Pass[]; status: number; message: string }> {
    return apiClient.get<Pass[]>(`/passes/expiring?days=${days}`);
  }

  async blacklistVisitor(id: string, reason: string): Promise<{ data: Visitor; status: number; message: string }> {
    return apiClient.post<Visitor>(`/visitors/${id}/blacklist`, { reason });
  }

  async removeFromBlacklist(id: string): Promise<{ data: Visitor; status: number; message: string }> {
    return apiClient.post<Visitor>(`/visitors/${id}/unblacklist`, {});
  }

  async getVisitorHistory(id: string): Promise<{
    visits: unknown[];
    total: number;
  }> {
    const response = await apiClient.get<{
      visits: unknown[];
      total: number;
    }>(`/visitors/${id}/history`);
    return response.data;
  }
}

export const visitorService = new VisitorService(); 