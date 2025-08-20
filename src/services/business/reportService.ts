import { apiClient } from "../api/client";
import { DatabaseTable, GeneratedTable, ChartWidget, Dashboard } from "@/types/business";

export class ReportService {
  // Database table operations
  async getDatabaseTables(): Promise<{ data: DatabaseTable[]; status: number; message: string }> {
    return apiClient.get<DatabaseTable[]>('/reports/tables');
  }

  async getDatabaseTable(name: string): Promise<{ data: DatabaseTable; status: number; message: string }> {
    return apiClient.get<DatabaseTable>(`/reports/tables/${name}`);
  }

  // Generated table operations
  async generateTable(config: {
    selectedTables: string[];
    columns: string[];
    filters: unknown[];
    aggregations: unknown[];
    sortOrder: unknown[];
  }): Promise<{ data: GeneratedTable; status: number; message: string }> {
    return apiClient.post<GeneratedTable>('/reports/generate-table', config);
  }

  async getGeneratedTable(id: string): Promise<{ data: GeneratedTable; status: number; message: string }> {
    return apiClient.get<GeneratedTable>(`/reports/tables/generated/${id}`);
  }

  async updateGeneratedTable(id: string, data: Partial<GeneratedTable>): Promise<{ data: GeneratedTable; status: number; message: string }> {
    return apiClient.patch<GeneratedTable>(`/reports/tables/generated/${id}`, data);
  }

  async deleteGeneratedTable(id: string): Promise<{ message: string }> {
    const response = await apiClient.delete<{ message: string }>(`/reports/tables/generated/${id}`);
    return response.data;
  }

  // Widget operations
  async getWidgets(): Promise<{ data: ChartWidget[]; status: number; message: string }> {
    return apiClient.get<ChartWidget[]>('/reports/widgets');
  }

  async getWidget(id: string): Promise<{ data: ChartWidget; status: number; message: string }> {
    return apiClient.get<ChartWidget>(`/reports/widgets/${id}`);
  }

  async createWidget(data: Omit<ChartWidget, "id" | "createdAt" | "updatedAt" | "createdBy" | "organizationId">): Promise<{ data: ChartWidget; status: number; message: string }> {
    return apiClient.post<ChartWidget>('/reports/widgets', data);
  }

  async updateWidget(id: string, data: Partial<ChartWidget>): Promise<{ data: ChartWidget; status: number; message: string }> {
    return apiClient.patch<ChartWidget>(`/reports/widgets/${id}`, data);
  }

  async deleteWidget(id: string): Promise<{ message: string }> {
    const response = await apiClient.delete<{ message: string }>(`/reports/widgets/${id}`);
    return response.data;
  }

  async duplicateWidget(id: string): Promise<{ data: ChartWidget; status: number; message: string }> {
    return apiClient.post<ChartWidget>(`/reports/widgets/${id}/duplicate`, {});
  }

  // Dashboard operations
  async getDashboards(): Promise<{ data: Dashboard[]; status: number; message: string }> {
    return apiClient.get<Dashboard[]>('/reports/dashboards');
  }

  async getDashboard(id: string): Promise<{ data: Dashboard; status: number; message: string }> {
    return apiClient.get<Dashboard>(`/reports/dashboards/${id}`);
  }

  async createDashboard(data: Omit<Dashboard, "id" | "createdAt" | "updatedAt" | "createdBy" | "organizationId">): Promise<{ data: Dashboard; status: number; message: string }> {
    return apiClient.post<Dashboard>('/reports/dashboards', data);
  }

  async updateDashboard(id: string, data: Partial<Dashboard>): Promise<{ data: Dashboard; status: number; message: string }> {
    return apiClient.patch<Dashboard>(`/reports/dashboards/${id}`, data);
  }

  async deleteDashboard(id: string): Promise<{ message: string }> {
    const response = await apiClient.delete<{ message: string }>(`/reports/dashboards/${id}`);
    return response.data;
  }

  async setDefaultDashboard(id: string): Promise<{ data: Dashboard; status: number; message: string }> {
    return apiClient.post<Dashboard>(`/reports/dashboards/${id}/set-default`, {});
  }

  async duplicateDashboard(id: string): Promise<{ data: Dashboard; status: number; message: string }> {
    return apiClient.post<Dashboard>(`/reports/dashboards/${id}/duplicate`, {});
  }

  // Export operations
  async exportTable(id: string, format: 'csv' | 'excel' | 'pdf'): Promise<{ downloadUrl: string }> {
    const response = await apiClient.post<{ downloadUrl: string }>(`/reports/tables/generated/${id}/export`, { format });
    return response.data;
  }

  async exportDashboard(id: string, format: 'pdf' | 'excel'): Promise<{ downloadUrl: string }> {
    const response = await apiClient.post<{ downloadUrl: string }>(`/reports/dashboards/${id}/export`, { format });
    return response.data;
  }

  // Sharing operations
  async shareDashboard(id: string, shareData: {
    email: string;
    permissions: 'view' | 'edit';
    expiresAt?: Date;
  }): Promise<{ message: string }> {
    const response = await apiClient.post<{ message: string }>(`/reports/dashboards/${id}/share`, shareData);
    return response.data;
  }

  async getSharedDashboards(): Promise<{ data: Dashboard[]; status: number; message: string }> {
    return apiClient.get<Dashboard[]>('/reports/dashboards/shared');
  }

  // Template operations
  async getWidgetTemplates(): Promise<{ data: ChartWidget[]; status: number; message: string }> {
    return apiClient.get<ChartWidget[]>('/reports/widgets/templates');
  }

  async getDashboardTemplates(): Promise<{ data: Dashboard[]; status: number; message: string }> {
    return apiClient.get<Dashboard[]>('/reports/dashboards/templates');
  }

  async createFromTemplate(templateId: string, data: {
    name: string;
    description?: string;
  }): Promise<{ data: Dashboard; status: number; message: string }> {
    return apiClient.post<Dashboard>(`/reports/dashboards/templates/${templateId}/create`, data);
  }
}

export const reportService = new ReportService(); 