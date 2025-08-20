"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { DocumentationFolder, DocumentationDocument } from '@/types/documentation/unifiedDocumentation';
import { Button } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Badge } from '@/components/ui/badge';
import {
  Search, 
  Grid3X3, 
  List, 
  FileText, 
  Download, 
  Share2, 
  Globe,
  User,
  Clock,
  BookOpen
} from "lucide-react";
import { cn } from "@/lib/utils";

type ViewMode = 'grid' | 'list';
type SortBy = 'title' | 'updatedAt' | 'createdAt';
type SortOrder = 'asc' | 'desc';

// Mock data for public documentation
const mockPublicFolders: DocumentationFolder[] = [
  {
    id: '1',
    name: 'Getting Started',
    parentId: undefined,
    createdBy: 'admin',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-15'),
    isPublic: true,
    description: 'Essential guides for new users',
    tags: ['beginner', 'setup'],
    color: '#3B82F6',
    icon: 'book'
  },
  {
    id: '2',
    name: 'User Manuals',
    parentId: undefined,
    createdBy: 'admin',
    createdAt: new Date('2024-01-02'),
    updatedAt: new Date('2024-01-20'),
    isPublic: true,
    description: 'Detailed user guides and tutorials',
    tags: ['user-guide', 'tutorial'],
    color: '#10B981',
    icon: 'user'
  },
  {
    id: '3',
    name: 'System Administration',
    parentId: undefined,
    createdBy: 'admin',
    createdAt: new Date('2024-01-03'),
    updatedAt: new Date('2024-01-18'),
    isPublic: true,
    description: 'Administrative procedures and policies',
    tags: ['admin', 'procedures'],
    color: '#F59E0B',
    icon: 'settings'
  }
];

const mockPublicDocuments: DocumentationDocument[] = [
  {
    id: '1',
    title: 'Platform Overview',
    content: 'Complete overview of the Enxero platform features and capabilities...',
    folderId: '1',
    createdBy: 'admin',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-15'),
    isPublic: true,
    version: 1,
    author: {
      id: 'admin',
      name: 'System Administrator',
      email: 'admin@enxero.com'
    },
    tags: ['overview', 'platform'],
    category: 'Getting Started',
    status: 'published',
    priority: 'high',
    estimatedReadTime: 10,
    viewCount: 150
  },
  {
    id: '2',
    title: 'User Account Management',
    content: 'Learn how to manage your user account, update profile information...',
    folderId: '2',
    createdBy: 'admin',
    createdAt: new Date('2024-01-02'),
    updatedAt: new Date('2024-01-20'),
    isPublic: true,
    version: 2,
    author: {
      id: 'admin',
      name: 'System Administrator',
      email: 'admin@enxero.com'
    },
    tags: ['account', 'profile'],
    category: 'User Manuals',
    status: 'published',
    priority: 'medium',
    estimatedReadTime: 15,
    viewCount: 89
  },
  {
    id: '3',
    title: 'Security Best Practices',
    content: 'Essential security guidelines for maintaining account safety...',
    folderId: '3',
    createdBy: 'admin',
    createdAt: new Date('2024-01-03'),
    updatedAt: new Date('2024-01-18'),
    isPublic: true,
    version: 1,
    author: {
      id: 'admin',
      name: 'System Administrator',
      email: 'admin@enxero.com'
    },
    tags: ['security', 'best-practices'],
    category: 'System Administration',
    status: 'published',
    priority: 'high',
    estimatedReadTime: 8,
    viewCount: 234
  },
  {
    id: '4',
    title: 'Mobile App Guide',
    content: 'Complete guide to using the Enxero mobile application...',
    folderId: '2',
    createdBy: 'admin',
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-22'),
    isPublic: true,
    version: 1,
    author: {
      id: 'admin',
      name: 'System Administrator',
      email: 'admin@enxero.com'
    },
    tags: ['mobile', 'app'],
    category: 'User Manuals',
    status: 'published',
    priority: 'medium',
    estimatedReadTime: 12,
    viewCount: 67
  }
];

function DocumentationPageContent() {
  const router = useRouter();
  const _searchParams = useSearchParams();
  
  // State management
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [sortBy, setSortBy] = useState<SortBy>('updatedAt');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [folders, setFolders] = useState<DocumentationFolder[]>([]);
  const [documents, setDocuments] = useState<DocumentationDocument[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Load public documentation data
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setFolders(mockPublicFolders);
      setDocuments(mockPublicDocuments);
      setIsLoading(false);
    }, 500);
  }, []);

  // Filter and sort documents
  const filteredAndSortedDocuments = documents
    .filter(doc => {
      const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           doc.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           doc.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = selectedCategory === 'all' || doc.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      let comparison = 0;
      switch (sortBy) {
        case 'title':
          comparison = a.title.localeCompare(b.title);
          break;
        case 'updatedAt':
          comparison = a.updatedAt.getTime() - b.updatedAt.getTime();
          break;
        case 'createdAt':
          comparison = a.createdAt.getTime() - b.createdAt.getTime();
          break;
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });

  const handleDocumentClick = (document: DocumentationDocument) => {
    // Navigate to document view page
    router.push(`/workspace/help/documentation/${document.id}`);
  };

  const handleFolderClick = (folder: DocumentationFolder) => {
    setSelectedCategory(folder.name);
  };

  const getTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    
    if (diffInDays === 0) return 'Today';
    if (diffInDays === 1) return 'Yesterday';
    if (diffInDays < 7) return `${diffInDays} days ago`;
    if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} weeks ago`;
    if (diffInDays < 365) return `${Math.floor(diffInDays / 30)} months ago`;
    return `${Math.floor(diffInDays / 365)} years ago`;
  };

  const getAuthorDisplay = (author?: { id: string; name: string; email: string } | string) => {
    if (typeof author === 'string') return author;
    return author?.name || 'Unknown';
  };

  const categories = ['all', ...Array.from(new Set(documents.map(doc => doc.category).filter(Boolean)))];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-full px-8 sm:px-12 lg:px-16 py-6">
      <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Documentation</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Instruction manuals and guides created by management
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant={viewMode === 'grid' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('grid')}
          >
            <Grid3X3 className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === 'list' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('list')}
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

             {/* Search and Filters */}
       <div className="flex flex-col sm:flex-row gap-4">
         <div className="relative flex-1">
                       <Input
              placeholder="Search documentation..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              leftIcon={<Search className="h-4 w-4" />}
              className="focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors"
            />
         </div>
        <div className="flex items-center gap-2">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 border border-input bg-background rounded-md text-sm"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category === 'all' ? 'All Categories' : category}
              </option>
            ))}
          </select>
          <select
            value={`${sortBy}-${sortOrder}`}
            onChange={(e) => {
              const [sort, order] = e.target.value.split('-');
              setSortBy(sort as SortBy);
              setSortOrder(order as SortOrder);
            }}
            className="px-3 py-2 border border-input bg-background rounded-md text-sm"
          >
            <option value="updatedAt-desc">Recently Updated</option>
            <option value="title-asc">Title A-Z</option>
            <option value="title-desc">Title Z-A</option>
            <option value="createdAt-desc">Newest First</option>
            <option value="createdAt-asc">Oldest First</option>
          </select>
        </div>
      </div>

      {/* Categories/Folders */}
      {folders.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {folders.map((folder) => (
            <Card
              key={folder.id}
              className={cn(
                "cursor-pointer transition-all hover:shadow-md",
                selectedCategory === folder.name && "ring-2 ring-primary"
              )}
              onClick={() => handleFolderClick(folder)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: folder.color }}
                  >
                    <BookOpen className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-sm font-medium">{folder.name}</CardTitle>
                    <p className="text-xs text-muted-foreground">{folder.description}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>{documents.filter(doc => doc.category === folder.name).length} documents</span>
                  <Globe className="h-4 w-4" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Documents */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">
            {selectedCategory === 'all' ? 'All Documents' : `${selectedCategory} Documents`}
          </h2>
          <span className="text-sm text-muted-foreground">
            {filteredAndSortedDocuments.length} document{filteredAndSortedDocuments.length !== 1 ? 's' : ''}
          </span>
        </div>

        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredAndSortedDocuments.map((document) => (
              <Card
                key={document.id}
                className="cursor-pointer transition-all hover:shadow-md"
                onClick={() => handleDocumentClick(document)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-sm font-medium line-clamp-2">{document.title}</CardTitle>
                      <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                        {document.content.substring(0, 100)}...
                      </p>
                    </div>
                    <FileText className="h-5 w-5 text-muted-foreground flex-shrink-0 ml-2" />
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      <span>{getTimeAgo(document.updatedAt)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <User className="h-3 w-3" />
                      <span>{getAuthorDisplay(document.author)}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1">
                      {document.tags?.slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {document.tags && document.tags.length > 2 && (
                        <Badge variant="secondary" className="text-xs">
                          +{document.tags.length - 2}
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <span>{document.estimatedReadTime} min read</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {filteredAndSortedDocuments.map((document) => (
              <Card
                key={document.id}
                className="cursor-pointer transition-all hover:shadow-md"
                onClick={() => handleDocumentClick(document)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <FileText className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium truncate">{document.title}</h3>
                        <p className="text-xs text-muted-foreground truncate">
                          {document.content.substring(0, 150)}...
                        </p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {getTimeAgo(document.updatedAt)}
                          </span>
                          <span className="flex items-center gap-1">
                            <User className="h-3 w-3" />
                            {getAuthorDisplay(document.author)}
                          </span>
                          <span>{document.estimatedReadTime} min read</span>
                          <span>{document.viewCount} views</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1">
                        {document.tags?.slice(0, 2).map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                        {document.tags && document.tags.length > 2 && (
                          <Badge variant="secondary" className="text-xs">
                            +{document.tags.length - 2}
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Share2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {filteredAndSortedDocuments.length === 0 && (
        <div className="text-center py-12">
          <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No documents found</h3>
          <p className="text-sm text-muted-foreground">
            {searchQuery ? 'Try adjusting your search terms' : 'No documents are available in this category'}
          </p>
        </div>
             )}
       </div>
     </div>
   );
 }

export default function DocumentationPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <DocumentationPageContent />
    </Suspense>
  );
}
