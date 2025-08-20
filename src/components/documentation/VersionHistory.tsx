"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { 
  History, 
  RotateCcw, 
  Eye, 
  GitBranch,
  Calendar,
  User,
  GitCompare
} from 'lucide-react';
import { VersionControlService } from '@/services/versionControlService';
import type { VersionHistory, DocumentVersion } from '@/types/documentation/unifiedDocumentation';
import { format } from 'date-fns';

interface VersionHistoryProps {
  documentId: string;
  onRestore?: (version: DocumentVersion) => void;
}

export function VersionHistory({ documentId, onRestore }: VersionHistoryProps) {
  const [versionHistory, setVersionHistory] = useState<VersionHistory | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedVersion, setSelectedVersion] = useState<DocumentVersion | null>(null);
  const [compareDialogOpen, setCompareDialogOpen] = useState(false);
  const [compareResult, setCompareResult] = useState<string>('');

  const loadVersionHistory = useCallback(async () => {
    try {
      setLoading(true);
      const history = await VersionControlService.getDocumentVersions(documentId);
      setVersionHistory(history);
    } catch (error) {
      console.error('Failed to load version history:', error);
    } finally {
      setLoading(false);
    }
  }, [documentId]);

  useEffect(() => {
    loadVersionHistory();
  }, [loadVersionHistory]);

  const handleRestore = async (version: DocumentVersion) => {
    if (confirm(`Are you sure you want to restore version ${version.version}? This will replace the current content.`)) {
      try {
        await VersionControlService.restoreVersion(documentId, version.id);
        onRestore?.(version);
        loadVersionHistory();
      } catch (error) {
        console.error('Failed to restore version:', error);
      }
    }
  };

  const handleCompare = async (version1: number, version2: number) => {
    try {
      const result = await VersionControlService.compareVersions(documentId, version1, version2);
      setCompareResult(result);
      setCompareDialogOpen(true);
    } catch (error) {
      console.error('Failed to compare versions:', error);
    }
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-8">
          <div className="text-center">
            <History className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">Loading version history...</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!versionHistory || versionHistory.versions.length === 0) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-8">
          <div className="text-center">
            <History className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">No version history available</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="h-5 w-5" />
            Version History
            <Badge variant="secondary">{versionHistory.totalVersions} versions</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {versionHistory.versions.map((version, index) => (
              <div
                key={version.id}
                className={`flex items-center justify-between p-3 rounded-lg border transition-colors ${
                  version.version === versionHistory.currentVersion
                    ? 'bg-primary/10 border-primary'
                    : 'bg-background hover:bg-muted/50'
                }`}
              >
                <div className="flex items-center gap-3 flex-1">
                  <div className="flex items-center gap-2">
                    <GitBranch className="h-4 w-4" />
                    <span className="font-medium">v{version.version}</span>
                    {version.isMajorVersion && (
                      <Badge variant="secondary">Major</Badge>
                    )}
                    {version.version === versionHistory.currentVersion && (
                      <Badge>Current</Badge>
                    )}
                  </div>
                  <div className="text-sm text-muted-foreground flex-1">
                    {version.changeSummary || 'No description'}
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <div className="text-xs text-muted-foreground text-right">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {format(new Date(version.createdAt), 'MMM d, yyyy')}
                    </div>
                    <div className="flex items-center gap-1">
                      <User className="h-3 w-3" />
                      {version.author?.name || 'Unknown'}
                    </div>
                  </div>
                  
                  <div className="flex gap-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedVersion(version)}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    {version.version !== versionHistory.currentVersion && (
                      <>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRestore(version)}
                        >
                          <RotateCcw className="h-4 w-4" />
                        </Button>
                        {index < versionHistory.versions.length - 1 && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleCompare(version.version, versionHistory.versions[index + 1].version)}
                          >
                            <GitCompare className="h-4 w-4" />
                          </Button>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Version Preview Dialog */}
      <Dialog open={!!selectedVersion} onOpenChange={() => setSelectedVersion(null)}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <GitBranch className="h-5 w-5" />
              Version {selectedVersion?.version} Preview
            </DialogTitle>
          </DialogHeader>
          <div className="mt-4">
            <div className="mb-4 p-3 bg-muted rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <User className="h-4 w-4" />
                <span className="text-sm font-medium">{selectedVersion?.author?.name}</span>
                <span className="text-sm text-muted-foreground">
                  {selectedVersion?.createdAt && format(new Date(selectedVersion.createdAt), 'MMM d, yyyy HH:mm')}
                </span>
              </div>
              <div className="text-sm text-muted-foreground">
                {selectedVersion?.changeSummary || 'No change description'}
              </div>
            </div>
            <div 
              className="prose prose-sm max-w-none"
              dangerouslySetInnerHTML={{ __html: selectedVersion?.content || '' }}
            />
          </div>
        </DialogContent>
      </Dialog>

      {/* Compare Versions Dialog */}
      <Dialog open={compareDialogOpen} onOpenChange={setCompareDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <GitCompare className="h-5 w-5" />
              Version Comparison
            </DialogTitle>
          </DialogHeader>
          <div className="mt-4">
            <pre className="whitespace-pre-wrap text-sm bg-muted p-4 rounded-lg overflow-x-auto">
              {compareResult}
            </pre>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
} 