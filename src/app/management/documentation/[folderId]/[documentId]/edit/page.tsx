"use client";

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/unified';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Save, 
  ArrowLeft, 
  Eye, 
  Lock, 
  Calendar,
  User,
  History,
  Edit,
  RefreshCw,
  FileText
} from 'lucide-react';
import { RichTextEditor } from '@/components/documentation/RichTextEditor';
import { VersionHistory } from '@/components/documentation/VersionHistory';
import { useDocumentationStore } from '@/store/documentationStore';
import { DocumentationDocument } from '@/types/documentation/unifiedDocumentation';
import { format } from 'date-fns';
import { Breadcrumbs } from '@/components/ui/breadcrumbs';

export default function DocumentEditPage() {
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
    setCurrentDocument,
    updateDocument
  } = useDocumentationStore();

  const [document, setDocument] = useState<DocumentationDocument | null>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isPublic, setIsPublic] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    fetchDocuments();
  }, [fetchDocuments]);

  useEffect(() => {
    if (documents.length > 0 && documentId) {
      const foundDocument = documents.find(d => d.id === documentId);
      if (foundDocument) {
        setDocument(foundDocument);
        setCurrentDocument(foundDocument);
        setTitle(foundDocument.title);
        setContent(foundDocument.content);
        setIsPublic(foundDocument.isPublic);
      }
    }
  }, [documents, documentId, setCurrentDocument]);

  const handleSave = async () => {
    if (!document || !title.trim()) return;
    
    setIsSaving(true);
    try {
      await updateDocument(document.id, {
        title: title.trim(),
        content: content,
        isPublic: isPublic
      });
      router.push(`/management/documentation/${folderId}/${documentId}`);
    } catch (error) {
      console.error('Failed to save document:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleBack = () => {
    router.push(`/management/documentation/${folderId}/${documentId}`);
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
    <div className="min-h-full bg-background">
      {/* Header */}
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="px-6 py-4">
          {/* Breadcrumbs */}
          <Breadcrumbs
            items={[
              { label: "Documentation", href: "/management/documentation" },
              { label: `Folder ${folderId}`, href: `/management/documentation?folderId=${folderId}` },
              { label: document?.title || "Edit Document", href: "#" }
            ]}
          />
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 px-6 py-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleBack}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Edit Document</h1>
              <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {format(new Date(document.updatedAt), 'MMM d, yyyy')}
                </div>
                <div className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  {document.author?.name || 'Unknown'}
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 px-6 py-4">
            <Button 
              onClick={handleSave} 
              disabled={isSaving || !title.trim()}
            >
              <Save className="h-4 w-4 mr-2" />
              {isSaving ? 'Saving...' : 'Save'}
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 pb-24">
        <div className="grid gap-6 lg:grid-cols-4">
          {/* Editor */}
          <div className="lg:col-span-3 space-y-6">
            {/* Document Settings Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Document Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Document Title</Label>
                  <Input
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter document title"
                    className="text-lg"
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label htmlFor="document-visibility">Document Visibility</Label>
                    <p className="text-sm text-muted-foreground">
                      {isPublic ? 'Public documents can be viewed by anyone' : 'Private documents are only visible to you'}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    {isPublic ? (
                      <Badge variant="default" className="text-xs">
                        <Eye className="h-3 w-3 mr-1" />
                        Public
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="text-xs">
                        <Lock className="h-3 w-3 mr-1" />
                        Private
                      </Badge>
                    )}
                    <Switch
                      id="document-visibility"
                      checked={isPublic}
                      onCheckedChange={setIsPublic}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Document Content Card */}
            <Card>
              <CardHeader>
                <CardTitle>Document Content</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="editor" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="editor" className="flex items-center gap-2">
                      <Edit className="h-4 w-4" />
                      Rich Text Editor
                    </TabsTrigger>
                    <TabsTrigger value="history" className="flex items-center gap-2">
                      <History className="h-4 w-4" />
                      Version History
                    </TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="editor" className="mt-4">
                    <div className="h-[500px] overflow-y-auto border rounded-md">
                      <RichTextEditor
                        content={content}
                        onChange={setContent}
                        placeholder="Start writing your document..."
                        className="!min-h-[500px]"
                      />
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="history" className="mt-4">
                    <div className="h-[500px] overflow-y-auto border rounded-md">
                      <VersionHistory
                        documentId={documentId}
                        onRestore={(version) => {
                          setContent(version.content);
                          // Switch back to editor tab
                          const editorTab = window.document.querySelector('[data-value="editor"]') as HTMLElement;
                          if (editorTab) {
                            editorTab.click();
                          }
                        }}
                      />
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Document Info */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Document Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex justify-between">
                    <span>Created:</span>
                    <span>{format(new Date(document.createdAt), 'MMM d, yyyy')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Last Modified:</span>
                    <span>{format(new Date(document.updatedAt), 'MMM d, yyyy')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Version:</span>
                    <span>{document.version}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Author:</span>
                    <span>{document.author?.name || 'Unknown'}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
} 