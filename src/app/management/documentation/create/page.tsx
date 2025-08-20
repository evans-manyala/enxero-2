"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { useDocumentationStore } from "@/store/documentationStore";
import { Button } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from '@/components/ui/unified';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { RichTextEditor } from '@/components/documentation/RichTextEditor';
import { VersionHistory } from '@/components/documentation/VersionHistory';
import { 
  ArrowLeft, 
  FileText, 
  Folder, 
  Save, 
  Lock, 
  Globe,
  AlertCircle,
  History,
  Edit3
} from "lucide-react";
import { Breadcrumbs } from '@/components/ui/breadcrumbs';

function CreateDocumentPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const folderId = searchParams.get('folderId') || 'root';
  
  const {
    folders,
    createDocument
  } = useDocumentationStore();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isPublic, setIsPublic] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [activeTab, setActiveTab] = useState('editor');
  const [tempDocumentId] = useState(`temp-${Date.now()}`); // Temporary ID for version control

  const currentFolder = folders.find(f => f.id === folderId);

  const handleCreate = async () => {
    if (!title.trim()) return;
    
    setIsCreating(true);
    try {
      await createDocument({
        title: title.trim(),
        content: content,
        folderId: folderId,
        isPublic: isPublic
      });
      
      // Navigate back to the documentation page
      // The document will be available in the list
      router.push('/management/documentation');
    } catch (error) {
      console.error('Failed to create document:', error);
    } finally {
      setIsCreating(false);
    }
  };

  const handleBack = () => {
    router.push('/management/documentation');
  };

  const handleCancel = () => {
    router.push('/management/documentation');
  };

  return (
    <div className="min-h-full bg-background">
      {/* Header */}
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="px-6 py-4">
          {/* Breadcrumbs */}
          <Breadcrumbs
            items={[
              { label: "Documentation", href: "/management/documentation" },
              ...(currentFolder ? [{ label: currentFolder.name, href: `/management/documentation?folderId=${currentFolder.id}` }] : []),
              { label: "Create Document", href: "#" }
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
              <h1 className="text-2xl font-bold tracking-tight">Create New Document</h1>
              <div className="flex flex-wrap items-center gap-2 lg:gap-4 mt-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-1 shrink-0">
                  <Folder className="h-4 w-4" />
                  <span className="truncate">
                    {currentFolder ? currentFolder.name : 'Root Folder'}
                  </span>
                </div>
                <Badge variant="outline" className="text-xs shrink-0">
                  <FileText className="h-3 w-3 mr-1" />
                  New Document
                </Badge>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 px-6 py-4 shrink-0">
            <Button variant="outline" onClick={handleCancel} className="shrink-0">
              Cancel
            </Button>
            <Button 
              onClick={handleCreate} 
              disabled={!title.trim() || isCreating}
              className="shrink-0"
            >
              <Save className="h-4 w-4 mr-2" />
              {isCreating ? 'Creating...' : 'Create Document'}
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Document Title */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-sm font-medium">
                  <FileText className="h-5 w-5" />
                  Document Title
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Input
                  placeholder="Enter document title..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="text-lg"
                />
              </CardContent>
            </Card>

            {/* Document Content with Tabs */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-sm font-medium">
                  <FileText className="h-5 w-5" />
                  Document Content
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="editor" className="flex items-center gap-2">
                      <Edit3 className="h-4 w-4" />
                      Editor
                    </TabsTrigger>
                    <TabsTrigger value="versions" className="flex items-center gap-2">
                      <History className="h-4 w-4" />
                      Version History
                    </TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="editor" className="mt-4">
                    <RichTextEditor
                      content={content}
                      onChange={setContent}
                      placeholder="Write your document content here..."
                      className="min-h-[400px]"
                    />
                  </TabsContent>
                  
                  <TabsContent value="versions" className="mt-4">
                    <VersionHistory 
                      documentId={tempDocumentId}
                      onRestore={(version) => {
                        setContent(version.content);
                        setActiveTab('editor');
                      }}
                    />
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Document Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-sm font-medium">
                  <FileText className="h-5 w-5" />
                  Document Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Visibility Toggle */}
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-sm font-medium">Document Visibility</Label>
                    <p className="text-xs text-muted-foreground">
                      {isPublic ? 'This document will be visible to everyone' : 'This document will be private'}
                    </p>
                  </div>
                  <Switch
                    checked={isPublic}
                    onCheckedChange={setIsPublic}
                  />
                </div>

                {/* Visibility Indicator */}
                <div className="flex items-center gap-2 p-3 rounded-lg border">
                  {isPublic ? (
                    <>
                      <Globe className="h-4 w-4 text-green-500" />
                      <span className="text-xs font-medium">Public Document</span>
                    </>
                  ) : (
                    <>
                      <Lock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-xs font-medium">Private Document</span>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Document Info */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-sm font-medium">
                  <FileText className="h-5 w-5" />
                  Document Info
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Folder:</span>
                    <span className="font-medium">
                      {currentFolder ? currentFolder.name : 'Root Folder'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Status:</span>
                    <Badge variant="outline" className="text-xs">
                      Draft
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Created:</span>
                    <span className="font-medium">Now</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tips */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-sm font-medium">
                  <AlertCircle className="h-5 w-5" />
                  Tips
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-xs text-muted-foreground space-y-2">
                  <p>• Use clear, descriptive titles for better organization</p>
                  <p>• Structure your content with headings and sections</p>
                  <p>• Consider document visibility based on your audience</p>
                  <p>• Save frequently to avoid losing your work</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CreateDocumentPage() {
  return (
    <Suspense fallback={
      <div className="min-h-full bg-background">
        <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="px-6 py-4">
            <div className="h-4 w-32 bg-muted rounded animate-pulse"></div>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex items-center gap-4 px-6 py-4 min-w-0">
              <div className="h-8 w-16 bg-muted rounded animate-pulse"></div>
              <div className="min-w-0 flex-1">
                <div className="h-8 w-48 bg-muted rounded animate-pulse mb-2"></div>
                <div className="h-4 w-32 bg-muted rounded animate-pulse"></div>
              </div>
            </div>
            <div className="flex items-center gap-2 px-6 py-4 shrink-0">
              <div className="h-10 w-20 bg-muted rounded animate-pulse"></div>
              <div className="h-10 w-32 bg-muted rounded animate-pulse"></div>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-6 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="h-32 bg-muted rounded animate-pulse"></div>
              <div className="h-96 bg-muted rounded animate-pulse"></div>
            </div>
            <div className="space-y-6">
              <div className="h-48 bg-muted rounded animate-pulse"></div>
              <div className="h-32 bg-muted rounded animate-pulse"></div>
              <div className="h-40 bg-muted rounded animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    }>
      <CreateDocumentPageContent />
    </Suspense>
  );
} 