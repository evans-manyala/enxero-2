// Unified Documentation Types
// Consolidates all documentation-related types from documentation.ts and documentationEnhanced.ts

// Core Document Types
export interface DocumentationFolder {
  id: string;
  name: string;
  parentId?: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
  isPublic: boolean;
  children?: DocumentationFolder[];
  documentCount?: number;
  description?: string;
  tags?: string[];
  color?: string;
  icon?: string;
}

export interface DocumentationDocument {
  id: string;
  title: string;
  content: string;
  folderId?: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
  isPublic: boolean;
  version: number;
  author?: {
    id: string;
    name: string;
    email: string;
  };
  tags?: string[];
  category?: string;
  status?: 'draft' | 'published' | 'archived';
  priority?: 'low' | 'medium' | 'high';
  estimatedReadTime?: number; // in minutes
  lastViewedAt?: Date;
  viewCount?: number;
  isFavorite?: boolean;
  isPinned?: boolean;
}

// Version Control Types
export interface DocumentVersion {
  id: string;
  documentId: string;
  content: string;
  version: number;
  createdBy: string;
  createdAt: Date;
  changeSummary?: string;
  isMajorVersion: boolean;
  author?: {
    id: string;
    name: string;
    email: string;
  };
  changes?: DocumentChange[];
}

export interface DocumentChange {
  id: string;
  type: 'addition' | 'deletion' | 'modification';
  lineNumber?: number;
  oldContent?: string;
  newContent?: string;
  description?: string;
}

export interface VersionHistory {
  versions: DocumentVersion[];
  currentVersion: number;
  totalVersions: number;
}

// Request/Response Types
export interface CreateDocumentRequest {
  title: string;
  content: string;
  folderId?: string;
  isPublic: boolean;
  tags?: string[];
  category?: string;
  priority?: 'low' | 'medium' | 'high';
}

export interface UpdateDocumentRequest {
  title?: string;
  content?: string;
  folderId?: string;
  isPublic?: boolean;
  tags?: string[];
  category?: string;
  priority?: 'low' | 'medium' | 'high';
  status?: 'draft' | 'published' | 'archived';
}

export interface CreateFolderRequest {
  name: string;
  parentId?: string;
  isPublic: boolean;
  description?: string;
  tags?: string[];
  color?: string;
  icon?: string;
}

export interface UpdateFolderRequest {
  name?: string;
  parentId?: string;
  isPublic?: boolean;
  description?: string;
  tags?: string[];
  color?: string;
  icon?: string;
}

export interface CreateVersionRequest {
  documentId: string;
  content: string;
  changeSummary?: string;
  isMajorVersion?: boolean;
}

// Search and Filter Types
export interface DocumentationSearchParams {
  query?: string;
  folderId?: string;
  isPublic?: boolean;
  createdBy?: string;
  sortBy?: 'title' | 'createdAt' | 'updatedAt' | 'priority' | 'viewCount';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
  tags?: string[];
  category?: string;
  status?: 'draft' | 'published' | 'archived';
  priority?: 'low' | 'medium' | 'high';
  dateRange?: {
    start: Date;
    end: Date;
  };
}

export interface DocumentationFilters {
  tags: string[];
  category: string[];
  status: ('draft' | 'published' | 'archived')[];
  priority: ('low' | 'medium' | 'high')[];
  dateRange?: {
    start: Date;
    end: Date;
  };
  author?: string;
}

// UI State Types
export interface DocumentationUIState {
  viewMode: 'grid' | 'list';
  sortBy: 'title' | 'updatedAt' | 'createdAt' | 'priority' | 'viewCount';
  sortOrder: 'asc' | 'desc';
  filterVisibility: 'all' | 'public' | 'private';
  searchQuery: string;
  selectedDocuments: Set<string>;
  expandedFolders: Set<string>;
  showFolders: boolean;
  showCreateFolderDialog: boolean;
  showCreateDocumentDialog: boolean;
  newFolderName: string;
  newDocumentTitle: string;
  activeFilters: DocumentationFilters;
}

// Analytics Types
export interface DocumentAnalytics {
  documentId: string;
  viewCount: number;
  lastViewedAt?: Date;
  averageReadTime?: number;
  completionRate?: number;
  userEngagement: {
    likes: number;
    shares: number;
    comments: number;
  };
}

export interface FolderAnalytics {
  folderId: string;
  documentCount: number;
  totalViews: number;
  averageViewsPerDocument: number;
  mostViewedDocuments: string[];
  recentActivity: {
    type: 'created' | 'updated' | 'viewed';
    documentId: string;
    timestamp: Date;
  }[];
}

// Export and Bulk Operations
export interface ExportOptions {
  format: 'pdf' | 'docx' | 'html' | 'markdown';
  includeMetadata: boolean;
  includeVersions: boolean;
  includeComments: boolean;
  watermark?: string;
}

export interface BulkActionRequest {
  documentIds: string[];
  action: 'export' | 'share' | 'archive' | 'delete' | 'move' | 'copy';
  options?: {
    targetFolderId?: string;
    exportFormat?: string;
    sharePermissions?: string[];
  };
}

// Notification Types
export interface DocumentationNotification {
  id: string;
  type: 'document_shared' | 'document_updated' | 'comment_added' | 'version_created';
  title: string;
  message: string;
  documentId?: string;
  folderId?: string;
  createdAt: Date;
  isRead: boolean;
  actionUrl?: string;
}

// Permission Types
export interface DocumentPermission {
  userId: string;
  documentId: string;
  permission: 'read' | 'write' | 'admin';
  grantedAt: Date;
  grantedBy: string;
  expiresAt?: Date;
}

export interface FolderPermission {
  userId: string;
  folderId: string;
  permission: 'read' | 'write' | 'admin';
  grantedAt: Date;
  grantedBy: string;
  expiresAt?: Date;
}

// Template Types
export interface DocumentTemplate {
  id: string;
  name: string;
  description: string;
  content: string;
  category: string;
  tags: string[];
  isPublic: boolean;
  createdBy: string;
  createdAt: Date;
  usageCount: number;
}

// Comment Types
export interface DocumentComment {
  id: string;
  documentId: string;
  content: string;
  author: {
    id: string;
    name: string;
    email: string;
  };
  createdAt: Date;
  updatedAt: Date;
  parentCommentId?: string;
  replies?: DocumentComment[];
  isResolved?: boolean;
  resolvedBy?: string;
  resolvedAt?: Date;
}

// Search Result Types
export interface SearchResult {
  documents: DocumentationDocument[];
  folders: DocumentationFolder[];
  totalResults: number;
  searchTime: number;
  suggestions?: string[];
  filters?: {
    tags: string[];
    categories: string[];
    authors: string[];
  };
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
  errors?: string[];
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
} 