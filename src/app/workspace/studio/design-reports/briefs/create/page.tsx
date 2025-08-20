"use client";

import { Button } from '@/components/ui/unified';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/unified';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from '@/components/ui/unified';
import { Textarea } from "@/components/ui/textarea";
import { Pen, Maximize2, Save, FileDown, Eye } from "lucide-react";
import { useState, useCallback } from "react";
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { useDrag, useDrop } from 'react-dnd';
import dynamic from 'next/dynamic';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { Checkbox } from "@/components/ui/checkbox";
import ReactECharts from 'echarts-for-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

// Import CSS after dynamic imports
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

// Create a wrapper component for the grid layout
const GridLayoutWrapper = dynamic(
  () => import('./components/GridLayoutWrapper'),
  { 
    ssr: false,
    loading: () => <div>Loading...</div>
  }
);

interface Layout {
  i: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

interface Section {
  id: string;
  type: 'chart' | 'text';
  title: string;
  content: string;
  chartData?: {
    tooltip?: {
      trigger?: string;
      formatter?: string;
      axisPointer?: {
        type?: string;
      };
    };
    legend?: {
      orient?: string;
      left?: string;
      bottom?: number;
      itemWidth?: number;
      itemHeight?: number;
      textStyle?: {
        fontSize?: number;
        overflow?: string;
        width?: number;
      };
      data?: string[];
    };
    series?: Array<{
      type: string;
      name?: string;
      data: Array<{ value: number; name: string }> | number[];
      radius?: string;
      center?: string[];
      label?: { show: boolean };
      labelLine?: { show: boolean };
      smooth?: boolean;
      areaStyle?: {
        opacity: number;
      };
      showBackground?: boolean;
      backgroundStyle?: {
        color: string;
      };
      itemStyle?: {
        color?: string | ((params: { dataIndex: number }) => string);
      };
      emphasis?: {
        itemStyle?: {
          shadowBlur?: number;
          shadowOffsetX?: number;
          shadowColor?: string;
        };
      };
    }>;
    xAxis?: {
      type: string;
      data: string[];
    };
    yAxis?: {
      type: string;
      min?: number;
      max?: number;
      axisLabel?: {
        formatter?: string;
      };
    };
    grid?: {
      left?: number;
      right?: number;
      top?: number;
      bottom?: number;
      containLabel?: boolean;
    };
  };
  x: number;
  y: number;
  w: number;
  h: number;
}

interface ChartWidget {
  id: string;
  title: string;
  type: string;
  data: {
    tooltip?: {
      trigger?: string;
      formatter?: string;
      axisPointer?: {
        type?: string;
      };
    };
    legend?: {
      orient?: string;
      left?: string;
      bottom?: number;
      itemWidth?: number;
      itemHeight?: number;
      textStyle?: {
        fontSize?: number;
        overflow?: string;
        width?: number;
      };
      data?: string[];
    };
    series?: Array<{
      type: string;
      name?: string;
      data: Array<{ value: number; name: string }> | number[];
      radius?: string;
      center?: string[];
      label?: { show: boolean };
      labelLine?: { show: boolean };
      smooth?: boolean;
      areaStyle?: {
        opacity: number;
      };
      showBackground?: boolean;
      backgroundStyle?: {
        color: string;
      };
      itemStyle?: {
        color?: string | ((params: { dataIndex: number }) => string);
      };
      emphasis?: {
        itemStyle?: {
          shadowBlur?: number;
          shadowOffsetX?: number;
          shadowColor?: string;
        };
      };
    }>;
    xAxis?: {
      type: string;
      data: string[];
    };
    yAxis?: {
      type: string;
      min?: number;
      max?: number;
      axisLabel?: {
        formatter?: string;
      };
    };
    grid?: {
      left?: number;
      right?: number;
      top?: number;
      bottom?: number;
      containLabel?: boolean;
    };
  };
}

interface DragItem {
  id: string;
  type: string;
}

interface DropResult {
  id: string;
  type: string;
}

// Mock data for charts - using actual chart data from dashboard
const mockCharts: ChartWidget[] = [];

const DraggableChart = ({ chart }: { chart: ChartWidget }) => {
  const [{ isDragging }, drag] = useDrag<DragItem, DropResult, { isDragging: boolean }>(() => ({
    type: 'chart',
    item: { id: chart.id, type: 'chart' },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }));

  // Clone chart data and adjust legend for small containers
  let chartOption = {
    ...chart.data,
    legend: {
      ...chart.data.legend,
      orient: 'horizontal',
      left: 'center',
      bottom: 10,
      top: undefined,
      right: undefined,
      itemWidth: 12,
      itemHeight: 12,
      textStyle: {
        fontSize: 12,
        overflow: 'truncate',
        width: 80,
      },
    },
    grid: {
      ...chart.data.grid,
      left: 16,
      right: 16,
      top: 24,
      bottom: 48,
      containLabel: true,
    },
  };

  // If pie chart, adjust center and radius to avoid legend overlap and remove label lines/text
  if (chart.type === 'pie' && chartOption.series && Array.isArray(chartOption.series)) {
    chartOption = {
      ...chartOption,
      series: chartOption.series.map((s) => ({
        ...s,
        center: ['50%', '38%'],
        radius: '38%',
        label: { show: false },
        labelLine: { show: false },
      })),
    };
  }

  return (
    <div
      ref={drag as unknown as React.RefObject<HTMLDivElement>}
      className={`w-full h-full flex items-center justify-center p-2 bg-white rounded-md overflow-auto ${isDragging ? 'opacity-50' : ''}`}
      style={{ minHeight: 160, minWidth: 0 }}
    >
      <div className="w-full h-full flex items-center justify-center" style={{ minWidth: 0, minHeight: 0 }}>
        <ReactECharts
          option={chartOption}
          style={{ height: '140px', width: '100%' }}
          opts={{ renderer: 'svg' }}
        />
      </div>
    </div>
  );
};

const DroppableArea = ({ onDrop, children }: { onDrop: (item: DragItem) => void; children: React.ReactNode }) => {
  const [{ isOver }, drop] = useDrop<DragItem, DropResult, { isOver: boolean }>(() => ({
    accept: 'chart',
    drop: (item) => {
      onDrop(item);
      return { id: item.id, type: item.type };
    },
    collect: (monitor) => ({
      isOver: !!monitor.isOver(),
    }),
  }));

  return (
    <div
      ref={drop as unknown as React.RefObject<HTMLDivElement>}
      className={`min-h-[500px] p-4 border-2 border-dashed rounded-lg ${
        isOver ? 'border-primary bg-primary/5' : 'border-muted'
      }`}
    >
      {children}
    </div>
  );
};

const SectionEditor = ({ section, onContentChange, onTitleChange }: { section: Section; onContentChange: (content: string) => void; onTitleChange: (title: string) => void }) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editedContent, setEditedContent] = useState(section.content);
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [tempTitle, setTempTitle] = useState(section.title);

  const handleSaveContent = () => {
    onContentChange(editedContent);
    setIsDialogOpen(false);
  };

  const handleTitleSubmit = () => {
    onTitleChange(tempTitle);
    setIsEditingTitle(false);
  };

  const handleStartEditing = () => {
    setTempTitle(section.title);
    setIsEditingTitle(true);
  };

  return (
    <div className="relative h-full flex flex-col">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          {isEditingTitle ? (
            <Input
              value={tempTitle}
              onChange={(e) => setTempTitle(e.target.value)}
              onBlur={handleTitleSubmit}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleTitleSubmit();
                } else if (e.key === 'Escape') {
                  setIsEditingTitle(false);
                  setTempTitle(section.title);
                }
              }}
              autoFocus
              className="h-8 w-auto max-w-[200px]"
            />
          ) : (
            <>
              <h3 className="font-medium">
                {section.title || "Untitled Section"}
              </h3>
              <Button
                size="icon"
                variant="ghost"
                className="h-6 w-6"
                onClick={handleStartEditing}
                title="Edit title"
              >
                <Pen className="h-4 w-4" />
              </Button>
            </>
          )}
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button size="icon" variant="ghost" className="h-6 w-6">
              <Maximize2 className="h-4 w-4" />
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Edit Content</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <Textarea
                value={editedContent}
                onChange={(e) => setEditedContent(e.target.value)}
                className="min-h-[300px]"
                placeholder="Enter your text here..."
              />
              <div className="flex justify-end">
                <Button onClick={handleSaveContent}>Save</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      <Textarea
        value={section.content}
        onChange={(e) => onContentChange(e.target.value)}
        className="flex-1 resize-none"
        placeholder="Enter your text here..."
      />
    </div>
  );
};

export default function CreateBriefPage() {
  const [briefName, setBriefName] = useState("");
  const [briefDescription, setBriefDescription] = useState("");
  const [sections, setSections] = useState<Section[]>([]);
  const [selectedSection, setSelectedSection] = useState<Section | null>(null);
  const [selectedCharts, setSelectedCharts] = useState<string[]>([]);
  const [showCharts, setShowCharts] = useState(true);

  const handleDrop = useCallback((item: DragItem) => {
    const chart = mockCharts.find(c => c.id === item.id);
    if (chart) {
      const newSection: Section = {
        id: `section-${Date.now()}`,
        type: 'chart',
        title: chart.title,
        content: "",
        chartData: chart.data,
        x: 0,
        y: sections.length,
        w: 6,
        h: 4
      };
      setSections([...sections, newSection]);
      setSelectedCharts([...selectedCharts, chart.id]);
    }
  }, [sections, selectedCharts]);

  const handleAddTextSection = () => {
    const newSection: Section = {
      id: `section-${Date.now()}`,
      type: 'text',
      title: "",
      content: "",
      x: 0,
      y: sections.length,
      w: 12,
      h: 4
    };
    setSections([...sections, newSection]);
  };

  const handleContentChange = (sectionId: string, content: string) => {
    setSections(sections.map(section =>
      section.id === sectionId
        ? { ...section, content }
        : section
    ));
  };

  const handleTitleChange = (sectionId: string, title: string) => {
    setSections(sections.map(section =>
      section.id === sectionId
        ? { ...section, title }
        : section
    ));
  };

  const handleRemoveSection = (sectionId: string) => {
    setSections(sections.filter(section => section.id !== sectionId));
    if (selectedSection?.id === sectionId) {
      setSelectedSection(null);
    }
  };

  const handleExportPDF = async () => {
    const doc = new jsPDF();
    const content = document.getElementById('brief-content');
    
    if (content) {
      const canvas = await html2canvas(content);
      const imgData = canvas.toDataURL('image/png');
      doc.addImage(imgData, 'PNG', 10, 10, 190, 277);
      doc.save('brief.pdf');
    }
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 py-6">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Create Brief</h1>
              <p className="text-sm text-muted-foreground mt-1">Add details for your new brief</p>
              <Button 
                variant="outline" 
                className="mt-2"
                onClick={() => setShowCharts(!showCharts)}
              >
                {showCharts ? 'Hide Available Charts' : 'Show Available Charts'}
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" className="flex items-center gap-2">
                <Eye className="h-4 w-4" />
                Preview
              </Button>
              <Button variant="outline" onClick={handleExportPDF} className="flex items-center gap-2">
                <FileDown className="h-4 w-4" />
                Export PDF
              </Button>
              <Button className="flex items-center gap-2">
                <Save className="h-4 w-4" />
                Save Brief
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-6 items-stretch h-full">
            {/* Chart Picker Sidebar */}
            {showCharts && (
              <div className="col-span-4 flex flex-col">
                <Card className="h-full flex flex-col">
                  <CardHeader className="flex-none">
                    <CardTitle>Available Charts</CardTitle>
                    <CardDescription>Select or drag charts to add to your brief</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 overflow-hidden">
                    <div className="h-full overflow-y-auto pr-2">
                      <div className="sticky top-0 z-10 bg-white pt-2 pb-2">
                        <Button variant="outline" className="w-full" onClick={handleAddTextSection}>
                          Add Text Section
                        </Button>
                      </div>
                      <div className="space-y-4 mt-4">
                        {mockCharts.length === 0 ? (
                          <div className="text-center text-muted-foreground py-8">No charts available.</div>
                        ) : (
                          mockCharts.map((chart) => (
                            <Card key={chart.id} className="overflow-hidden">
                              <div className="p-4">
                                <div className="flex items-center gap-2 mb-3">
                                  <Checkbox
                                    checked={selectedCharts.includes(chart.id)}
                                    onCheckedChange={(checked) => {
                                      if (checked) {
                                        setSelectedCharts([...selectedCharts, chart.id]);
                                        handleDrop({ id: chart.id, type: 'chart' });
                                      } else {
                                        setSelectedCharts(selectedCharts.filter(id => id !== chart.id));
                                      }
                                    }}
                                  />
                                  <h3 className="font-medium text-sm">{chart.title}</h3>
                                </div>
                                <div className="h-[180px] w-full bg-muted/10 rounded-md flex items-center justify-center overflow-auto p-2">
                                  <DraggableChart chart={chart} />
                                </div>
                              </div>
                            </Card>
                          ))
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Main Content Area */}
            <div className={showCharts ? "col-span-8 h-full flex flex-col" : "col-span-12 h-full flex flex-col"}>
              <Card className="h-full flex flex-col">
                <CardHeader>
                  <CardTitle>Brief Composition</CardTitle>
                  <CardDescription>Arrange your brief sections</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 min-h-0 flex flex-col">
                  <div className="space-y-4 flex-1 min-h-0 flex flex-col">
                    <div className="space-y-2">
                      <Input
                        placeholder="Brief Title"
                        value={briefName}
                        onChange={(e) => setBriefName(e.target.value)}
                      />
                      <Textarea
                        placeholder="Brief Description"
                        value={briefDescription}
                        onChange={(e) => setBriefDescription(e.target.value)}
                      />
                    </div>
                    <DroppableArea onDrop={handleDrop}>
                      <div id="brief-content" className="min-h-[500px]">
                        <GridLayoutWrapper
                          className="layout w-full"
                          layouts={{
                            lg: sections.map(section => ({
                              i: section.id,
                              x: section.x,
                              y: section.y,
                              w: section.w,
                              h: section.h,
                            }))
                          }}
                          breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
                          cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}
                          rowHeight={100}
                          isDraggable
                          isResizable
                          onLayoutChange={(layout: Layout[]) => {
                            setSections(sections.map(section => {
                              const newLayout = layout.find((l: Layout) => l.i === section.id);
                              if (newLayout) {
                                return {
                                  ...section,
                                  x: newLayout.x,
                                  y: newLayout.y,
                                  w: newLayout.w,
                                  h: newLayout.h
                                };
                              }
                              return section;
                            }));
                          }}
                          margin={[16, 16]}
                          containerPadding={[16, 16]}
                        >
                          {sections.map((section) => (
                            <div key={section.id} className="h-full">
                              <Card className="h-full flex flex-col">
                                <CardHeader className="flex-none">
                                  <div className="flex items-center justify-between">
                                    <CardTitle>{section.title}</CardTitle>
                                    <Button
                                      onClick={() => handleRemoveSection(section.id)}
                                      size="sm"
                                      variant="ghost"
                                      className="text-destructive"
                                    >
                                      Remove
                                    </Button>
                                  </div>
                                </CardHeader>
                                <CardContent className="flex-1 min-h-0">
                                  {section.type === 'text' ? (
                                    <SectionEditor
                                      section={section}
                                      onContentChange={(content) => handleContentChange(section.id, content)}
                                      onTitleChange={(title) => handleTitleChange(section.id, title)}
                                    />
                                  ) : (
                                    <div className="h-full">
                                      <ReactECharts
                                        option={section.chartData}
                                        style={{ height: '100%', width: '100%' }}
                                        opts={{ renderer: 'svg' }}
                                      />
                                    </div>
                                  )}
                                </CardContent>
                              </Card>
                            </div>
                          ))}
                        </GridLayoutWrapper>
                      </div>
                    </DroppableArea>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </DndProvider>
  );
} 