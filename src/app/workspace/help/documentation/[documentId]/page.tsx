"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from 'next/navigation';
import { Suspense } from 'react';
import { DocumentationDocument } from '@/types/documentation/unifiedDocumentation';
import { Button } from '@/components/ui/unified';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Badge } from '@/components/ui/badge';
import {
  ArrowLeft,
  Download,
  Share2,
  Bookmark,
  Clock,
  User,
  Eye,
  FileText,
  Calendar,
  Tag,
  Globe
} from "lucide-react";
import { cn } from "@/lib/utils";

// Mock data for the specific document
const mockDocument: DocumentationDocument = {
  id: '1',
  title: 'Platform Overview',
  content: `
# Enxero Platform Overview

Welcome to the Enxero platform, a comprehensive property management and security solution designed to streamline your operations and enhance security.

## What is Enxero?

Enxero is an all-in-one platform that combines property management, security monitoring, and operational efficiency tools. Our platform is designed to help property managers, security personnel, and administrators work more effectively.

## Key Features

### 1. Property Management
- **Portfolio Overview**: Get a bird's-eye view of all your properties
- **Unit Management**: Track units, tenants, and occupancy rates
- **Maintenance Tracking**: Manage maintenance requests and work orders
- **Financial Reporting**: Generate comprehensive financial reports

### 2. Security & Patrol Management
- **Patrol Routes**: Create and manage security patrol routes
- **Checkpoint System**: Set up checkpoints for patrol verification
- **Incident Reporting**: Report and track security incidents
- **Access Control**: Manage access permissions and visitor passes

### 3. User Management
- **Role-Based Access**: Control access based on user roles
- **Tenant Portal**: Provide tenants with self-service capabilities
- **Staff Management**: Manage security personnel and maintenance staff

### 4. Analytics & Reporting
- **Real-time Dashboards**: Monitor key metrics in real-time
- **Custom Reports**: Generate custom reports for any data
- **Performance Analytics**: Track system performance and usage

## Getting Started

### First Steps
1. **Complete Your Profile**: Update your profile information
2. **Explore the Dashboard**: Familiarize yourself with the main dashboard
3. **Set Up Properties**: Add your properties to the system
4. **Configure Security**: Set up patrol routes and checkpoints

### Navigation
- **Workspace**: Main working area for daily operations
- **Management**: Administrative functions and system settings
- **Help**: Documentation, support tickets, and FAQs

## Best Practices

### Security
- Regularly update your password
- Enable two-factor authentication
- Report suspicious activities immediately
- Keep access credentials secure

### Data Management
- Regularly backup important data
- Keep tenant information up to date
- Document all maintenance activities
- Maintain accurate financial records

### Communication
- Use the platform's messaging system for official communications
- Respond to maintenance requests promptly
- Keep tenants informed of important updates
- Document all communications

## Support

If you need help with the platform:

1. **Check Documentation**: Browse our comprehensive documentation
2. **Submit a Ticket**: Create a support ticket for technical issues
3. **Contact Support**: Reach out to our support team
4. **Training**: Request additional training sessions

## Updates and Maintenance

The Enxero platform is regularly updated with new features and improvements. You'll be notified of important updates through the platform's notification system.

### System Requirements
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Stable internet connection
- JavaScript enabled
- Cookies enabled

## Conclusion

The Enxero platform is designed to make your property management and security operations more efficient and effective. Take time to explore all the features and don't hesitate to reach out for support when needed.

For more detailed information about specific features, please refer to the other documentation sections.
  `,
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
  tags: ['overview', 'platform', 'getting-started'],
  category: 'Getting Started',
  status: 'published',
  priority: 'high',
  estimatedReadTime: 10,
  viewCount: 150
};

function DocumentViewPageContent() {
  const params = useParams();
  const router = useRouter();
  const [document, setDocument] = useState<DocumentationDocument | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isBookmarked, setIsBookmarked] = useState(false);

  useEffect(() => {
    // Simulate API call to fetch document
    setIsLoading(true);
    setTimeout(() => {
      setDocument(mockDocument);
      setIsLoading(false);
    }, 500);
  }, [params.documentId]);

  const handleBack = () => {
    router.back();
  };

  const handleDownload = () => {
    // Implement download functionality
    console.log('Downloading document...');
  };

  const handleShare = () => {
    // Implement share functionality
    if (navigator.share) {
      navigator.share({
        title: document?.title,
        text: document?.content.substring(0, 100) + '...',
        url: window.location.href,
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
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

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!document) {
    return (
      <div className="text-center py-12">
        <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-medium mb-2">Document not found</h3>
        <p className="text-muted-foreground mb-4">
          The document you're looking for doesn't exist or has been removed.
        </p>
        <Button onClick={handleBack}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Documentation
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-full px-8 sm:px-12 lg:px-16 py-6">
      <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={handleBack}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Documentation
        </Button>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={handleBookmark}>
            <Bookmark className={cn("h-4 w-4", isBookmarked && "fill-current")} />
          </Button>
          <Button variant="ghost" size="sm" onClick={handleShare}>
            <Share2 className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={handleDownload}>
            <Download className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Document Header */}
      <Card>
        <CardHeader>
          <div className="space-y-4">
            <div>
              <CardTitle className="text-2xl">{document.title}</CardTitle>
              <p className="text-muted-foreground mt-2">
                {document.content.substring(0, 200)}...
              </p>
            </div>
            
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <User className="h-4 w-4" />
                <span>{getAuthorDisplay(document.author)}</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span>Updated {getTimeAgo(document.updatedAt)}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{document.estimatedReadTime} min read</span>
              </div>
              <div className="flex items-center gap-1">
                <Eye className="h-4 w-4" />
                <span>{document.viewCount} views</span>
              </div>
              <div className="flex items-center gap-1">
                <Globe className="h-4 w-4" />
                <span>Public</span>
              </div>
            </div>

            {document.tags && document.tags.length > 0 && (
              <div className="flex items-center gap-2">
                <Tag className="h-4 w-4 text-muted-foreground" />
                <div className="flex gap-1">
                  {document.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        </CardHeader>
      </Card>

      {/* Document Content */}
      <Card>
        <CardContent className="p-6">
          <div className="prose prose-sm max-w-none">
            <div 
              className="whitespace-pre-wrap text-sm leading-relaxed"
              dangerouslySetInnerHTML={{ 
                __html: document.content
                  .replace(/\n/g, '<br>')
                  .replace(/# (.*)/g, '<h1 class="text-2xl font-bold mb-4">$1</h1>')
                  .replace(/## (.*)/g, '<h2 class="text-xl font-semibold mb-3 mt-6">$1</h2>')
                  .replace(/### (.*)/g, '<h3 class="text-lg font-medium mb-2 mt-4">$1</h3>')
                  .replace(/\*\*(.*)\*\*/g, '<strong>$1</strong>')
                  .replace(/\*(.*)\*/g, '<em>$1</em>')
                  .replace(/- (.*)/g, '<li class="ml-4">$1</li>')
                  .replace(/\n\n/g, '<br><br>')
              }}
            />
          </div>
        </CardContent>
      </Card>

      {/* Related Documents */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Related Documents</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 cursor-pointer">
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-muted-foreground" />
                <div>
                  <h4 className="font-medium">User Account Management</h4>
                  <p className="text-sm text-muted-foreground">Learn how to manage your user account</p>
                </div>
              </div>
              <Button variant="ghost" size="sm">
                View
              </Button>
            </div>
            <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 cursor-pointer">
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-muted-foreground" />
                <div>
                  <h4 className="font-medium">Security Best Practices</h4>
                  <p className="text-sm text-muted-foreground">Essential security guidelines</p>
                </div>
              </div>
              <Button variant="ghost" size="sm">
                View
              </Button>
            </div>
          </div>
                 </CardContent>
       </Card>
       </div>
     </div>
   );
 }

export default function DocumentViewPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <DocumentViewPageContent />
    </Suspense>
  );
}
