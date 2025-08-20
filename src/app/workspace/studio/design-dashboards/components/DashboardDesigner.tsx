'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Textarea } from '@/components/ui/textarea';
import { Plus, Trash2, Settings2, BarChart3, LineChart, Table2, List } from 'lucide-react';
import { EChartsOption } from 'echarts';
import ReactECharts from 'echarts-for-react';

interface Widget {
  id: string;
  type: 'chart' | 'table' | 'metric' | 'list';
  title: string;
  description: string;
  dataSource: string;
  selectedColumns: string[];
  options: EChartsOption;
}

interface DashboardDesignerProps {
  initialWidgets?: Widget[];
  onWidgetsChange?: (widgets: Widget[]) => void;
  isLoading?: boolean;
}

export function DashboardDesigner({
  initialWidgets = [],
  onWidgetsChange,
  isLoading = false
}: DashboardDesignerProps) {
  const [widgets, setWidgets] = useState<Widget[]>(initialWidgets);
  const [selectedWidget, setSelectedWidget] = useState<Widget | null>(null);

  const handleAddWidget = () => {
    const newWidget: Widget = {
      id: `widget-${Date.now()}`,
      type: 'chart',
      title: 'New Widget',
      description: 'Widget description',
      dataSource: 'properties',
      selectedColumns: [],
      options: {
        tooltip: {
          trigger: 'axis'
        },
        xAxis: {
          type: 'category',
          data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
        },
        yAxis: {
          type: 'value'
        },
        series: [{
          data: [150, 230, 224, 218, 135, 147, 260],
          type: 'line'
        }]
      }
    };

    const updatedWidgets = [...widgets, newWidget];
    setWidgets(updatedWidgets);
    if (onWidgetsChange) {
      onWidgetsChange(updatedWidgets);
    }
  };

  const handleDeleteWidget = (widgetId: string) => {
    const updatedWidgets = widgets.filter(w => w.id !== widgetId);
    setWidgets(updatedWidgets);
    if (onWidgetsChange) {
      onWidgetsChange(updatedWidgets);
    }
  };

  const handleSelectWidget = (widget: Widget) => {
    setSelectedWidget(widget);
  };

  const getWidgetIcon = (type: string) => {
    switch (type) {
      case 'chart':
        return <BarChart3 className="h-4 w-4" />;
      case 'table':
        return <Table2 className="h-4 w-4" />;
      case 'metric':
        return <LineChart className="h-4 w-4" />;
      case 'list':
        return <List className="h-4 w-4" />;
      default:
        return <BarChart3 className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold">Dashboard Widgets</h2>
        <Button onClick={handleAddWidget} disabled={isLoading}>
          <Plus className="mr-2 h-4 w-4" />
          Add Widget
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {widgets.map((widget) => (
          <Card key={widget.id} className="p-4">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center space-x-2">
                {getWidgetIcon(widget.type)}
                <h3 className="font-medium">{widget.title}</h3>
              </div>
              <div className="flex space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSelectWidget(widget)}
                >
                  <Settings2 className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDeleteWidget(widget.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <p className="text-sm text-gray-500 mb-4">{widget.description}</p>
            <div className="h-48">
              <ReactECharts option={widget.options} style={{ height: '100%' }} />
            </div>
          </Card>
        ))}
      </div>

      {selectedWidget && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Widget Settings</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Title</label>
              <input
                type="text"
                value={selectedWidget.title}
                onChange={(e) => {
                  const updatedWidgets = widgets.map(w =>
                    w.id === selectedWidget.id
                      ? { ...w, title: e.target.value }
                      : w
                  );
                  setWidgets(updatedWidgets);
                  if (onWidgetsChange) {
                    onWidgetsChange(updatedWidgets);
                  }
                }}
                className="w-full p-2 border rounded"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Description</label>
              <Textarea
                value={selectedWidget.description}
                onChange={(e) => {
                  const updatedWidgets = widgets.map(w =>
                    w.id === selectedWidget.id
                      ? { ...w, description: e.target.value }
                      : w
                  );
                  setWidgets(updatedWidgets);
                  if (onWidgetsChange) {
                    onWidgetsChange(updatedWidgets);
                  }
                }}
              />
            </div>
          </div>
        </Card>
      )}
    </div>
  );
} 