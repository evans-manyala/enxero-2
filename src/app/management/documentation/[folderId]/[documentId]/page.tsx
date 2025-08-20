"use client";

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Badge } from '@/components/ui/badge';
import { 
  Edit, 
  ArrowLeft, 
  Eye, 
  Lock, 
  Calendar,
  User,
  Share,
  Download,
  RefreshCw,
  FileText
} from 'lucide-react';
import { useDocumentationStore } from '@/store/documentationStore';
import { DocumentationDocument } from '@/types/documentation/unifiedDocumentation';
import { format } from 'date-fns';
import { Breadcrumbs } from '@/components/ui/breadcrumbs';

export default function DocumentViewPage() {
  const params = useParams();
  const router = useRouter();
  const folderId = params.folderId as string;
  const documentId = params.documentId as string;
  
  const {
    documents,
    currentDocument: _currentDocument,
    isLoading,
    error,
    fetchDocuments,
    setCurrentDocument
  } = useDocumentationStore();

  const [document, setDocument] = useState<DocumentationDocument | null>(null);

  useEffect(() => {
    fetchDocuments();
  }, [fetchDocuments]);

  useEffect(() => {
    if (documents.length > 0 && documentId) {
      const foundDocument = documents.find(d => d.id === documentId);
      if (foundDocument) {
        setDocument(foundDocument);
        setCurrentDocument(foundDocument);
      }
    }
  }, [documents, documentId, setCurrentDocument]);

  const handleEdit = () => {
    router.push(`/management/documentation/${folderId}/${documentId}/edit`);
  };

  const handleBack = () => {
    router.push(`/management/documentation/${folderId}`);
  };

  const handleShare = () => {
    // Implement share functionality
    navigator.clipboard.writeText(window.location.href);
  };

  const handleDownload = () => {
    if (!document) return;
    
    const element = window.document.createElement('a');
    const file = new Blob([document.content], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${document.title}.txt`;
    window.document.body.appendChild(element);
    element.click();
    window.document.body.removeChild(element);
  };

  // Error states that override the normal layout
  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-background flex items-center justify-center z-50">
        <div className="text-center">
          <div className="flex items-center justify-center mb-4">
            <RefreshCw className="h-8 w-8 animate-spin text-primary" />
          </div>
          <div className="text-muted-foreground">Loading document...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="fixed inset-0 bg-background flex items-center justify-center z-50">
        <div className="text-center">
          <div className="text-destructive mb-4">{error}</div>
          <Button onClick={() => fetchDocuments()}>
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  if (!document) {
    return (
      <div className="fixed inset-0 bg-background flex items-center justify-center z-50">
        <div className="text-center">
          <div className="flex items-center justify-center mb-4">
            <FileText className="h-12 w-12 text-muted-foreground" />
          </div>
          <div className="text-muted-foreground mb-4 text-lg font-medium">Document not found</div>
          <p className="text-sm text-muted-foreground mb-6">
            The document you're looking for doesn't exist or has been removed.
          </p>
          <Button onClick={() => router.push('/management/documentation')}>
            Back to Documentation
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-background flex flex-col overflow-hidden">
      {/* Header */}
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 flex-shrink-0">
        <div className="px-6 py-4">
          {/* Breadcrumbs */}
          <Breadcrumbs
            items={[
              { label: "Documentation", href: "/management/documentation" },
              { label: `Folder ${folderId}`, href: `/management/documentation?folderId=${folderId}` },
              { label: document?.title || "Document", href: "#" }
            ]}
          />
        </div>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-center gap-4 px-6 py-4 min-w-0">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleBack}
              className="shrink-0"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div className="min-w-0 flex-1">
              <h1 className="text-xl lg:text-2xl font-bold truncate">{document.title}</h1>
              <div className="flex flex-wrap items-center gap-2 lg:gap-4 mt-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-1 shrink-0">
                  <Calendar className="h-4 w-4" />
                  <span className="truncate">{format(new Date(document.updatedAt), 'MMM d, yyyy')}</span>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <User className="h-4 w-4" />
                  <span className="truncate">{document.author?.name || 'Unknown'}</span>
                </div>
                {document.isPublic ? (
                  <Badge variant="secondary" className="text-xs shrink-0">
                    <Eye className="h-3 w-3 mr-1" />
                    Public
                  </Badge>
                ) : (
                  <Badge variant="outline" className="text-xs shrink-0">
                    <Lock className="h-3 w-3 mr-1" />
                    Private
                  </Badge>
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 px-6 py-4 shrink-0">
            <Button variant="outline" size="sm" onClick={handleShare} className="shrink-0">
              <Share className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Share</span>
            </Button>
            <Button variant="outline" size="sm" onClick={handleDownload} className="shrink-0">
              <Download className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Download</span>
            </Button>
            <Button onClick={handleEdit} className="shrink-0">
              <Edit className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Edit</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 lg:py-8">
        <Card>
          <CardContent className="p-4 sm:p-6 lg:p-8">
            <div 
              className="prose prose-sm max-w-none overflow-hidden break-words"
              dangerouslySetInnerHTML={{ __html: document.content }}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
} 