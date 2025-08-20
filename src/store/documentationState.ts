import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { persist } from 'zustand/middleware';

export interface DocumentationUIState {
  // UI State
  viewMode: 'grid' | 'list';
  sortBy: 'title' | 'updatedAt' | 'createdAt';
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

  // UI Actions
  setViewMode: (mode: 'grid' | 'list') => void;
  setSortBy: (sortBy: 'title' | 'updatedAt' | 'createdAt') => void;
  setSortOrder: (order: 'asc' | 'desc') => void;
  setFilterVisibility: (visibility: 'all' | 'public' | 'private') => void;
  setSearchQuery: (query: string) => void;
  setSelectedDocuments: (documents: Set<string>) => void;
  toggleDocumentSelection: (documentId: string) => void;
  selectAllDocuments: () => void;
  clearDocumentSelection: () => void;
  setExpandedFolders: (folders: Set<string>) => void;
  toggleFolderExpansion: (folderId: string) => void;
  setShowFolders: (show: boolean) => void;
  setShowCreateFolderDialog: (show: boolean) => void;
  setShowCreateDocumentDialog: (show: boolean) => void;
  setNewFolderName: (name: string) => void;
  setNewDocumentTitle: (title: string) => void;
  resetCreateForms: () => void;
}

export const useDocumentationUIStore = create<DocumentationUIState>()(
  devtools(
    persist(
      (set, get) => ({
        // Initial UI state
        viewMode: 'grid',
        sortBy: 'updatedAt',
        sortOrder: 'desc',
        filterVisibility: 'all',
        searchQuery: '',
        selectedDocuments: new Set(),
        expandedFolders: new Set(),
        showFolders: true,
        showCreateFolderDialog: false,
        showCreateDocumentDialog: false,
        newFolderName: '',
        newDocumentTitle: '',

        // UI Actions
        setViewMode: (mode) => set({ viewMode: mode }),
        setSortBy: (sortBy) => set({ sortBy }),
        setSortOrder: (order) => set({ sortOrder: order }),
        setFilterVisibility: (visibility) => set({ filterVisibility: visibility }),
        setSearchQuery: (query) => set({ searchQuery: query }),
        setSelectedDocuments: (documents) => set({ selectedDocuments: documents }),
        
        toggleDocumentSelection: (documentId) => {
          const { selectedDocuments } = get();
          const newSelected = new Set(selectedDocuments);
          if (newSelected.has(documentId)) {
            newSelected.delete(documentId);
          } else {
            newSelected.add(documentId);
          }
          set({ selectedDocuments: newSelected });
        },

        selectAllDocuments: () => {
          // This will be called with the current filtered documents
          // Implementation will be handled in the component
        },

        clearDocumentSelection: () => set({ selectedDocuments: new Set() }),

        setExpandedFolders: (folders) => set({ expandedFolders: folders }),
        
        toggleFolderExpansion: (folderId) => {
          const { expandedFolders } = get();
          const newExpanded = new Set(expandedFolders);
          if (newExpanded.has(folderId)) {
            newExpanded.delete(folderId);
          } else {
            newExpanded.add(folderId);
          }
          set({ expandedFolders: newExpanded });
        },

        setShowFolders: (show) => set({ showFolders: show }),
        setShowCreateFolderDialog: (show) => set({ showCreateFolderDialog: show }),
        setShowCreateDocumentDialog: (show) => set({ showCreateDocumentDialog: show }),
        setNewFolderName: (name) => set({ newFolderName: name }),
        setNewDocumentTitle: (title) => set({ newDocumentTitle: title }),

        resetCreateForms: () => set({
          newFolderName: '',
          newDocumentTitle: '',
          showCreateFolderDialog: false,
          showCreateDocumentDialog: false
        }),
      }),
      {
        name: 'documentation-ui-store',
        partialize: (state) => ({
          viewMode: state.viewMode,
          sortBy: state.sortBy,
          sortOrder: state.sortOrder,
          filterVisibility: state.filterVisibility,
          showFolders: state.showFolders,
          expandedFolders: state.expandedFolders,
        }),
      }
    ),
    {
      name: 'documentation-ui-store',
    }
  )
); 