import { DocumentVersion, CreateVersionRequest, VersionHistory } from '@/types/documentation/unifiedDocumentation';

// Mock version data
const mockVersions: DocumentVersion[] = [
  {
    id: 'v1',
    documentId: '1',
    content: '<p>Welcome to the Enxero Platform documentation. This guide will help you get started with our comprehensive property management solution.</p>',
    version: 1,
    createdBy: 'user1',
    createdAt: new Date('2024-01-01T10:00:00'),
    changeSummary: 'Initial version',
    isMajorVersion: true,
    author: {
      id: 'user1',
      name: 'John Doe',
      email: 'john@example.com'
    }
  },
  {
    id: 'v2',
    documentId: '1',
    content: '<h1>Welcome to Enxero Platform</h1><p>Welcome to the Enxero Platform documentation. This guide will help you get started with our comprehensive property management solution.</p><h2>Getting Started</h2><p>Follow these steps to begin using the platform.</p>',
    version: 2,
    createdBy: 'user1',
    createdAt: new Date('2024-01-02T14:30:00'),
    changeSummary: 'Added headings and structure',
    isMajorVersion: false,
    author: {
      id: 'user1',
      name: 'John Doe',
      email: 'john@example.com'
    }
  },
  {
    id: 'v3',
    documentId: '1',
    content: '<h1>Welcome to Enxero Platform</h1><p>Welcome to the <strong>Enxero Platform</strong> documentation. This guide will help you get started with our comprehensive property management solution.</p><h2>Getting Started</h2><p>Follow these steps to begin using the platform:</p><ul><li>Create your first property</li><li>Add tenants and units</li><li>Configure access controls</li></ul>',
    version: 3,
    createdBy: 'user2',
    createdAt: new Date('2024-01-03T09:15:00'),
    changeSummary: 'Enhanced content with formatting and lists',
    isMajorVersion: true,
    author: {
      id: 'user2',
      name: 'Jane Smith',
      email: 'jane@example.com'
    }
  }
];

// Helper function to get mock versions for any documentId
function getMockVersionsForDocument(documentId: string): DocumentVersion[] {
  // For demo purposes, return mock data for any documentId
  return mockVersions.map(version => ({
    ...version,
    documentId: documentId
  }));
}

export class VersionControlService {
  static async getDocumentVersions(documentId: string): Promise<VersionHistory> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const documentVersions = getMockVersionsForDocument(documentId);
    const sortedVersions = documentVersions.sort((a, b) => b.version - a.version);
    
    return {
      versions: sortedVersions,
      currentVersion: sortedVersions[0]?.version || 1,
      totalVersions: sortedVersions.length
    };
  }

  static async createVersion(data: CreateVersionRequest): Promise<DocumentVersion> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const existingVersions = mockVersions.filter(v => v.documentId === data.documentId);
    const nextVersion = Math.max(...existingVersions.map(v => v.version), 0) + 1;
    
    const newVersion: DocumentVersion = {
      id: `v${Date.now()}`,
      documentId: data.documentId,
      content: data.content,
      version: nextVersion,
      createdBy: 'user1', // Mock user
      createdAt: new Date(),
      changeSummary: data.changeSummary || 'Updated content',
      isMajorVersion: data.isMajorVersion || false,
      author: {
        id: 'user1',
        name: 'John Doe',
        email: 'john@example.com'
      }
    };
    
    mockVersions.push(newVersion);
    return newVersion;
  }

  static async restoreVersion(documentId: string, versionId: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const version = mockVersions.find(v => v.id === versionId);
    if (!version) {
      throw new Error('Version not found');
    }
    
    // In a real implementation, this would update the document content
    console.log(`Restoring version ${version.version} for document ${documentId}`);
  }

  static async compareVersions(documentId: string, version1: number, version2: number): Promise<string> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const v1 = mockVersions.find(v => v.documentId === documentId && v.version === version1);
    const v2 = mockVersions.find(v => v.documentId === documentId && v.version === version2);
    
    if (!v1 || !v2) {
      throw new Error('One or both versions not found');
    }
    
    // Simple text comparison (in real implementation, use a proper diff library)
    const diff = `Comparing version ${version1} with version ${version2}:\n\n` +
                 `Version ${version1}:\n${v1.content.substring(0, 200)}...\n\n` +
                 `Version ${version2}:\n${v2.content.substring(0, 200)}...`;
    
    return diff;
  }

  static async getVersionById(versionId: string): Promise<DocumentVersion> {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    const version = mockVersions.find(v => v.id === versionId);
    if (!version) {
      throw new Error('Version not found');
    }
    
    return version;
  }
} 