'use client';

import React from 'react';
import { Card } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { ArrowLeft, Share2, Download, Edit2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import ReactECharts from 'echarts-for-react';

// Mock data for demonstration
const mockDashboard = {
  id: '1',
  name: 'Property Portfolio Overview',
  description: 'Comprehensive view of all properties, their status, and key metrics',
  module: 'Property',
  widgets: [
    {
      id: '1',
      type: 'chart',
      title: 'Property Types Distribution',
      description: 'Distribution of property types in the portfolio',
      dataSource: 'properties',
      selectedColumns: ['type'],
      options: {
        tooltip: {
          trigger: 'item',
          formatter: '{b}: {c} ({d}%)'
        },
        legend: {
          orient: 'vertical',
          left: 'left'
        },
        series: [{
          type: 'pie',
          radius: '50%',
          data: [
            { value: 1048, name: 'Residential' },
            { value: 735, name: 'Commercial' },
            { value: 580, name: 'Industrial' },
            { value: 484, name: 'Mixed-Use' }
          ],
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: 'rgba(0, 0, 0, 0.5)'
            }
          }
        }]
      }
    },
    {
      id: '2',
      type: 'chart',
      title: 'Occupancy Rate Trend',
      description: 'Monthly occupancy rate trend for all properties',
      dataSource: 'properties',
      selectedColumns: ['occupancy_rate'],
      options: {
        tooltip: {
          trigger: 'axis'
        },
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
          smooth: true,
          areaStyle: {
            opacity: 0.1
          }
        }]
      }
    },
    {
      id: '3',
      type: 'chart',
      title: 'Property Value Distribution',
      description: 'Distribution of property values across the portfolio',
      dataSource: 'properties',
      selectedColumns: ['value'],
      options: {
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow'
          }
        },
        xAxis: {
          type: 'category',
          data: ['<$1M', '$1M-$5M', '$5M-$10M', '$10M-$20M', '>$20M']
        },
        yAxis: {
          type: 'value'
        },
        series: [{
          data: [120, 200, 150, 80, 70],
          type: 'bar',
          showBackground: true,
          backgroundStyle: {
            color: 'rgba(180, 180, 180, 0.2)'
          }
        }]
      }
    },
    {
      id: '4',
      type: 'chart',
      title: 'Maintenance Status',
      description: 'Current maintenance requests by priority',
      dataSource: 'maintenance',
      selectedColumns: ['priority'],
      options: {
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow'
          }
        },
        xAxis: {
          type: 'category',
          data: ['High', 'Medium', 'Low']
        },
        yAxis: {
          type: 'value'
        },
        series: [{
          data: [12, 25, 8],
          type: 'bar',
          itemStyle: {
            color: function(params: { dataIndex: number }) {
              const colors = ['#ff4d4f', '#faad14', '#52c41a'];
              return colors[params.dataIndex];
            }
          }
        }]
      }
    },
    {
      id: '5',
      type: 'chart',
      title: 'Revenue by Property Type',
      description: 'Monthly revenue breakdown by property type',
      dataSource: 'finance',
      selectedColumns: ['property_type', 'revenue'],
      options: {
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'cross'
          }
        },
        legend: {
          data: ['Residential', 'Commercial', 'Industrial', 'Mixed-Use']
        },
        xAxis: {
          type: 'category',
          data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
        },
        yAxis: {
          type: 'value'
        },
        series: [
          {
            name: 'Residential',
            type: 'line',
            data: [320, 332, 301, 334, 390, 330]
          },
          {
            name: 'Commercial',
            type: 'line',
            data: [220, 182, 191, 234, 290, 330]
          },
          {
            name: 'Industrial',
            type: 'line',
            data: [150, 232, 201, 154, 190, 330]
          },
          {
            name: 'Mixed-Use',
            type: 'line',
            data: [98, 77, 101, 99, 40, 30]
          }
        ]
      }
    },
    {
      id: '6',
      type: 'chart',
      title: 'Tenant Satisfaction Score',
      description: 'Average tenant satisfaction scores by property type',
      dataSource: 'tenants',
      selectedColumns: ['property_type', 'satisfaction_score'],
      options: {
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow'
          }
        },
        xAxis: {
          type: 'category',
          data: ['Residential', 'Commercial', 'Industrial', 'Mixed-Use']
        },
        yAxis: {
          type: 'value',
          min: 0,
          max: 5
        },
        series: [{
          data: [4.2, 4.5, 4.0, 4.3],
          type: 'bar',
          itemStyle: {
            color: '#1890ff'
          }
        }]
      }
    }
  ]
};

export default function ViewDashboardPage({ params }: { params: { id: string } }) {
  const router = useRouter();

  const handleExport = () => {
    // TODO: Implement export functionality
    console.log('Exporting dashboard...');
  };

  const handleShare = () => {
    // TODO: Implement share functionality
    console.log('Sharing dashboard...');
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
          <div>
            <h1 className="text-2xl font-bold">{mockDashboard.name}</h1>
            <p className="text-sm text-muted-foreground">{mockDashboard.description}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" onClick={handleShare}>
            <Share2 className="mr-2 h-4 w-4" />
            Share
          </Button>
          <Button variant="outline" onClick={handleExport}>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button onClick={() => router.push(`/workspace/studio/design-dashboards/${params.id}/edit`)}>
            <Edit2 className="mr-2 h-4 w-4" />
            Edit
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockDashboard.widgets.map((widget) => (
          <Card key={widget.id} className="p-6">
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold">{widget.title}</h3>
                <p className="text-sm text-muted-foreground">{widget.description}</p>
              </div>
              {widget.type === 'chart' && (
                <div className="h-[300px]">
                  <ReactECharts
                    option={widget.options}
                    style={{ height: '100%' }}
                    opts={{ renderer: 'svg' }}
                  />
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
} 