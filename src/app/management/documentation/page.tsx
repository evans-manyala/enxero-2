"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { useDocumentationStore } from "@/store/documentationStore";
import { DocumentationFolder, DocumentationDocument } from '@/types/documentation/unifiedDocumentation';
import { Button } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { Card, CardContent } from '@/components/ui/unified';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel, 
  DropdownMenuSeparator,
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue 
} from "@/components/ui/select";
import {
  Search, 
  Plus, 
  Grid3X3, 
  List, 
  MoreVertical, 
  Folder, 
  FileText, 
  Edit, 
  Trash2, 
  Download, 
  Share2, 
  Lock, 
  Globe,
  User,
  Clock
} from "lucide-react";
import { cn } from "@/lib/utils";

type ViewMode = 'grid' | 'list';
type SortBy = 'title' | 'updatedAt' | 'createdAt';
type SortOrder = 'asc' | 'desc';

function DocumentationPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    folders,
    documents,
    currentFolder,
    isLoading,
    error,
    fetchFolders,
    fetchDocuments,
    setCurrentFolder,
    setCurrentDocument,
    setFolders,
    setDocuments,
    setLoading,
    setError,
    createFolder,
    deleteDocument
  } = useDocumentationStore();

  // State management
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [sortBy, setSortBy] = useState<SortBy>('updatedAt');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [filterVisibility, setFilterVisibility] = useState<'all' | 'public' | 'private'>('all');
  const [showCreateFolderDialog, setShowCreateFolderDialog] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [selectedDocuments, setSelectedDocuments] = useState<Set<string>>(new Set());

  useEffect(() => {
    // Comment out API calls for now to prevent errors
    // fetchFolders();
    // fetchDocuments();
    
    // Set sample data instead
    setFolders([
      {
        id: '1',
        name: 'Getting Started',
        parentId: undefined,
        isPublic: true,
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date('2024-01-01'),
        createdBy: 'admin'
      },
      {
        id: '2',
        name: 'User Guide',
        parentId: undefined,
        isPublic: true,
        createdAt: new Date('2024-01-02'),
        updatedAt: new Date('2024-01-02'),
        createdBy: 'admin'
      },
      {
        id: '3',
        name: 'API Documentation',
        parentId: undefined,
        isPublic: false,
        createdAt: new Date('2024-01-03'),
        updatedAt: new Date('2024-01-03'),
        createdBy: 'admin'
      }
    ]);
    
    setDocuments([
      {
        id: '1',
        title: 'Welcome to the Platform',
        content: 'This is a comprehensive guide to getting started with our platform. Learn about the key features and how to navigate the system effectively.',
        folderId: '1',
        isPublic: true,
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date('2024-01-01'),
        createdBy: 'admin',
        author: { id: '1', name: 'Admin User', email: 'admin@example.com' },
        tags: ['getting-started', 'guide'],
        version: 1
      },
      {
        id: '2',
        title: 'User Management Guide',
        content: 'Learn how to manage users, roles, and permissions within the system. This guide covers all aspects of user administration.',
        folderId: '2',
        isPublic: true,
        createdAt: new Date('2024-01-02'),
        updatedAt: new Date('2024-01-02'),
        createdBy: 'admin',
        author: { id: '1', name: 'Admin User', email: 'admin@example.com' },
        tags: ['user-management', 'administration'],
        version: 1
      },
      {
        id: '3',
        title: 'API Reference',
        content: 'Complete API documentation with endpoints, parameters, and response formats. This is a technical reference for developers.',
        folderId: '3',
        isPublic: false,
        createdAt: new Date('2024-01-03'),
        updatedAt: new Date('2024-01-03'),
        createdBy: 'admin',
        author: { id: '1', name: 'Admin User', email: 'admin@example.com' },
        tags: ['api', 'technical'],
        version: 1
      }
    ]);
    
    setLoading(false);
    setError(null);
  }, [setFolders, setDocuments, setLoading, setError]);

  // Handle folderId from URL query parameter
  useEffect(() => {
    const folderId = searchParams.get('folderId');
    
    if (folderId) {
      if (folders.length > 0) {
        const folder = folders.find(f => f.id === folderId);
        if (folder) {
          setCurrentFolder(folder);
        } else {
          setCurrentFolder(null);
        }
      }
    } else {
      // If no folderId in URL, show all documents
      setCurrentFolder(null);
    }
  }, [searchParams, folders, setCurrentFolder]);

  // Event handlers
  const handleFolderClick = (folder: DocumentationFolder) => {
    setCurrentFolder(folder);
    setSelectedDocuments(new Set());
  };

  const handleDocumentClick = (document: DocumentationDocument) => {
    setCurrentDocument(document);
    router.push(`/management/documentation/${document.folderId}/${document.id}`);
  };

  const handleEditDocument = (document: DocumentationDocument) => {
    setCurrentDocument(document);
    router.push(`/management/documentation/${document.folderId}/${document.id}/edit`);
  };

  const handleAllClick = () => {
    setCurrentFolder(null);
    setSelectedDocuments(new Set());
  };

  const handleCreateFolder = async () => {
    if (!newFolderName.trim()) return;
    
    try {
      await createFolder({
        name: newFolderName.trim(),
        parentId: currentFolder?.id || undefined,
        isPublic: true
      });
      setNewFolderName('');
      setShowCreateFolderDialog(false);
    } catch (error) {
      console.error('Failed to create folder:', error);
    }
  };

  const handleDeleteDocument = async (documentId: string) => {
      try {
        await deleteDocument(documentId);
      setSelectedDocuments(prev => {
        const newSet = new Set(prev);
        newSet.delete(documentId);
        return newSet;
      });
      } catch (error) {
        console.error('Failed to delete document:', error);
    }
  };

  // Filter and sort documents
  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         doc.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFolder = !currentFolder || doc.folderId === currentFolder.id;
      const matchesVisibility = filterVisibility === 'all' || 
        (filterVisibility === 'public' && doc.isPublic) ||
        (filterVisibility === 'private' && !doc.isPublic);
    
      return matchesSearch && matchesFolder && matchesVisibility;
  });

  const sortedDocuments = [...filteredDocuments].sort((a, b) => {
    let aValue: string | number, bValue: string | number;
    
      switch (sortBy) {
        case 'title':
        aValue = a.title.toLowerCase();
        bValue = b.title.toLowerCase();
        break;
      case 'createdAt':
        aValue = new Date(a.createdAt).getTime();
        bValue = new Date(b.createdAt).getTime();
          break;
        case 'updatedAt':
      default:
        aValue = new Date(a.updatedAt).getTime();
        bValue = new Date(b.updatedAt).getTime();
          break;
      }
    
    if (sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  const getDocumentIcon = (_document: DocumentationDocument) => {
    return FileText;
  };

  const getTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - new Date(date).getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 168) return `${Math.floor(diffInHours / 24)}d ago`;
    return `${Math.floor(diffInHours / 168)}w ago`;
  };

  const getAuthorDisplay = (author?: { id: string; name: string; email: string } | string) => {
    if (!author) return 'Unknown';
    if (typeof author === 'string') return author;
    return author.name || author.email || 'Unknown';
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <p className="text-muted-foreground">Error loading documentation</p>
          <Button onClick={() => { fetchFolders(); fetchDocuments(); }} className="mt-2">
            Retry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="container space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Documentation</h1>
            <p className="text-muted-foreground">
              {currentFolder ? `In ${currentFolder.name}` : 'All documents'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button onClick={() => setShowCreateFolderDialog(true)}>
              <Plus className="h-4 w-4 mr-2" />
              New Folder
            </Button>
            <Button onClick={() => router.push('/management/documentation/create')}>
              <Plus className="h-4 w-4 mr-2" />
              New Document
            </Button>
          </div>
        </div>

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <button
            onClick={handleAllClick}
            className="hover:text-foreground transition-colors"
          >
            All Documents
          </button>
          {currentFolder && (
            <>
              <span>/</span>
              <span className="text-foreground">{currentFolder.name}</span>
            </>
          )}
        </div>

        {/* Filters and Search */}
        <div className="flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search documents..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <Select value={filterVisibility} onValueChange={(value: 'all' | 'public' | 'private') => setFilterVisibility(value)}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="public">Public</SelectItem>
              <SelectItem value="private">Private</SelectItem>
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={(value: SortBy) => setSortBy(value)}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="title">Title</SelectItem>
              <SelectItem value="updatedAt">Updated</SelectItem>
              <SelectItem value="createdAt">Created</SelectItem>
            </SelectContent>
          </Select>

          <Button
            variant="outline"
            size="icon"
            onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
          >
            {sortOrder === 'asc' ? '↑' : '↓'}
          </Button>
      
          <Button
            variant="outline"
            size="icon"
            onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
          >
            {viewMode === 'grid' ? <List className="h-4 w-4" /> : <Grid3X3 className="h-4 w-4" />}
          </Button>
        </div>

        {/* Folders */}
        {folders.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">Folders</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {folders.map((folder) => (
                <Card
                  key={folder.id}
                  className={cn(
                    "cursor-pointer transition-all hover:shadow-md",
                    currentFolder?.id === folder.id && "ring-2 ring-primary"
                  )}
                  onClick={() => handleFolderClick(folder)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <Folder className="h-8 w-8 text-blue-500" />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{folder.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {documents.filter(doc => doc.folderId === folder.id).length} documents
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Documents */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">
              Documents ({sortedDocuments.length})
            </h2>
            {selectedDocuments.size > 0 && (
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">
                  {selectedDocuments.size} selected
                </span>
                <Button variant="outline" size="sm" onClick={() => setSelectedDocuments(new Set())}>
                  Clear
                </Button>
              </div>
            )}
          </div>

          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {sortedDocuments.map((document) => {
                const Icon = getDocumentIcon(document);
                return (
                  <Card
                    key={document.id}
                    className={cn(
                      "cursor-pointer transition-all hover:shadow-md",
                      selectedDocuments.has(document.id) && "ring-2 ring-primary"
                    )}
                    onClick={() => handleDocumentClick(document)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <Icon className="h-8 w-8 text-blue-500 mt-1" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2">
                            <p className="font-medium truncate">{document.title}</p>
                            {document.isPublic ? (
                              <Globe className="h-3 w-3 text-green-500" />
                            ) : (
                              <Lock className="h-3 w-3 text-muted-foreground" />
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {document.content.substring(0, 100)}...
                          </p>
                          <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            {getTimeAgo(document.updatedAt)}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          ) : (
            <div className="space-y-2">
              {sortedDocuments.map((document) => {
                const Icon = getDocumentIcon(document);
                return (
                  <Card
                    key={document.id}
                    className={cn(
                      "cursor-pointer transition-all hover:shadow-md",
                      selectedDocuments.has(document.id) && "ring-2 ring-primary"
                    )}
                    onClick={() => handleDocumentClick(document)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        <Icon className="h-8 w-8 text-blue-500" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-medium truncate">{document.title}</p>
                            {document.isPublic ? (
                              <Globe className="h-3 w-3 text-green-500" />
                            ) : (
                              <Lock className="h-3 w-3 text-muted-foreground" />
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground truncate">
                            {document.content.substring(0, 150)}...
                          </p>
                          <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <User className="h-3 w-3" />
                              {getAuthorDisplay(document.author)}
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {getTimeAgo(document.updatedAt)}
                            </div>
                          </div>
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={(e) => { e.stopPropagation(); handleEditDocument(document); }}>
                              <Edit className="h-4 w-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={(e) => { e.stopPropagation(); }}>
                              <Download className="h-4 w-4 mr-2" />
                              Download
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={(e) => { e.stopPropagation(); }}>
                              <Share2 className="h-4 w-4 mr-2" />
                              Share
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem 
                              onClick={(e) => { e.stopPropagation(); handleDeleteDocument(document.id); }}
                              className="text-red-600"
                            >
                              <Trash2 className="h-4 w-4 mr-2" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Create Folder Dialog */}
      <Dialog open={showCreateFolderDialog} onOpenChange={setShowCreateFolderDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Folder</DialogTitle>
            <DialogDescription>
              Create a new folder to organize your documents.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Input
              placeholder="Folder name"
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateFolderDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreateFolder}>
              Create Folder
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function DocumentationPage() {
  return (
    <Suspense fallback={
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="h-8 w-48 bg-muted rounded animate-pulse mb-2"></div>
            <div className="h-4 w-32 bg-muted rounded animate-pulse"></div>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-10 w-24 bg-muted rounded animate-pulse"></div>
            <div className="h-10 w-28 bg-muted rounded animate-pulse"></div>
          </div>
        </div>
        <div className="space-y-4">
          <div className="h-4 w-full bg-muted rounded animate-pulse"></div>
          <div className="h-4 w-full bg-muted rounded animate-pulse"></div>
          <div className="h-4 w-full bg-muted rounded animate-pulse"></div>
        </div>
      </div>
    }>
      <DocumentationPageContent />
    </Suspense>
  );
} 