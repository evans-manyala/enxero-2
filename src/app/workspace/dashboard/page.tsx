"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Plus, X } from "lucide-react";

import { Responsive, WidthProvider } from "react-grid-layout";
import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";
import { ChartBuilderDialog } from '@/components/charts/ChartBuilderDialog';
import { DashboardWidget } from '@/components/charts/DashboardWidget';
import type { ExtendedChartConfig, ChartConfig } from '@/types/ui/charts';

const ResponsiveGridLayout = WidthProvider(Responsive);

interface DashboardItem {
  i: string;
  x: number;
  y: number;
  w: number;
  h: number;
  config: ExtendedChartConfig;
  data: unknown[];
}

export default function DashboardPage() {
  const [dashboardItems, setDashboardItems] = useState<DashboardItem[]>([]);
  const [isChartBuilderOpen, setIsChartBuilderOpen] = useState(false);
  const [_initialChartConfig] = useState<ChartConfig | null>(null);

  const handleChartAdded = (config: ChartConfig) => {
    const newWidgetId = `widget-${Date.now()}`;
    const extendedConfig: ExtendedChartConfig = {
      ...config,
      type: config.chartType
    };
    const newWidgetItem: DashboardItem = {
      i: newWidgetId,
      x: (dashboardItems.length * 6) % 12,
      y: Math.floor((dashboardItems.length * 6) / 12) * 4,
      w: 6,
      h: 8,
      config: extendedConfig,
      data: [], // You can provide sample data or real data here
    };
    setDashboardItems([...dashboardItems, newWidgetItem]);
    setIsChartBuilderOpen(false);
  };

  const handleDeleteItem = (itemId: string) => {
    setDashboardItems(dashboardItems.filter(item => item.i !== itemId));
  };

  return (
    <div className="space-y-6 p-6">
      <div className="container space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-sm text-muted-foreground mt-1">Monitor your daily activities with custom widgets</p>
          </div>
        </div>
        <div className="space-y-6 p-6">
          <div className="flex items-center justify-between mb-4">
            <div></div>
            <Button className="flex items-center gap-2" onClick={() => setIsChartBuilderOpen(true)}>
              <Plus className="h-4 w-4" />
              Add Chart
            </Button>
          </div>
          <div className="relative min-h-[600px] bg-grid-pattern" style={{
            backgroundImage: `radial-gradient(circle at center, rgba(0, 0, 0, 0.08) 1px, transparent 1px)`,
            backgroundSize: '10px 10px'
          }}>
            <ResponsiveGridLayout
              className="layout w-full"
              layouts={{
                lg: dashboardItems.map(item => ({
                  i: item.i,
                  x: item.x,
                  y: item.y,
                  w: item.w,
                  h: item.h,
                  minW: 3,
                  minH: 6
                }))
              }}
              breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
              cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}
              rowHeight={50}
              isDraggable
              isResizable
              margin={[10, 10]}
              containerPadding={[10, 10]}
              useCSSTransforms={true}
              compactType={null}
              preventCollision={true}
            >
              {dashboardItems.map(item => (
                <div key={item.i} className="h-full">
                  <Card className="h-full flex flex-col">
                    <CardHeader className="flex-none flex flex-row items-center justify-between">
                      <CardTitle>{item.config.title || item.config.xAxis || 'Chart Widget'}</CardTitle>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 text-red-500 hover:bg-red-500/10"
                        onClick={() => handleDeleteItem(item.i)}
                        onMouseDown={e => e.stopPropagation()}
                        onTouchStart={e => e.stopPropagation()}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </CardHeader>
                    <CardContent className="flex-1">
                      <DashboardWidget config={item.config} widgetData={item.data} height="100%" />
                    </CardContent>
                  </Card>
                </div>
              ))}
            </ResponsiveGridLayout>
          </div>
        </div>
        <ChartBuilderDialog
          isOpen={isChartBuilderOpen}
          onClose={() => setIsChartBuilderOpen(false)}
          tableData={[]}
          columns={[]}
          onAddWidget={handleChartAdded}
          initialConfig={_initialChartConfig}
        />
      </div>
    </div>
  );
} 