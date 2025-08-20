// Unified Documentation Slice
// Consolidates documentation-related state management patterns

import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';
import { 
  DocumentationFolder, 
  DocumentationDocument, 
  CreateDocumentRequest, 
  CreateFolderRequest, 
  DocumentationSearchParams 
} from '@/types/documentation/unifiedDocumentation';

// ============================================================================
// ASYNC THUNKS
// ============================================================================

export const fetchDocumentationFolders = createAsyncThunk(
  'documentation/fetchFolders',
  async (params: DocumentationSearchParams | undefined, { rejectWithValue }) => {
    try {
      // TODO: Replace with actual API call
      const queryString = params ? `?${new URLSearchParams(params as Record<string, string>).toString()}` : '';
      const response = await fetch(`/api/documentation/folders${queryString}`);
      const data = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to fetch folders');
    }
  }
);

export const fetchDocumentationDocuments = createAsyncThunk(
  'documentation/fetchDocuments',
  async (params: DocumentationSearchParams | undefined, { rejectWithValue }) => {
    try {
      // TODO: Replace with actual API call
      const queryString = params ? `?${new URLSearchParams(params as Record<string, string>).toString()}` : '';
      const response = await fetch(`/api/documentation/documents${queryString}`);
      const data = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to fetch documents');
    }
  }
);

export const createDocumentationFolder = createAsyncThunk(
  'documentation/createFolder',
  async (data: CreateFolderRequest, { rejectWithValue }) => {
    try {
      // TODO: Replace with actual API call
      const response = await fetch('/api/documentation/folders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      return result;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to create folder');
    }
  }
);

export const createDocumentationDocument = createAsyncThunk(
  'documentation/createDocument',
  async (data: CreateDocumentRequest, { rejectWithValue }) => {
    try {
      // TODO: Replace with actual API call
      const response = await fetch('/api/documentation/documents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      return result;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to create document');
    }
  }
);

export const updateDocumentationDocument = createAsyncThunk(
  'documentation/updateDocument',
  async ({ id, data }: { id: string; data: Partial<CreateDocumentRequest> }, { rejectWithValue }) => {
    try {
      // TODO: Replace with actual API call
      const response = await fetch(`/api/documentation/documents/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      return result;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to update document');
    }
  }
);

export const deleteDocumentationDocument = createAsyncThunk(
  'documentation/deleteDocument',
  async (id: string, { rejectWithValue }) => {
    try {
      // TODO: Replace with actual API call
      await fetch(`/api/documentation/documents/${id}`, {
        method: 'DELETE',
      });
      return id;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to delete document');
    }
  }
);

export const deleteDocumentationFolder = createAsyncThunk(
  'documentation/deleteFolder',
  async (id: string, { rejectWithValue }) => {
    try {
      // TODO: Replace with actual API call
      await fetch(`/api/documentation/folders/${id}`, {
        method: 'DELETE',
      });
      return id;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to delete folder');
    }
  }
);

export const searchDocumentation = createAsyncThunk(
  'documentation/search',
  async (query: string, { rejectWithValue }) => {
    try {
      // TODO: Replace with actual API call
      const response = await fetch(`/api/documentation/search?q=${encodeURIComponent(query)}`);
      const data = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to search documentation');
    }
  }
);

// ============================================================================
// STATE INTERFACE
// ============================================================================

interface DocumentationState {
  folders: DocumentationFolder[];
  documents: DocumentationDocument[];
  currentFolder: DocumentationFolder | null;
  currentDocument: DocumentationDocument | null;
  isLoading: boolean;
  error: string | null;
  searchParams: DocumentationSearchParams;
  searchResults: DocumentationDocument[];
  isSearching: boolean;
}

// ============================================================================
// INITIAL STATE
// ============================================================================

const initialState: DocumentationState = {
  folders: [],
  documents: [],
  currentFolder: null,
  currentDocument: null,
  isLoading: false,
  error: null,
  searchParams: {
    query: '',
    folderId: '',
    tags: [],
    status: undefined,
    sortBy: 'createdAt',
    sortOrder: 'desc',
  },
  searchResults: [],
  isSearching: false,
};

// ============================================================================
// SLICE DEFINITION
// ============================================================================

export const unifiedDocumentationSlice = createSlice({
  name: 'documentation',
  initialState,
  reducers: {
    // Basic state setters
    setFolders: (state, action: PayloadAction<DocumentationFolder[]>) => {
      state.folders = action.payload;
    },
    setDocuments: (state, action: PayloadAction<DocumentationDocument[]>) => {
      state.documents = action.payload;
    },
    setCurrentFolder: (state, action: PayloadAction<DocumentationFolder | null>) => {
      state.currentFolder = action.payload;
    },
    setCurrentDocument: (state, action: PayloadAction<DocumentationDocument | null>) => {
      state.currentDocument = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setSearchParams: (state, action: PayloadAction<DocumentationSearchParams>) => {
      state.searchParams = action.payload;
    },
    setSearchResults: (state, action: PayloadAction<DocumentationDocument[]>) => {
      state.searchResults = action.payload;
    },
    setIsSearching: (state, action: PayloadAction<boolean>) => {
      state.isSearching = action.payload;
    },
    
    // Folder actions
    addFolder: (state, action: PayloadAction<DocumentationFolder>) => {
      state.folders.unshift(action.payload);
    },
    updateFolder: (state, action: PayloadAction<DocumentationFolder>) => {
      const index = state.folders.findIndex(f => f.id === action.payload.id);
      if (index !== -1) {
        state.folders[index] = action.payload;
      }
      if (state.currentFolder?.id === action.payload.id) {
        state.currentFolder = action.payload;
      }
    },
    removeFolder: (state, action: PayloadAction<string>) => {
      state.folders = state.folders.filter(f => f.id !== action.payload);
      if (state.currentFolder?.id === action.payload) {
        state.currentFolder = null;
      }
    },
    
    // Document actions
    addDocument: (state, action: PayloadAction<DocumentationDocument>) => {
      state.documents.unshift(action.payload);
    },
    updateDocument: (state, action: PayloadAction<DocumentationDocument>) => {
      const index = state.documents.findIndex(d => d.id === action.payload.id);
      if (index !== -1) {
        state.documents[index] = action.payload;
      }
      if (state.currentDocument?.id === action.payload.id) {
        state.currentDocument = action.payload;
      }
    },
    removeDocument: (state, action: PayloadAction<string>) => {
      state.documents = state.documents.filter(d => d.id !== action.payload);
      if (state.currentDocument?.id === action.payload) {
        state.currentDocument = null;
      }
    },
    
    // Reset actions
    resetDocumentationState: (_state) => {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    // Fetch folders
    builder
      .addCase(fetchDocumentationFolders.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchDocumentationFolders.fulfilled, (state, action) => {
        state.isLoading = false;
        state.folders = action.payload;
        state.error = null;
      })
      .addCase(fetchDocumentationFolders.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
    
    // Fetch documents
    builder
      .addCase(fetchDocumentationDocuments.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchDocumentationDocuments.fulfilled, (state, action) => {
        state.isLoading = false;
        state.documents = action.payload;
        state.error = null;
      })
      .addCase(fetchDocumentationDocuments.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
    
    // Create folder
    builder
      .addCase(createDocumentationFolder.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createDocumentationFolder.fulfilled, (state, action) => {
        state.isLoading = false;
        state.folders.unshift(action.payload);
        state.error = null;
      })
      .addCase(createDocumentationFolder.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
    
    // Create document
    builder
      .addCase(createDocumentationDocument.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createDocumentationDocument.fulfilled, (state, action) => {
        state.isLoading = false;
        state.documents.unshift(action.payload);
        state.error = null;
      })
      .addCase(createDocumentationDocument.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
    
    // Update document
    builder
      .addCase(updateDocumentationDocument.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateDocumentationDocument.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.documents.findIndex(d => d.id === action.payload.id);
        if (index !== -1) {
          state.documents[index] = action.payload;
        }
        if (state.currentDocument?.id === action.payload.id) {
          state.currentDocument = action.payload;
        }
        state.error = null;
      })
      .addCase(updateDocumentationDocument.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
    
    // Delete document
    builder
      .addCase(deleteDocumentationDocument.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteDocumentationDocument.fulfilled, (state, action) => {
        state.isLoading = false;
        state.documents = state.documents.filter(d => d.id !== action.payload);
        if (state.currentDocument?.id === action.payload) {
          state.currentDocument = null;
        }
        state.error = null;
      })
      .addCase(deleteDocumentationDocument.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
    
    // Delete folder
    builder
      .addCase(deleteDocumentationFolder.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteDocumentationFolder.fulfilled, (state, action) => {
        state.isLoading = false;
        state.folders = state.folders.filter(f => f.id !== action.payload);
        if (state.currentFolder?.id === action.payload) {
          state.currentFolder = null;
        }
        state.error = null;
      })
      .addCase(deleteDocumentationFolder.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
    
    // Search documentation
    builder
      .addCase(searchDocumentation.pending, (state) => {
        state.isSearching = true;
        state.error = null;
      })
      .addCase(searchDocumentation.fulfilled, (state, action) => {
        state.isSearching = false;
        state.searchResults = action.payload;
        state.error = null;
      })
      .addCase(searchDocumentation.rejected, (state, action) => {
        state.isSearching = false;
        state.error = action.payload as string;
      });
  },
});

// ============================================================================
// EXPORTS
// ============================================================================

export const {
  setFolders,
  setDocuments,
  setCurrentFolder,
  setCurrentDocument,
  setLoading,
  setError,
  setSearchParams,
  setSearchResults,
  setIsSearching,
  addFolder,
  updateFolder,
  removeFolder,
  addDocument,
  updateDocument,
  removeDocument,
  resetDocumentationState,
} = unifiedDocumentationSlice.actions;

export default unifiedDocumentationSlice.reducer; 