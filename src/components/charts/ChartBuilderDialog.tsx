"use client";

import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from '@/components/ui/unified';
import { Label } from '@/components/ui/unified';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Info } from "lucide-react";
import { BarChart } from "./BarChart";
import { PieChart } from "./PieChart";
import { LineChart } from "./LineChart";
import { AreaChart } from "./AreaChart";
import { KPI } from "./KPI";
import { ColorPicker } from "@/components/theme/ColorPicker";
import { TableRow, ChartType, ChartConfig, ChartBuilderDialogProps } from "@/types/ui/charts";

export function ChartBuilderDialog({
  isOpen,
  onClose,
  tableData,
  columns,
  onAddWidget,
  initialConfig,
}: ChartBuilderDialogProps) {
  const defaultConfig: ChartConfig = {
    chartType: "barchart",
    xAxis: "",
    yAxis: "",
    barColor: "#4CAF50",
    lineColor: "#2196F3",
    lineWidth: 2,
    showSymbol: true,
    areaColor: "#2196F3",
    areaOpacity: 0.3,
    radius: 150,
    center: "50%",
    colors: ["#4CAF50", "#2196F3", "#FFC107", "#F44336", "#9C27B0"],
    labelColor: "#666",
    labelFontSize: 12,
    xAxisLabel: "",
    yAxisLabel: "",
    textColor: "#666",
    showGrid: true,
    showTooltip: true,
    showLegend: true,
    animationDuration: 1000,
    min: 0,
    max: 100,
    axisLabelColor: "#666",
    showPointer: true,
    valuePrefix: "",
    valueSuffix: "",
    backgroundColor: "#fff",
    fontSize: 24,
    showTrendIndicator: true,
    gaugeColor: "#4CAF50",
    smooth: true,
    opacity: 0.3,
    gridColor: "#f0f0f0",
  };

  const [config, setConfig] = useState<ChartConfig>(initialConfig || defaultConfig);

  const renderChartPreview = () => {
    if (!config.xAxis || !config.yAxis) {
      return (
        <div className="flex items-center justify-center h-full text-muted-foreground">
          Select X and Y axes to preview the chart
        </div>
      );
    }

    // After this point, xAxis and yAxis are guaranteed to be defined
    const xAxis = config.xAxis!;
    const yAxis = config.yAxis!;

    let chartData: { name: string; value: number }[] = [];
    if (
      (config.chartType === "barchart" || config.chartType === "stackedbarchart") &&
      config.aggregation && config.aggregation !== undefined && config.aggregation !== "none"
    ) {
      const processedData = tableData.reduce((acc, item) => {
        const xAxisValue = item[xAxis];
        const yAxisValue = Number(item[yAxis]);
        const key = String(xAxisValue ?? "");
        if (xAxisValue !== undefined && xAxisValue !== null && typeof xAxisValue !== "boolean" && yAxisValue !== undefined && !isNaN(yAxisValue)) {
          if (!acc[key]) {
            acc[key] = [];
          }
          acc[key].push(yAxisValue);
        }
        return acc;
      }, {} as Record<string, number[]>);

      chartData = Object.keys(processedData).map((key) => {
        const values = processedData[key];
        let value = 0;
        switch (config.aggregation) {
          case "sum":
            value = values.reduce((a: number, b: number) => a + b, 0);
            break;
          case "average":
            value = values.reduce((a: number, b: number) => a + b, 0) / values.length;
            break;
          case "count":
            value = values.length;
            break;
          case "min":
            value = Math.min(...values);
            break;
          case "max":
            value = Math.max(...values);
            break;
        }
        return { name: key, value };
      });
    } else if (config.chartType === "barchart" || config.chartType === "stackedbarchart") {
      chartData = tableData.map((item) => ({
        name: String(item[xAxis] ?? ""),
        value: Number(item[yAxis] ?? 0),
      }));
    }

    // Helper for single value extraction (Gauge, KPI)
    const getStringOrNumber = (row: TableRow, key: string): string | number => {
      const val = row?.[key];
      if (typeof val === "string" || typeof val === "number") return val;
      if (typeof val === "boolean") return val ? 1 : 0;
      return "";
    };

    switch (config.chartType) {
      case "barchart":
        return (
          <BarChart
            data={chartData}
            xAxis={config.xAxis || ""}
            yAxis={config.yAxis || ""}
            height={400}
            barColor={config.barColor}
            xAxisLabel={config.xAxisLabel || config.xAxis}
            yAxisLabel={config.yAxisLabel || config.yAxis}
            showGrid={config.showGrid}
            showLegend={config.showLegend}
            showTooltip={config.showTooltip}
            textColor={config.textColor}
            xAxisRotation={config.xAxisRotation}
            yAxisTickCount={config.yAxisTickCount}
          />
        );
      case "linechart": {
        const lineData = (config.xAxis && config.yAxis)
          ? tableData.map((item) => ({
              name: String(item[xAxis] ?? ""),
              value: Number(item[yAxis] ?? 0),
            }))
          : [];
        return (
          <LineChart
            data={lineData}
            xAxis={config.xAxis || ""}
            yAxis={config.yAxis || ""}
            height={400}
            lineColor={config.lineColor}
            lineWidth={config.lineWidth}
            showSymbol={config.showSymbol}
            showGrid={config.showGrid}
            showLegend={config.showLegend}
            textColor={config.textColor}
            xAxisLabel={config.xAxisLabel || config.xAxis}
            yAxisLabel={config.yAxisLabel || config.yAxis}
            showTooltip={config.showTooltip}
            animationDuration={config.animationDuration}
            smooth={config.smooth}
            opacity={config.opacity}
            gridColor={config.gridColor}
          />
        );
      }
      case "areachart": {
        const areaData = (config.xAxis && config.yAxis)
          ? tableData.map((item) => ({
              name: String(item[xAxis] ?? ""),
              value: Number(item[yAxis] ?? 0),
            }))
          : [];
        return (
          <AreaChart
            data={areaData}
            xAxis={config.xAxis || ""}
            yAxis={config.yAxis || ""}
            height={400}
            lineColor={config.lineColor}
            lineWidth={config.lineWidth}
            showSymbol={config.showSymbol}
            showGrid={config.showGrid}
            showLegend={config.showLegend}
            textColor={config.textColor}
            areaColor={config.areaColor}
            opacity={config.areaOpacity}
            smooth={true}
            xAxisLabel={config.xAxisLabel || config.xAxis}
            yAxisLabel={config.yAxisLabel || config.yAxis}
            showTooltip={config.showTooltip}
            animationDuration={config.animationDuration}
          />
        );
      }
      case "piechart": {
        const pieData = (config.xAxis && config.yAxis)
          ? tableData.map((item) => ({
              name: String(item[xAxis] ?? ""),
              value: Number(item[yAxis] ?? 0),
            }))
          : [];
        return (
          <PieChart
            data={pieData}
            height={400}
            radius={String(config.radius)}
            colors={config.colors}
            textColor={config.labelColor}
            showLabels={config.showLabels}
            labelPosition="outside"
            showLegend={config.showLegend}
            showTooltip={config.showTooltip}
            legendPosition="bottom"
            animationDuration={config.animationDuration}
          />
        );
      }
      case "kpi": {
        const value = getStringOrNumber(tableData[0] || {}, config.yAxis);
        return (
          <KPI
            value={value}
            prefix={config.valuePrefix}
            suffix={config.valueSuffix}
            valueColor={config.textColor}
            showTrend={config.showTrendIndicator}
            trend={0}
            comparison={{
              value: 0,
              label: "Previous Period"
            }}
          />
        );
      }
      default:
        return null;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/50">
      <div className="relative w-[80vw] h-[80vh] max-h-full bg-white rounded-lg shadow-lg flex flex-col">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold">Chart Builder</h2>
          <button
            onClick={onClose}
            className="p-1 rounded-md hover:bg-gray-100"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-gray-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        <div className="grid grid-cols-2 gap-8 p-6 flex-1 overflow-y-auto">
          {/* Left Side - Configuration Panel */}
          <div className="space-y-6 pr-4">
            {/* Add Title Input */}
            <div className="space-y-2">
              <Label>Chart Title</Label>
              <Input
                placeholder="Enter chart title"
                value={config.title || ''}
                onChange={(e) => setConfig({ ...config, title: e.target.value })}
              />
            </div>
          <div className="space-y-4">
              <div className="space-y-2">
                <Label>Chart Type</Label>
                <Select
                  value={config.chartType}
                  onValueChange={(value: ChartType) =>
                    setConfig({ ...config, chartType: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select chart type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="barchart">Bar Chart</SelectItem>
                    <SelectItem value="linechart">Line Chart</SelectItem>
                    <SelectItem value="piechart">Pie Chart</SelectItem>
                    <SelectItem value="areachart">Area Chart</SelectItem>
                    <SelectItem value="kpi">KPI</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Chart Type Specific Inputs */}
              {/* Bar Chart */}
              {config.chartType === "barchart" && (
                <>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label>X-Axis</Label>
                      <Popover>
                        <PopoverTrigger><Info className="h-4 w-4 text-muted-foreground" /></PopoverTrigger>
                        <PopoverContent>
                          <p className="text-sm">Categorical field for X-axis (e.g., Month, Region).</p>
                        </PopoverContent>
                      </Popover>
                    </div>
                    <Select
                      value={config.xAxis}
                      onValueChange={(value) => setConfig({ ...config, xAxis: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select X-axis" />
                      </SelectTrigger>
                      <SelectContent>
                        {columns.map((column) => (
                          <SelectItem key={column} value={column}>{column}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label>Y-Axis</Label>
                      <Popover>
                        <PopoverTrigger><Info className="h-4 w-4 text-muted-foreground" /></PopoverTrigger>
                        <PopoverContent>
                          <p className="text-sm">Numeric field for Y-axis (e.g., Sales, Units Sold).</p>
                        </PopoverContent>
                      </Popover>
                    </div>
                    <Select
                      value={config.yAxis}
                      onValueChange={(value) => setConfig({ ...config, yAxis: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select Y-axis" />
                      </SelectTrigger>
                      <SelectContent>
                        {columns.map((column) => (
                          <SelectItem key={column} value={column}>{column}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label>X-Axis Label</Label>
                      <Popover>
                        <PopoverTrigger><Info className="h-4 w-4 text-muted-foreground" /></PopoverTrigger>
                        <PopoverContent>
                          <p className="text-sm">Custom label for the X-axis.</p>
                        </PopoverContent>
                      </Popover>
                    </div>
                <Input
                      placeholder="Enter X-axis label"
                      value={config.xAxisLabel || ""}
                      onChange={(e) => setConfig({ ...config, xAxisLabel: e.target.value })}
                />
              </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label>Y-Axis Label</Label>
                      <Popover>
                        <PopoverTrigger><Info className="h-4 w-4 text-muted-foreground" /></PopoverTrigger>
                        <PopoverContent>
                          <p className="text-sm">Custom label for the Y-axis.</p>
                        </PopoverContent>
                      </Popover>
                    </div>
                  <Input
                      placeholder="Enter Y-axis label"
                      value={config.yAxisLabel || ""}
                      onChange={(e) => setConfig({ ...config, yAxisLabel: e.target.value })}
                  />
                </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label>X-Axis Tick Rotation</Label>
                      <Popover>
                        <PopoverTrigger><Info className="h-4 w-4 text-muted-foreground" /></PopoverTrigger>
                        <PopoverContent>
                          <p className="text-sm">Rotate X-axis labels to prevent overlap (0-90 degrees).</p>
                        </PopoverContent>
                      </Popover>
                    </div>
                  <Input
                    type="number"
                      min="0"
                      max="90"
                      placeholder="Enter rotation angle (0-90)"
                      value={config.xAxisRotation || 0}
                      onChange={(e) => setConfig({ ...config, xAxisRotation: Number(e.target.value) })}
                    />
              </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label>Y-Axis Tick Count</Label>
                      <Popover>
                        <PopoverTrigger><Info className="h-4 w-4 text-muted-foreground" /></PopoverTrigger>
                        <PopoverContent>
                          <p className="text-sm">Number of tick marks on Y-axis (0 for auto).</p>
                        </PopoverContent>
                      </Popover>
                    </div>
                    <Input
                      type="number"
                      min="0"
                      placeholder="Enter number of ticks (0 for auto)"
                      value={config.yAxisTickCount || 0}
                      onChange={(e) => setConfig({ ...config, yAxisTickCount: Number(e.target.value) })}
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label>Show Grid Lines</Label>
                      <Popover>
                        <PopoverTrigger><Info className="h-4 w-4 text-muted-foreground" /></PopoverTrigger>
                        <PopoverContent>
                          <p className="text-sm">Display grid lines for better readability.</p>
                        </PopoverContent>
                      </Popover>
                    </div>
                    <Select
                      value={config.showGrid ? "true" : "false"}
                      onValueChange={(value) => setConfig({ ...config, showGrid: value === "true" })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Show grid lines" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="true">Yes</SelectItem>
                        <SelectItem value="false">No</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <ColorPicker
                      label="Bar Color"
                      value={config.barColor || "#4CAF50"}
                      onChange={(value) => setConfig({ ...config, barColor: value })}
                    />
                  </div>
                </>
              )}

              {/* Line Chart */}
              {config.chartType === "linechart" && (
                <>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Label>X-Axis</Label>
                        <Popover>
                          <PopoverTrigger><Info className="h-4 w-4 text-muted-foreground" /></PopoverTrigger>
                          <PopoverContent>
                            <p className="text-sm">Categorical field for X-axis (e.g., Month, Region).</p>
                          </PopoverContent>
                        </Popover>
                      </div>
                      <Select
                        value={config.xAxis}
                        onValueChange={(value) => setConfig({ ...config, xAxis: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select X-axis" />
                        </SelectTrigger>
                        <SelectContent>
                          {columns.map((column) => (
                            <SelectItem key={column} value={column}>{column}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Label>Y-Axis</Label>
                        <Popover>
                          <PopoverTrigger><Info className="h-4 w-4 text-muted-foreground" /></PopoverTrigger>
                          <PopoverContent>
                            <p className="text-sm">Numeric field for Y-axis (e.g., Sales, Units Sold).</p>
                          </PopoverContent>
                        </Popover>
                      </div>
                      <Select
                        value={config.yAxis}
                        onValueChange={(value) => setConfig({ ...config, yAxis: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select Y-axis" />
                        </SelectTrigger>
                        <SelectContent>
                          {columns.map((column) => (
                            <SelectItem key={column} value={column}>{column}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Label>X-Axis Label</Label>
                        <Popover>
                          <PopoverTrigger><Info className="h-4 w-4 text-muted-foreground" /></PopoverTrigger>
                          <PopoverContent>
                            <p className="text-sm">Custom label for the X-axis.</p>
                          </PopoverContent>
                        </Popover>
                      </div>
                    <Input
                        placeholder="Enter X-axis label"
                        value={config.xAxisLabel || ""}
                        onChange={(e) => setConfig({ ...config, xAxisLabel: e.target.value })}
                    />
                  </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Label>Y-Axis Label</Label>
                        <Popover>
                          <PopoverTrigger><Info className="h-4 w-4 text-muted-foreground" /></PopoverTrigger>
                          <PopoverContent>
                            <p className="text-sm">Custom label for the Y-axis.</p>
                          </PopoverContent>
                        </Popover>
                      </div>
                    <Input
                        placeholder="Enter Y-axis label"
                        value={config.yAxisLabel || ""}
                        onChange={(e) => setConfig({ ...config, yAxisLabel: e.target.value })}
                    />
                  </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Label>X-Axis Tick Rotation</Label>
                        <Popover>
                          <PopoverTrigger><Info className="h-4 w-4 text-muted-foreground" /></PopoverTrigger>
                          <PopoverContent>
                            <p className="text-sm">Rotate X-axis labels to prevent overlap (0-90 degrees).</p>
                          </PopoverContent>
                        </Popover>
                      </div>
                    <Input
                        type="number"
                        min="0"
                        max="90"
                        placeholder="Enter rotation angle (0-90)"
                        value={config.xAxisRotation || 0}
                        onChange={(e) => setConfig({ ...config, xAxisRotation: Number(e.target.value) })}
                    />
                  </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Label>Show Grid Lines</Label>
                        <Popover>
                          <PopoverTrigger><Info className="h-4 w-4 text-muted-foreground" /></PopoverTrigger>
                          <PopoverContent>
                            <p className="text-sm">Display grid lines for better readability.</p>
                          </PopoverContent>
                        </Popover>
                      </div>
                      <Select
                        value={config.showGrid ? "true" : "false"}
                        onValueChange={(value) => setConfig({ ...config, showGrid: value === "true" })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Show grid lines" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="true">Yes</SelectItem>
                          <SelectItem value="false">No</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Line Width</Label>
                    <Input
                      type="number"
                          min={1}
                          max={10}
                          value={config.lineWidth}
                          onChange={(e) =>
                            setConfig({
                              ...config,
                              lineWidth: Number(e.target.value),
                            })
                          }
                    />
                  </div>
                      <div className="space-y-2">
                        <Label>Show Symbols</Label>
                        <Select
                          value={config.showSymbol ? "true" : "false"}
                          onValueChange={(value) =>
                            setConfig({
                              ...config,
                              showSymbol: value === "true",
                            })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="true">Yes</SelectItem>
                            <SelectItem value="false">No</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <ColorPicker
                        label="Line Color"
                        value={config.lineColor || "#2196F3"}
                        onChange={(value) => setConfig({ ...config, lineColor: value })}
                      />
                    </div>
                  </div>
                </>
              )}

              {/* Area Chart */}
              {config.chartType === "areachart" && (
                <>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label>X-Axis</Label>
                      <Popover>
                        <PopoverTrigger><Info className="h-4 w-4 text-muted-foreground" /></PopoverTrigger>
                        <PopoverContent>
                          <p className="text-sm">Date or category for X-axis.</p>
                        </PopoverContent>
                      </Popover>
                  </div>
                    <Select
                      value={config.xAxis}
                      onValueChange={(value) => setConfig({ ...config, xAxis: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select X-axis" />
                      </SelectTrigger>
                      <SelectContent>
                        {columns.map((column) => (
                          <SelectItem key={column} value={column}>{column}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label>Y-Axis</Label>
                      <Popover>
                        <PopoverTrigger><Info className="h-4 w-4 text-muted-foreground" /></PopoverTrigger>
                        <PopoverContent>
                          <p className="text-sm">Numeric field for Y-axis.</p>
                        </PopoverContent>
                      </Popover>
                    </div>
                    <Select
                      value={config.yAxis}
                      onValueChange={(value) => setConfig({ ...config, yAxis: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select Y-axis" />
                      </SelectTrigger>
                      <SelectContent>
                        {columns.map((column) => (
                          <SelectItem key={column} value={column}>{column}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label>X-Axis Label</Label>
                      <Popover>
                        <PopoverTrigger><Info className="h-4 w-4 text-muted-foreground" /></PopoverTrigger>
                        <PopoverContent>
                          <p className="text-sm">Custom label for the X-axis.</p>
                        </PopoverContent>
                      </Popover>
                    </div>
                    <Input
                      placeholder="Enter X-axis label"
                      value={config.xAxisLabel || ""}
                      onChange={(e) => setConfig({ ...config, xAxisLabel: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label>Y-Axis Label</Label>
                      <Popover>
                        <PopoverTrigger><Info className="h-4 w-4 text-muted-foreground" /></PopoverTrigger>
                        <PopoverContent>
                          <p className="text-sm">Custom label for the Y-axis.</p>
                        </PopoverContent>
                      </Popover>
                    </div>
                    <Input
                      placeholder="Enter Y-axis label"
                      value={config.yAxisLabel || ""}
                      onChange={(e) => setConfig({ ...config, yAxisLabel: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label>Line Width</Label>
                      <Popover>
                        <PopoverTrigger><Info className="h-4 w-4 text-muted-foreground" /></PopoverTrigger>
                        <PopoverContent>
                          <p className="text-sm">Set the width of the line (1-10).</p>
                        </PopoverContent>
                      </Popover>
                    </div>
                    <Input
                      type="number"
                      min="1"
                      max="10"
                      placeholder="Enter line width (1-10)"
                      value={config.lineWidth || 2}
                      onChange={(e) => setConfig({ ...config, lineWidth: Number(e.target.value) })}
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label>Opacity</Label>
                    </div>
                    <Input
                      type="number"
                      min="0"
                      max="1"
                      step="0.1"
                      placeholder="Enter opacity (0-1)"
                      value={config.areaOpacity || 0.3}
                      onChange={(e) => setConfig({ ...config, areaOpacity: Number(e.target.value) })}
                    />
                  </div>
                  <div className="space-y-2">
                    <ColorPicker
                      label="Line Color"
                      value={config.lineColor || "#2196F3"}
                      onChange={(value) => setConfig({ ...config, lineColor: value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <ColorPicker
                      label="Area Color"
                      value={config.areaColor || "#2196F3"}
                      onChange={(value) => setConfig({ ...config, areaColor: value })}
                    />
                  </div>
                </>
              )}

              {/* Pie Chart */}
              {config.chartType === "piechart" && (
                <>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label>Label Field</Label>
                      <Popover>
                        <PopoverTrigger><Info className="h-4 w-4 text-muted-foreground" /></PopoverTrigger>
                        <PopoverContent>
                          <p className="text-sm">Categorical field to label slices.</p>
                        </PopoverContent>
                      </Popover>
                  </div>
                    <Select
                      value={config.xAxis}
                      onValueChange={(value) => setConfig({ ...config, xAxis: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select label field" />
                      </SelectTrigger>
                      <SelectContent>
                        {columns.map((column) => (
                          <SelectItem key={column} value={column}>{column}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label>Value Field</Label>
                      <Popover>
                        <PopoverTrigger><Info className="h-4 w-4 text-muted-foreground" /></PopoverTrigger>
                        <PopoverContent>
                          <p className="text-sm">Numeric field for size of slices.</p>
                        </PopoverContent>
                      </Popover>
                  </div>
                    <Select
                      value={config.yAxis}
                      onValueChange={(value) => setConfig({ ...config, yAxis: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select value field" />
                      </SelectTrigger>
                      <SelectContent>
                        {columns.map((column) => (
                          <SelectItem key={column} value={column}>{column}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label>Show Legend</Label>
                      <Popover>
                        <PopoverTrigger><Info className="h-4 w-4 text-muted-foreground" /></PopoverTrigger>
                        <PopoverContent>
                          <p className="text-sm">Display color key for slice values.</p>
                        </PopoverContent>
                      </Popover>
                    </div>
                    <Select
                      value={config.showLegend ? "true" : "false"}
                      onValueChange={(value) => {
                        const newValue = value === "true";
                        // Ensure at least one of showLegend or showLabels is true
                        if (!newValue && !config.showLabels) {
                          setConfig({ ...config, showLabels: true, showLegend: false });
                        } else {
                          setConfig({ ...config, showLegend: newValue });
                        }
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Show legend" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="true">Yes</SelectItem>
                        <SelectItem value="false">No</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label>Show Arrow Labels</Label>
                      <Popover>
                        <PopoverTrigger><Info className="h-4 w-4 text-muted-foreground" /></PopoverTrigger>
                        <PopoverContent>
                          <p className="text-sm">Display arrows pointing to each slice.</p>
                        </PopoverContent>
                      </Popover>
                    </div>
                    <Select
                      value={config.showLabels ? "true" : "false"}
                      onValueChange={(value) => {
                        const newValue = value === "true";
                        // Ensure at least one of showLegend or showLabels is true
                        if (!newValue && !config.showLegend) {
                          setConfig({ ...config, showLegend: true, showLabels: false });
                        } else {
                          setConfig({ ...config, showLabels: newValue });
                        }
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Show arrow labels" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="true">Yes</SelectItem>
                        <SelectItem value="false">No</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </>
              )}

              {/* KPI */}
              {config.chartType === "kpi" && (
                <>
                  <div className="space-y-2">
                    <Label>KPI Title</Label>
                    <Input
                      placeholder="Enter KPI title"
                      value={config.title || ''}
                      onChange={e => setConfig({ ...config, title: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label>Value Field</Label>
                      <Popover>
                        <PopoverTrigger><Info className="h-4 w-4 text-muted-foreground" /></PopoverTrigger>
                        <PopoverContent>
                          <p className="text-sm">Numeric value to display.</p>
                        </PopoverContent>
                      </Popover>
                    </div>
                    <Select
                      value={config.yAxis}
                      onValueChange={(value) => setConfig({ ...config, yAxis: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select value field" />
                      </SelectTrigger>
                      <SelectContent>
                        {columns.map((column) => (
                          <SelectItem key={column} value={column}>{column}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Aggregation (Optional)</Label>
                    <Select
                      value={config.aggregation || "none"}
                      onValueChange={(value) => setConfig({ ...config, aggregation: value as 'none' | 'sum' | 'average' | 'count' | 'min' | 'max' })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select aggregation (optional)" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">None</SelectItem>
                        <SelectItem value="sum">Sum</SelectItem>
                        <SelectItem value="average">Average</SelectItem>
                        <SelectItem value="count">Count</SelectItem>
                        <SelectItem value="min">Min</SelectItem>
                        <SelectItem value="max">Max</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Prefix</Label>
                    <Input
                      placeholder="Enter prefix (e.g. $)"
                      value={config.valuePrefix || ''}
                      onChange={e => setConfig({ ...config, valuePrefix: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Suffix</Label>
                    <Input
                      placeholder="Enter suffix (e.g. % or users)"
                      value={config.valueSuffix || ''}
                      onChange={e => setConfig({ ...config, valueSuffix: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Decimal Places</Label>
                    <Input
                      type="number"
                      min="0"
                      max="10"
                      placeholder="Number of decimal places"
                      value={config.decimalPlaces ?? ''}
                      onChange={e => setConfig({ ...config, decimalPlaces: e.target.value === '' ? undefined : Number(e.target.value) })}
                    />
                  </div>
                  <div className="space-y-2">
                    <ColorPicker
                      label="Value Color"
                      value={config.textColor || '#333'}
                      onChange={value => setConfig({ ...config, textColor: value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <ColorPicker
                      label="Background Color"
                      value={config.backgroundColor || '#fff'}
                      onChange={value => setConfig({ ...config, backgroundColor: value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Font Size</Label>
                    <Input
                      type="number"
                      min="8"
                      max="96"
                      placeholder="Font size (px)"
                      value={config.fontSize || 24}
                      onChange={e => setConfig({ ...config, fontSize: Number(e.target.value) })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Show Trend Indicator</Label>
                    <Select
                      value={config.showTrendIndicator ? 'true' : 'false'}
                      onValueChange={value => setConfig({ ...config, showTrendIndicator: value === 'true' })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Show trend indicator" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="true">Yes</SelectItem>
                        <SelectItem value="false">No</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Comparison Field (Optional)</Label>
                    <Select
                      value={config.comparisonField || ""}
                      onValueChange={(value) => setConfig({ ...config, comparisonField: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select comparison field (optional)" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">None</SelectItem>
                        {columns.map((column) => (
                          <SelectItem key={column} value={column}>{column}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Right Side - Preview Panel */}
          <div className="bg-muted/50 rounded-lg p-6">
              {renderChartPreview()}
            </div>
          </div>
        {/* Add Footer with Buttons */}
        <div className="flex justify-end p-6 border-t">
          <button
            onClick={onClose}
            className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 mr-2"
          >
            Cancel
          </button>
          <button
            onClick={() => onAddWidget(config)}
            className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
          >
            Create Widget
          </button>
        </div>
      </div>
    </div>
  );
} 