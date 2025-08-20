'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { DashboardDesigner } from '../components/DashboardDesigner';
import type { EChartsOption } from 'echarts';

interface Widget {
  id: string;
  type: 'chart' | 'table' | 'metric' | 'list';
  title: string;
  description: string;
  dataSource: string;
  selectedColumns: string[];
  options: EChartsOption;
}

export default function CreateDashboardPage() {
  const router = useRouter();
  const [dashboardName, setDashboardName] = useState('');
  const [description, setDescription] = useState('');
  const [module, setModule] = useState('Property');
  const [widgets, setWidgets] = useState<Widget[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async () => {
    setIsLoading(true);
    setError(null);

    try {
      // TODO: Implement actual save functionality
      console.log('Creating dashboard:', {
        name: dashboardName,
        description,
        module,
        widgets
      });

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      router.push('/workspace/studio/design-dashboards');
    } catch (err) {
      setError('Failed to create dashboard. Please try again.');
      console.error('Error creating dashboard:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.back()}
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-2xl font-bold">Create Dashboard</h1>
        </div>
        <Button onClick={handleSave} disabled={isLoading}>
          {isLoading ? 'Creating...' : 'Create Dashboard'}
        </Button>
      </div>

      {error && (
        <div className="bg-red-50 text-red-500 p-4 rounded-md">
          {error}
        </div>
      )}

      <Card className="p-6">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-1">Dashboard Name</label>
            <Input
              value={dashboardName}
              onChange={(e) => setDashboardName(e.target.value)}
              placeholder="Enter dashboard name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <Input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter dashboard description"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Module</label>
            <Select value={module} onValueChange={setModule}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Property">Property</SelectItem>
                <SelectItem value="Tenant">Tenant</SelectItem>
                <SelectItem value="Finance">Finance</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <DashboardDesigner
            initialWidgets={widgets}
            onWidgetsChange={setWidgets}
            isLoading={isLoading}
          />
        </div>
      </Card>
    </div>
  );
} 