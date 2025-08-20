'use client';

import React from 'react';
import { Card } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Plus, BarChart2, Building2, DollarSign, Users, Wrench } from 'lucide-react';
import { useRouter } from 'next/navigation';

// Mock data for demonstration
const mockDashboards = [
  {
    id: '1',
    name: 'Property Portfolio Overview',
    description: 'Comprehensive view of all properties, their status, and key metrics',
    module: 'Property',
    widgets: 6,
    lastUpdated: '2024-03-07',
    icon: Building2
  },
  {
    id: '2',
    name: 'Financial Performance',
    description: 'Revenue, expenses, and profitability metrics across all properties',
    module: 'Finance',
    widgets: 5,
    lastUpdated: '2024-03-07',
    icon: DollarSign
  },
  {
    id: '3',
    name: 'Tenant Analytics',
    description: 'Tenant occupancy rates, satisfaction scores, and lease analytics',
    module: 'Tenant',
    widgets: 4,
    lastUpdated: '2024-03-07',
    icon: Users
  },
  {
    id: '4',
    name: 'Maintenance Status',
    description: 'Real-time maintenance requests, preventive maintenance schedule, and issue tracking',
    module: 'Property',
    widgets: 3,
    lastUpdated: '2024-03-07',
    icon: Wrench
  },
  {
    id: '5',
    name: 'Market Analysis',
    description: 'Local market trends, competitor analysis, and property valuations',
    module: 'Property',
    widgets: 4,
    lastUpdated: '2024-03-07',
    icon: BarChart2
  }
];

export default function DesignDashboardsPage() {
  const router = useRouter();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Design Dashboards</h1>
        <Button onClick={() => router.push('/workspace/studio/design-dashboards/create')}>
          <Plus className="mr-2 h-4 w-4" />
          Create Dashboard
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockDashboards.map((dashboard) => {
          const Icon = dashboard.icon;
          return (
            <Card
              key={dashboard.id}
              className="p-6 hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => router.push(`/workspace/studio/design-dashboards/${dashboard.id}/view`)}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{dashboard.name}</h3>
                      <p className="text-sm text-muted-foreground">{dashboard.module}</p>
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {dashboard.widgets} widgets
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  {dashboard.description}
                </p>
                <div className="text-xs text-muted-foreground">
                  Last updated: {dashboard.lastUpdated}
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
} 