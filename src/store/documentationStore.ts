import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import {
  DocumentationFolder,
  DocumentationDocument,
  CreateDocumentRequest,
  CreateFolderRequest,
  DocumentationSearchParams
} from '@/types/documentation/unifiedDocumentation';
import { unifiedDocumentationService } from '@/services/documentation/unifiedDocumentationService';

interface DocumentationState {
  // State
  folders: DocumentationFolder[];
  documents: DocumentationDocument[];
  currentFolder: DocumentationFolder | null;
  currentDocument: DocumentationDocument | null;
  isLoading: boolean;
  error: string | null;
  searchParams: DocumentationSearchParams;

  // Actions
  setFolders: (folders: DocumentationFolder[]) => void;
  setDocuments: (documents: DocumentationDocument[]) => void;
  setCurrentFolder: (folder: DocumentationFolder | null) => void;
  setCurrentDocument: (document: DocumentationDocument | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setSearchParams: (params: DocumentationSearchParams) => void;

  // API Actions
  fetchFolders: (params?: DocumentationSearchParams) => Promise<void>;
  fetchDocuments: (params?: DocumentationSearchParams) => Promise<void>;
  createFolder: (data: CreateFolderRequest) => Promise<void>;
  createDocument: (data: CreateDocumentRequest) => Promise<void>;
  updateDocument: (id: string, data: Partial<CreateDocumentRequest>) => Promise<void>;
  deleteDocument: (id: string) => Promise<void>;
  deleteFolder: (id: string) => Promise<void>;
  searchDocuments: (query: string) => Promise<void>;
}

export const useDocumentationStore = create<DocumentationState>()(
  devtools(
    (set, get) => ({
      // Initial state
      folders: [],
      documents: [],
      currentFolder: null,
      currentDocument: null,
      isLoading: false,
      error: null,
      searchParams: {},

      // State setters
      setFolders: (folders) => set({ folders }),
      setDocuments: (documents) => set({ documents }),
      setCurrentFolder: (folder) => set({ currentFolder: folder }),
      setCurrentDocument: (document) => set({ currentDocument: document }),
      setLoading: (loading) => set({ isLoading: loading }),
      setError: (error) => set({ error }),
      setSearchParams: (params) => set({ searchParams: params }),

      // API Actions
      fetchFolders: async (params) => {
        try {
          set({ isLoading: true, error: null });
          const folders = await unifiedDocumentationService.getFolders(params);
          set({ folders, isLoading: false });
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to fetch folders',
            isLoading: false 
          });
        }
      },

      fetchDocuments: async (params) => {
        try {
          set({ isLoading: true, error: null });
          const documents = await unifiedDocumentationService.getDocuments(params);
          set({ documents, isLoading: false });
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to fetch documents',
            isLoading: false 
          });
        }
      },

      createFolder: async (data) => {
        try {
          set({ isLoading: true, error: null });
          const newFolder = await unifiedDocumentationService.createFolder(data);
          const { folders } = get();
          set({ folders: [...folders, newFolder], isLoading: false });
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to create folder',
            isLoading: false 
          });
        }
      },

      createDocument: async (data) => {
        try {
          set({ isLoading: true, error: null });
          const newDocument = await unifiedDocumentationService.createDocument(data);
          const { documents } = get();
          set({ documents: [...documents, newDocument], isLoading: false });
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to create document',
            isLoading: false 
          });
        }
      },

      updateDocument: async (id, data) => {
        try {
          set({ isLoading: true, error: null });
          const updatedDocument = await unifiedDocumentationService.updateDocument(id, data);
          const { documents } = get();
          const updatedDocuments = documents.map(doc => 
            doc.id === id ? updatedDocument : doc
          );
          set({ documents: updatedDocuments, isLoading: false });
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to update document',
            isLoading: false 
          });
        }
      },

      deleteDocument: async (id) => {
        try {
          set({ isLoading: true, error: null });
          await unifiedDocumentationService.deleteDocument(id);
          const { documents } = get();
          const filteredDocuments = documents.filter(doc => doc.id !== id);
          set({ documents: filteredDocuments, isLoading: false });
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to delete document',
            isLoading: false 
          });
        }
      },

      deleteFolder: async (id) => {
        try {
          set({ isLoading: true, error: null });
          await unifiedDocumentationService.deleteFolder(id);
          const { folders } = get();
          const filteredFolders = folders.filter(folder => folder.id !== id);
          set({ folders: filteredFolders, isLoading: false });
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to delete folder',
            isLoading: false 
          });
        }
      },

      searchDocuments: async (query) => {
        try {
          set({ isLoading: true, error: null });
          const searchResult = await unifiedDocumentationService.searchDocuments(query);
          set({ documents: searchResult.documents, isLoading: false });
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to search documents',
            isLoading: false 
          });
        }
      },
    }),
    {
      name: 'documentation-store',
    }
  )
); 