'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Search, FileText, Trash2, Eye, Pen } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface FormCard {
  id: string;
  name: string;
  createdDate: string;
  status: 'active' | 'inactive';
  lastModified: string;
  usageCount: number;
  tags: string[];
}

export default function FormsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  // Mock data - replace with actual data fetching
  const forms: FormCard[] = [
    {
      id: '1',
      name: 'Employee Onboarding Form',
      createdDate: '2024-04-07',
      status: 'active',
      lastModified: '2024-04-07',
      usageCount: 12,
      tags: ['onboarding', 'hr'],
    },
    // Add more mock forms as needed
  ];

  const filteredForms = forms.filter((form) =>
    form.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Forms</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Create and manage your forms
          </p>
        </div>

        {/* Search Bar and Create Button */}
        <div className="flex items-center gap-4">
          <div className="relative flex-1">
            <Input
              placeholder="Search forms..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          </div>
          <Button onClick={() => router.push('/workspace/studio/create-form/new')}>
            <FileText className="mr-2 h-4 w-4" />
            Create New Form
          </Button>
        </div>

        {/* Forms Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredForms.map((form) => (
            <Card key={form.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{form.name}</CardTitle>
                <div className="flex items-center space-x-2">
                  <Link href={`/workspace/studio/create-form/${form.id}/preview`}>
                    <Button variant="ghost" size="icon">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href={`/workspace/studio/create-form/${form.id}/edit`}>
                    <Button variant="ghost" size="icon">
                      <Pen className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Button variant="ghost" size="icon">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Created:</span>
                    <span>{form.createdDate}</span>
                  </div>
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Last Modified:</span>
                    <span>{form.lastModified}</span>
                  </div>
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Usage:</span>
                    <span>{form.usageCount} times</span>
                  </div>
                  <div className="flex gap-1 mt-2">
                    {form.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 text-xs rounded-full bg-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
} 