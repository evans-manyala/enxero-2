"use client";

import React, { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useDocumentationStore } from '@/store/documentationStore';


export default function FolderViewPage() {
  const params = useParams();
  const router = useRouter();
  const folderId = params.folderId as string;
  
  const {
    folders,
    setCurrentFolder
  } = useDocumentationStore();

  useEffect(() => {
    if (folders.length > 0 && folderId) {
      const folder = folders.find(f => f.id === folderId);
      if (folder) {
        setCurrentFolder(folder);
        // Redirect to main documentation page with folder selected
        router.replace('/management/documentation');
      }
    }
  }, [folders, folderId, setCurrentFolder, router]);

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="text-muted-foreground">Redirecting...</div>
    </div>
  );
} 