"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { BookOpen, FileText, Folder } from "lucide-react";
import { ManagementNavSection } from "./management-sidebar";
import { useDocumentationStore } from "@/store/documentationStore";
import { Suspense } from "react";

function DocumentationNavSectionContent() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { folders } = useDocumentationStore();

  // Default documentation items
  const defaultItems = [
    { href: "/management/documentation", icon: FileText, label: "All Documents" },
  ];

  // Add folder items if folders exist
  const folderItems = folders.map(folder => ({
    href: `/management/documentation?folderId=${folder.id}`,
    icon: Folder,
    label: folder.name,
  }));

  // Combine default items with folder items
  const allItems = [...defaultItems, ...folderItems];

  // Check if documentation section should be expanded
  const isActive = pathname.startsWith('/management/documentation');
  
  // Check if any folder is currently active
  const hasActiveFolder = allItems.some(item => {
    // Check if we're on the client side
    if (typeof window === 'undefined') return false;
    
    const currentUrl = new URL(item.href, window.location.origin);
    const currentPathname = currentUrl.pathname;
    const currentQuery = currentUrl.search;
    
    // Check if pathname matches
    if (pathname !== currentPathname) return false;
    
    // If href has query parameters, check if they match current search params
    if (currentQuery) {
      const currentParams = new URLSearchParams(currentQuery);
      const currentSearchParams = new URLSearchParams(searchParams.toString());
      
      // Check if all query parameters in href match current search params
      for (const [key, value] of currentParams.entries()) {
        if (currentSearchParams.get(key) !== value) return false;
      }
      return true;
    }
    
    // If href has no query parameters, check if current search params are empty
    return searchParams.toString() === '';
  });

  return (
    <ManagementNavSection
      title="Documentation"
      icon={BookOpen}
      items={allItems}
      isActive={isActive || hasActiveFolder}
      defaultExpanded={isActive || hasActiveFolder}
    />
  );
}

export function DocumentationNavSection() {
  return (
    <Suspense fallback={<div className="space-y-1 animate-pulse bg-muted h-10 w-full rounded" />}>
      <DocumentationNavSectionContent />
    </Suspense>
  );
} 