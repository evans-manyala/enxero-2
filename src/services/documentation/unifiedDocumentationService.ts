import {
  DocumentationFolder,
  DocumentationDocument,
  DocumentVersion,
  CreateDocumentRequest,
  UpdateDocumentRequest,
  CreateFolderRequest,
  UpdateFolderRequest,
  DocumentationSearchParams,
  SearchResult,
  CreateVersionRequest,
  BulkActionRequest,
  ExportOptions,
  DocumentAnalytics,
  FolderAnalytics,
  DocumentTemplate,
  DocumentComment,
  ApiResponse
} from '@/types/documentation/unifiedDocumentation';
import { apiClient } from '../api/client';

export class UnifiedDocumentationService {
  private static instance: UnifiedDocumentationService;
  private baseUrl: string;

  private constructor() {
    this.baseUrl = '/api/documentation';
  }

  public static getInstance(): UnifiedDocumentationService {
    if (!UnifiedDocumentationService.instance) {
      UnifiedDocumentationService.instance = new UnifiedDocumentationService();
    }
    return UnifiedDocumentationService.instance;
  }

  // ============================================================================
  // FOLDER OPERATIONS
  // ============================================================================

  async getFolders(params?: DocumentationSearchParams): Promise<DocumentationFolder[]> {
    try {
      const queryParams = new URLSearchParams();
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined && value !== null) {
            queryParams.append(key, String(value));
          }
        });
      }

      const response = await apiClient.get<DocumentationFolder[]>(`${this.baseUrl}/folders?${queryParams}`);
      return response.data;
    } catch (error) {
      console.error('Failed to get folders:', error);
      throw error;
    }
  }

  async getFolderById(id: string): Promise<DocumentationFolder> {
    try {
      const response = await apiClient.get<DocumentationFolder>(`${this.baseUrl}/folders/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Failed to get folder ${id}:`, error);
      throw error;
    }
  }

  async createFolder(data: CreateFolderRequest): Promise<DocumentationFolder> {
    try {
      const response = await apiClient.post<DocumentationFolder>(`${this.baseUrl}/folders`, data);
      return response.data;
    } catch (error) {
      console.error('Failed to create folder:', error);
      throw error;
    }
  }

  async updateFolder(id: string, data: UpdateFolderRequest): Promise<DocumentationFolder> {
    try {
      const response = await apiClient.put<DocumentationFolder>(`${this.baseUrl}/folders/${id}`, data);
      return response.data;
    } catch (error) {
      console.error(`Failed to update folder ${id}:`, error);
      throw error;
    }
  }

  async deleteFolder(id: string): Promise<void> {
    try {
      await apiClient.delete(`${this.baseUrl}/folders/${id}`);
    } catch (error) {
      console.error(`Failed to delete folder ${id}:`, error);
      throw error;
    }
  }

  async getFolderAnalytics(id: string): Promise<FolderAnalytics> {
    try {
      const response = await apiClient.get<FolderAnalytics>(`${this.baseUrl}/folders/${id}/analytics`);
      return response.data;
    } catch (error) {
      console.error(`Failed to get folder analytics ${id}:`, error);
      throw error;
    }
  }

  // ============================================================================
  // DOCUMENT OPERATIONS
  // ============================================================================

  async getDocuments(params?: DocumentationSearchParams): Promise<DocumentationDocument[]> {
    try {
      const queryParams = new URLSearchParams();
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined && value !== null) {
            queryParams.append(key, String(value));
          }
        });
      }

      const response = await apiClient.get<DocumentationDocument[]>(`${this.baseUrl}/documents?${queryParams}`);
      return response.data;
    } catch (error) {
      console.error('Failed to get documents:', error);
      throw error;
    }
  }

  async getDocumentById(id: string): Promise<DocumentationDocument> {
    try {
      const response = await apiClient.get<DocumentationDocument>(`${this.baseUrl}/documents/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Failed to get document ${id}:`, error);
      throw error;
    }
  }

  async createDocument(data: CreateDocumentRequest): Promise<DocumentationDocument> {
    try {
      const response = await apiClient.post<DocumentationDocument>(`${this.baseUrl}/documents`, data);
      return response.data;
    } catch (error) {
      console.error('Failed to create document:', error);
      throw error;
    }
  }

  async updateDocument(id: string, data: UpdateDocumentRequest): Promise<DocumentationDocument> {
    try {
      const response = await apiClient.put<DocumentationDocument>(`${this.baseUrl}/documents/${id}`, data);
      return response.data;
    } catch (error) {
      console.error(`Failed to update document ${id}:`, error);
      throw error;
    }
  }

  async deleteDocument(id: string): Promise<void> {
    try {
      await apiClient.delete(`${this.baseUrl}/documents/${id}`);
    } catch (error) {
      console.error(`Failed to delete document ${id}:`, error);
      throw error;
    }
  }

  async getDocumentAnalytics(id: string): Promise<DocumentAnalytics> {
    try {
      const response = await apiClient.get<DocumentAnalytics>(`${this.baseUrl}/documents/${id}/analytics`);
      return response.data;
    } catch (error) {
      console.error(`Failed to get document analytics ${id}:`, error);
      throw error;
    }
  }

  // ============================================================================
  // VERSION CONTROL
  // ============================================================================

  async getDocumentVersions(documentId: string): Promise<DocumentVersion[]> {
    try {
      const response = await apiClient.get<DocumentVersion[]>(`${this.baseUrl}/documents/${documentId}/versions`);
      return response.data;
    } catch (error) {
      console.error(`Failed to get document versions ${documentId}:`, error);
      throw error;
    }
  }

  async createVersion(data: CreateVersionRequest): Promise<DocumentVersion> {
    try {
      const response = await apiClient.post<DocumentVersion>(`${this.baseUrl}/documents/${data.documentId}/versions`, data);
      return response.data;
    } catch (error) {
      console.error('Failed to create version:', error);
      throw error;
    }
  }

  async getVersion(documentId: string, versionNumber: number): Promise<DocumentVersion> {
    try {
      const response = await apiClient.get<DocumentVersion>(`${this.baseUrl}/documents/${documentId}/versions/${versionNumber}`);
      return response.data;
    } catch (error) {
      console.error(`Failed to get version ${versionNumber} for document ${documentId}:`, error);
      throw error;
    }
  }

  async revertToVersion(documentId: string, versionNumber: number): Promise<DocumentationDocument> {
    try {
      const response = await apiClient.post<DocumentationDocument>(`${this.baseUrl}/documents/${documentId}/versions/${versionNumber}/revert`, {});
      return response.data;
    } catch (error) {
      console.error(`Failed to revert document ${documentId} to version ${versionNumber}:`, error);
      throw error;
    }
  }

  // ============================================================================
  // SEARCH OPERATIONS
  // ============================================================================

  async searchDocuments(query: string, params?: DocumentationSearchParams): Promise<SearchResult> {
    try {
      const searchParams = new URLSearchParams({ query });
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined && value !== null) {
            searchParams.append(key, String(value));
          }
        });
      }

      const response = await apiClient.get<SearchResult>(`${this.baseUrl}/search?${searchParams}`);
      return response.data;
    } catch (error) {
      console.error('Failed to search documents:', error);
      throw error;
    }
  }

  async getSearchSuggestions(query: string): Promise<string[]> {
    try {
      const response = await apiClient.get<string[]>(`${this.baseUrl}/search/suggestions?query=${encodeURIComponent(query)}`);
      return response.data;
    } catch (error) {
      console.error('Failed to get search suggestions:', error);
      throw error;
    }
  }

  // ============================================================================
  // BULK OPERATIONS
  // ============================================================================

  async bulkAction(request: BulkActionRequest): Promise<ApiResponse<unknown>> {
    try {
      const response = await apiClient.post<ApiResponse<unknown>>(`${this.baseUrl}/bulk`, request);
      return response.data;
    } catch (error) {
      console.error('Failed to perform bulk action:', error);
      throw error;
    }
  }

  // ============================================================================
  // EXPORT OPERATIONS
  // ============================================================================

  async exportDocument(id: string, options: ExportOptions): Promise<Blob> {
    try {
      const queryParams = new URLSearchParams();
      Object.entries(options).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          queryParams.append(key, String(value));
        }
      });

      const response = await apiClient.get(`${this.baseUrl}/documents/${id}/export?${queryParams}`);
      return response.data as Blob;
    } catch (error) {
      console.error(`Failed to export document ${id}:`, error);
      throw error;
    }
  }

  async exportMultipleDocuments(ids: string[], options: ExportOptions): Promise<Blob> {
    try {
      const queryParams = new URLSearchParams();
      Object.entries(options).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          queryParams.append(key, String(value));
        }
      });

      const response = await apiClient.post(`${this.baseUrl}/documents/export?${queryParams}`, { ids });
      return response.data as Blob;
    } catch (error) {
      console.error('Failed to export multiple documents:', error);
      throw error;
    }
  }

  // ============================================================================
  // TEMPLATE OPERATIONS
  // ============================================================================

  async getTemplates(): Promise<DocumentTemplate[]> {
    try {
      const response = await apiClient.get<DocumentTemplate[]>(`${this.baseUrl}/templates`);
      return response.data;
    } catch (error) {
      console.error('Failed to get templates:', error);
      throw error;
    }
  }

  async getTemplate(id: string): Promise<DocumentTemplate> {
    try {
      const response = await apiClient.get<DocumentTemplate>(`${this.baseUrl}/templates/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Failed to get template ${id}:`, error);
      throw error;
    }
  }

  async createTemplate(data: Partial<DocumentTemplate>): Promise<DocumentTemplate> {
    try {
      const response = await apiClient.post<DocumentTemplate>(`${this.baseUrl}/templates`, data);
      return response.data;
    } catch (error) {
      console.error('Failed to create template:', error);
      throw error;
    }
  }

  async createDocumentFromTemplate(templateId: string, data: Partial<CreateDocumentRequest>): Promise<DocumentationDocument> {
    try {
      const response = await apiClient.post<DocumentationDocument>(`${this.baseUrl}/templates/${templateId}/create-document`, data);
      return response.data;
    } catch (error) {
      console.error(`Failed to create document from template ${templateId}:`, error);
      throw error;
    }
  }

  // ============================================================================
  // COMMENT OPERATIONS
  // ============================================================================

  async getDocumentComments(documentId: string): Promise<DocumentComment[]> {
    try {
      const response = await apiClient.get<DocumentComment[]>(`${this.baseUrl}/documents/${documentId}/comments`);
      return response.data;
    } catch (error) {
      console.error(`Failed to get comments for document ${documentId}:`, error);
      throw error;
    }
  }

  async addComment(documentId: string, content: string, parentCommentId?: string): Promise<DocumentComment> {
    try {
      const response = await apiClient.post<DocumentComment>(`${this.baseUrl}/documents/${documentId}/comments`, {
        content,
        parentCommentId
      });
      return response.data;
    } catch (error) {
      console.error(`Failed to add comment to document ${documentId}:`, error);
      throw error;
    }
  }

  async updateComment(commentId: string, content: string): Promise<DocumentComment> {
    try {
      const response = await apiClient.put<DocumentComment>(`${this.baseUrl}/comments/${commentId}`, { content });
      return response.data;
    } catch (error) {
      console.error(`Failed to update comment ${commentId}:`, error);
      throw error;
    }
  }

  async deleteComment(commentId: string): Promise<void> {
    try {
      await apiClient.delete(`${this.baseUrl}/comments/${commentId}`);
    } catch (error) {
      console.error(`Failed to delete comment ${commentId}:`, error);
      throw error;
    }
  }

  async resolveComment(commentId: string): Promise<DocumentComment> {
    try {
      const response = await apiClient.patch<DocumentComment>(`${this.baseUrl}/comments/${commentId}/resolve`, {});
      return response.data;
    } catch (error) {
      console.error(`Failed to resolve comment ${commentId}:`, error);
      throw error;
    }
  }

  // ============================================================================
  // BATCH ANALYTICS
  // ============================================================================

  async getDocumentAnalyticsBatch(ids: string[]): Promise<DocumentAnalytics[]> {
    try {
      const response = await apiClient.post<DocumentAnalytics[]>(`${this.baseUrl}/documents/analytics/batch`, { ids });
      return response.data;
    } catch (error) {
      console.error('Failed to get batch document analytics:', error);
      throw error;
    }
  }

  async getFolderAnalyticsBatch(ids: string[]): Promise<FolderAnalytics[]> {
    try {
      const response = await apiClient.post<FolderAnalytics[]>(`${this.baseUrl}/folders/analytics/batch`, { ids });
      return response.data;
    } catch (error) {
      console.error('Failed to get batch folder analytics:', error);
      throw error;
    }
  }

  // ============================================================================
  // PERMISSION OPERATIONS
  // ============================================================================

  async getDocumentPermissions(documentId: string): Promise<unknown[]> {
    try {
      const response = await apiClient.get<unknown[]>(`${this.baseUrl}/documents/${documentId}/permissions`);
      return response.data;
    } catch (error) {
      console.error(`Failed to get permissions for document ${documentId}:`, error);
      throw error;
    }
  }

  async grantDocumentPermission(documentId: string, userId: string, permission: string): Promise<unknown> {
    try {
      const response = await apiClient.post<unknown>(`${this.baseUrl}/documents/${documentId}/permissions`, {
        userId,
        permission
      });
      return response.data;
    } catch (error) {
      console.error(`Failed to grant permission for document ${documentId}:`, error);
      throw error;
    }
  }

  async revokeDocumentPermission(documentId: string, userId: string): Promise<void> {
    try {
      await apiClient.delete(`${this.baseUrl}/documents/${documentId}/permissions/${userId}`);
    } catch (error) {
      console.error(`Failed to revoke permission for document ${documentId}:`, error);
      throw error;
    }
  }

  // ============================================================================
  // DOCUMENT INTERACTIONS
  // ============================================================================

  async markDocumentAsViewed(documentId: string): Promise<void> {
    try {
      await apiClient.post(`${this.baseUrl}/documents/${documentId}/view`, {});
    } catch (error) {
      console.error(`Failed to mark document ${documentId} as viewed:`, error);
      throw error;
    }
  }

  async toggleDocumentFavorite(documentId: string): Promise<DocumentationDocument> {
    try {
      const response = await apiClient.post<DocumentationDocument>(`${this.baseUrl}/documents/${documentId}/favorite`, {});
      return response.data;
    } catch (error) {
      console.error(`Failed to toggle favorite for document ${documentId}:`, error);
      throw error;
    }
  }

  async pinDocument(documentId: string): Promise<DocumentationDocument> {
    try {
      const response = await apiClient.post<DocumentationDocument>(`${this.baseUrl}/documents/${documentId}/pin`, {});
      return response.data;
    } catch (error) {
      console.error(`Failed to pin document ${documentId}:`, error);
      throw error;
    }
  }

  async unpinDocument(documentId: string): Promise<DocumentationDocument> {
    try {
      const response = await apiClient.delete<DocumentationDocument>(`${this.baseUrl}/documents/${documentId}/pin`);
      return response.data;
    } catch (error) {
      console.error(`Failed to unpin document ${documentId}:`, error);
      throw error;
    }
  }

  // ============================================================================
  // LEGACY COMPATIBILITY METHODS
  // ============================================================================

  // For backward compatibility with the original documentationService
  static async getPublicDocuments(): Promise<DocumentationDocument[]> {
    const instance = UnifiedDocumentationService.getInstance();
    return instance.getDocuments({ isPublic: true });
  }

  static async restoreDocumentVersion(documentId: string, versionId: string): Promise<DocumentationDocument> {
    const instance = UnifiedDocumentationService.getInstance();
    const versionNumber = parseInt(versionId, 10);
    return instance.revertToVersion(documentId, versionNumber);
  }
}

// Export singleton instance
export const unifiedDocumentationService = UnifiedDocumentationService.getInstance(); 