import { format, formatDistanceToNow, parseISO } from 'date-fns';
import { DocumentationDocument, DocumentationFolder } from '@/types/documentation/unifiedDocumentation';

// Date and Time Utilities
export const formatDate = (date: Date | string, formatStr: string = 'MMM d, yyyy'): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, formatStr);
};

export const getTimeAgo = (date: Date | string): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return formatDistanceToNow(dateObj, { addSuffix: true });
};

export const getReadTime = (content: string): number => {
  const wordsPerMinute = 200;
  const wordCount = content.split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
};

// Document Utilities
export const getDocumentIcon = (document: DocumentationDocument): string => {
  // You can add logic here to determine icon based on document type
  const extension = document.title.split('.').pop()?.toLowerCase();
  
  switch (extension) {
    case 'pdf':
      return '📄';
    case 'doc':
    case 'docx':
      return '📝';
    case 'xls':
    case 'xlsx':
      return '📊';
    case 'ppt':
    case 'pptx':
      return '📈';
    case 'txt':
      return '📄';
    default:
      return '📄';
  }
};

export const getDocumentStatusColor = (status?: string): string => {
  switch (status) {
    case 'draft':
      return 'text-yellow-600 bg-yellow-100';
    case 'published':
      return 'text-green-600 bg-green-100';
    case 'archived':
      return 'text-gray-600 bg-gray-100';
    default:
      return 'text-blue-600 bg-blue-100';
  }
};

export const getPriorityColor = (priority?: string): string => {
  switch (priority) {
    case 'high':
      return 'text-red-600 bg-red-100';
    case 'medium':
      return 'text-yellow-600 bg-yellow-100';
    case 'low':
      return 'text-green-600 bg-green-100';
    default:
      return 'text-gray-600 bg-gray-100';
  }
};

// Folder Utilities
export const getFolderIcon = (folder: DocumentationFolder): string => {
  if (folder.icon) return folder.icon;
  
  // Default folder icon based on name or content
  const name = folder.name.toLowerCase();
  if (name.includes('important') || name.includes('urgent')) return '📁';
  if (name.includes('archive') || name.includes('old')) return '📦';
  if (name.includes('draft') || name.includes('temp')) return '📋';
  return '📁';
};

export const getFolderColor = (folder: DocumentationFolder): string => {
  if (folder.color) return folder.color;
  
  // Generate color based on folder name
  const colors = [
    'bg-blue-100 text-blue-800',
    'bg-green-100 text-green-800',
    'bg-purple-100 text-purple-800',
    'bg-orange-100 text-orange-800',
    'bg-pink-100 text-pink-800',
    'bg-indigo-100 text-indigo-800',
  ];
  
  const index = folder.name.length % colors.length;
  return colors[index];
};

// Search and Filter Utilities
export const searchDocuments = (
  documents: DocumentationDocument[],
  query: string
): DocumentationDocument[] => {
  if (!query.trim()) return documents;
  
  const searchTerm = query.toLowerCase();
  return documents.filter(doc => 
    doc.title.toLowerCase().includes(searchTerm) ||
    doc.content.toLowerCase().includes(searchTerm) ||
    doc.tags?.some(tag => tag.toLowerCase().includes(searchTerm)) ||
    doc.category?.toLowerCase().includes(searchTerm)
  );
};

export const filterDocuments = (
  documents: DocumentationDocument[],
  filters: {
    visibility?: 'all' | 'public' | 'private';
    status?: string[];
    priority?: string[];
    tags?: string[];
    category?: string[];
  }
): DocumentationDocument[] => {
  return documents.filter(doc => {
    // Visibility filter
    if (filters.visibility && filters.visibility !== 'all') {
      if (filters.visibility === 'public' && !doc.isPublic) return false;
      if (filters.visibility === 'private' && doc.isPublic) return false;
    }
    
    // Status filter
    if (filters.status && filters.status.length > 0) {
      if (!doc.status || !filters.status.includes(doc.status)) return false;
    }
    
    // Priority filter
    if (filters.priority && filters.priority.length > 0) {
      if (!doc.priority || !filters.priority.includes(doc.priority)) return false;
    }
    
    // Tags filter
    if (filters.tags && filters.tags.length > 0) {
      if (!doc.tags || !filters.tags.some(tag => doc.tags!.includes(tag))) return false;
    }
    
    // Category filter
    if (filters.category && filters.category.length > 0) {
      if (!doc.category || !filters.category.includes(doc.category)) return false;
    }
    
    return true;
  });
};

export const sortDocuments = (
  documents: DocumentationDocument[],
  sortBy: string,
  sortOrder: 'asc' | 'desc'
): DocumentationDocument[] => {
  return [...documents].sort((a, b) => {
    let comparison = 0;
    
    switch (sortBy) {
      case 'title':
        comparison = a.title.localeCompare(b.title);
        break;
      case 'createdAt':
        comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        break;
      case 'updatedAt':
        comparison = new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime();
        break;
      case 'priority':
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        comparison = (priorityOrder[a.priority as keyof typeof priorityOrder] || 0) - 
                    (priorityOrder[b.priority as keyof typeof priorityOrder] || 0);
        break;
      case 'viewCount':
        comparison = (a.viewCount || 0) - (b.viewCount || 0);
        break;
      default:
        comparison = 0;
    }
    
    return sortOrder === 'asc' ? comparison : -comparison;
  });
};

// Tree Structure Utilities
export const buildFolderTree = (folders: DocumentationFolder[]): DocumentationFolder[] => {
  const folderMap = new Map<string, DocumentationFolder>();
  const rootFolders: DocumentationFolder[] = [];
  
  // Create a map of all folders
  folders.forEach(folder => {
    folderMap.set(folder.id, { ...folder, children: [] });
  });
  
  // Build the tree structure
  folders.forEach(folder => {
    const folderWithChildren = folderMap.get(folder.id)!;
    
    if (folder.parentId) {
      const parent = folderMap.get(folder.parentId);
      if (parent) {
        parent.children = parent.children || [];
        parent.children.push(folderWithChildren);
      }
    } else {
      rootFolders.push(folderWithChildren);
    }
  });
  
  return rootFolders;
};

export const flattenFolderTree = (folders: DocumentationFolder[]): (DocumentationFolder & { level: number })[] => {
  const result: (DocumentationFolder & { level: number })[] = [];
  
  const flatten = (folderList: DocumentationFolder[], level: number = 0) => {
    folderList.forEach(folder => {
      result.push({ ...folder, level });
      if (folder.children && folder.children.length > 0) {
        flatten(folder.children, level + 1);
      }
    });
  };
  
  flatten(folders);
  return result;
};

// Export Utilities
export const generateDocumentExportName = (document: DocumentationDocument, formatStr: string): string => {
  const timestamp = format(new Date(), 'yyyy-MM-dd-HH-mm');
  const sanitizedName = document.title.replace(/[^a-zA-Z0-9]/g, '_');
  return `${sanitizedName}_${timestamp}.${formatStr}`;
};

export const generateBulkExportName = (formatStr: string): string => {
  const timestamp = format(new Date(), 'yyyy-MM-dd-HH-mm');
  return `documents_export_${timestamp}.${formatStr}`;
};

// Validation Utilities
export const validateDocumentTitle = (title: string): { isValid: boolean; error?: string } => {
  if (!title.trim()) {
    return { isValid: false, error: 'Document title is required' };
  }
  
  if (title.length > 255) {
    return { isValid: false, error: 'Document title must be less than 255 characters' };
  }
  
  return { isValid: true };
};

export const validateFolderName = (name: string): { isValid: boolean; error?: string } => {
  if (!name.trim()) {
    return { isValid: false, error: 'Folder name is required' };
  }
  
  if (name.length > 100) {
    return { isValid: false, error: 'Folder name must be less than 100 characters' };
  }
  
  // Check for invalid characters
  const invalidChars = /[<>:"/\\|?*]/;
  if (invalidChars.test(name)) {
    return { isValid: false, error: 'Folder name contains invalid characters' };
  }
  
  return { isValid: true };
};

// Analytics Utilities
export const calculateDocumentStats = (documents: DocumentationDocument[]) => {
  const total = documents.length;
  const publicDocs = documents.filter(doc => doc.isPublic).length;
  const privateDocs = total - publicDocs;
  const drafts = documents.filter(doc => doc.status === 'draft').length;
  const published = documents.filter(doc => doc.status === 'published').length;
  const archived = documents.filter(doc => doc.status === 'archived').length;
  
  const totalViews = documents.reduce((sum, doc) => sum + (doc.viewCount || 0), 0);
  const avgViews = total > 0 ? Math.round(totalViews / total) : 0;
  
  return {
    total,
    public: publicDocs,
    private: privateDocs,
    drafts,
    published,
    archived,
    totalViews,
    avgViews,
  };
};

// Permission Utilities
export const canEditDocument = (document: DocumentationDocument, userId: string): boolean => {
  return document.createdBy === userId;
};

export const canDeleteDocument = (document: DocumentationDocument, userId: string): boolean => {
  return document.createdBy === userId;
};

export const canShareDocument = (document: DocumentationDocument, userId: string): boolean => {
  return document.createdBy === userId || document.isPublic;
};

// UI Utilities
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

export const generateDocumentPreview = (content: string, maxLength: number = 150): string => {
  // Remove HTML tags and get plain text
  const plainText = content.replace(/<[^>]*>/g, '');
  return truncateText(plainText, maxLength);
};

export const getDocumentSize = (content: string): string => {
  const bytes = new Blob([content]).size;
  const kb = bytes / 1024;
  
  if (kb < 1024) {
    return `${Math.round(kb)} KB`;
  } else {
    const mb = kb / 1024;
    return `${mb.toFixed(1)} MB`;
  }
};

// Keyboard Shortcuts
export const isKeyboardShortcut = (event: KeyboardEvent, shortcut: string): boolean => {
  const keys = shortcut.toLowerCase().split('+');
  const pressedKeys: string[] = [];
  
  if (event.ctrlKey || event.metaKey) pressedKeys.push('ctrl');
  if (event.shiftKey) pressedKeys.push('shift');
  if (event.altKey) pressedKeys.push('alt');
  
  const key = event.key.toLowerCase();
  if (key !== 'control' && key !== 'shift' && key !== 'alt') {
    pressedKeys.push(key);
  }
  
  return keys.every(key => pressedKeys.includes(key));
};

// Local Storage Utilities
export const saveToLocalStorage = (key: string, value: unknown): void => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Failed to save to localStorage:', error);
  }
};

export const loadFromLocalStorage = <T>(key: string, defaultValue: T): T => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error('Failed to load from localStorage:', error);
    return defaultValue;
  }
};

// Debounce Utility
export const debounce = <T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}; 