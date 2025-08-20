'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { DashboardDesigner } from '../../components/DashboardDesigner';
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

interface Dashboard {
  id: string;
  name: string;
  description: string;
  module: string;
  widgets: Widget[];
}

// Mock data for demonstration
const mockDashboard: Dashboard = {
  id: '1',
  name: 'Property Performance Dashboard',
  description: 'Real-time overview of property performance metrics',
  module: 'Property',
  widgets: [
    {
      id: '1',
      type: 'chart',
      title: 'Occupancy Rate Trend',
      description: 'Monthly occupancy rate trend for all properties',
      dataSource: 'properties',
      selectedColumns: ['occupancy_rate'],
      options: {
        xAxis: {
          type: 'category',
          data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
        },
        yAxis: {
          type: 'value',
          axisLabel: {
            formatter: '{value}%'
          }
        },
        series: [{
          data: [85, 88, 92, 90, 95, 93],
          type: 'line',
          smooth: true
        }]
      }
    },
    {
      id: '2',
      type: 'chart',
      title: 'Property Types Distribution',
      description: 'Distribution of property types in the portfolio',
      dataSource: 'properties',
      selectedColumns: ['type'],
      options: {
        tooltip: {
          trigger: 'item'
        },
        series: [{
          type: 'pie',
          radius: '50%',
          data: [
            { value: 1048, name: 'Residential' },
            { value: 735, name: 'Commercial' },
            { value: 580, name: 'Industrial' }
          ]
        }]
      }
    },
    {
      id: '3',
      type: 'chart',
      title: 'Maintenance Status',
      description: 'Current maintenance requests by priority',
      dataSource: 'maintenance',
      selectedColumns: ['priority'],
      options: {
        xAxis: {
          type: 'category',
          data: ['High', 'Medium', 'Low']
        },
        yAxis: {
          type: 'value'
        },
        series: [{
          data: [12, 25, 8],
          type: 'bar'
        }]
      }
    }
  ]
};

export default function EditDashboardPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [dashboardName, setDashboardName] = useState(mockDashboard.name);
  const [description, setDescription] = useState(mockDashboard.description);
  const [module, setModule] = useState(mockDashboard.module);
  const [widgets, setWidgets] = useState<Widget[]>(mockDashboard.widgets);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async () => {
    setIsLoading(true);
    setError(null);

    try {
      // TODO: Implement actual save functionality
      console.log('Saving dashboard:', {
        id: params.id,
        name: dashboardName,
        description,
        module,
        widgets
      });

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      router.push(`/dashboard/studio/design-dashboards/${params.id}/view`);
    } catch (err) {
      setError('Failed to save dashboard. Please try again.');
      console.error('Error saving dashboard:', err);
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
          <h1 className="text-2xl font-bold">Edit Dashboard</h1>
        </div>
        <Button onClick={handleSave} disabled={isLoading}>
          {isLoading ? 'Saving...' : 'Save Changes'}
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