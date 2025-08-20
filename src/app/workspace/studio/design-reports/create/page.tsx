"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { Label } from '@/components/ui/unified';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { 
  BarChart3, 
  LayoutDashboard, 
  Plus, 
  ChevronLeft, 
  ChevronRight, 
  ChevronsLeft, 
  ChevronsRight, 
  ArrowUpDown,
  X,
  FileText,
  Save,
  ArrowLeft,
  Trash2,
  Pencil,
  Pin,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Responsive, WidthProvider } from "react-grid-layout";
import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";
import { ChartBuilderDialog } from '@/components/charts/ChartBuilderDialog';
import { DashboardWidget } from '@/components/charts/DashboardWidget';
import { sampleData } from "../sampleData";
import { ChartConfig } from '@/types';
import { useRouter } from "next/navigation";

const ResponsiveGridLayout = WidthProvider(Responsive);

// Update the mockTables constant to use real data structures
const mockTables = {
  properties: [
    "id",
    "name",
    "type",
    "physicalAddress",
    "city",
    "manager",
    "status",
    "nearbyLandmark",
    "phoneNumber"
  ],
  maintenance: [
    "id",
    "title",
    "description",
    "priority",
    "status",
    "type",
    "unit",
    "reportedBy",
    "assignedTo",
    "estimatedCost",
    "completedAt"
  ],
  tenants: [
    "id",
    "name",
    "email",
    "phone",
    "property",
    "unit",
    "leaseStart",
    "leaseEnd",
    "rentAmount",
    "status",
    "paymentStatus"
  ],
  workers: [
    "id",
    "workerId",
    "fullName",
    "email",
    "phone",
    "idNumber",
    "status",
    "shift",
    "location",
    "licenseNumber",
    "licenseExpiry",
    "lastActive"
  ],
  visitors: [
    "id",
    "fullName",
    "phone",
    "email",
    "idNumber",
    "houseNumber",
    "visitorType",
    "status",
    "purpose",
    "host",
    "checkInTime",
    "checkOutTime"
  ]
};

// Comparison operators
type Operator = "=" | "!=" | ">" | "<" | "LIKE";

// Remove unused interfaces and types
type SortDirection = "asc" | "desc" | null;

interface CalculatedField {
  name: string;
  formula: string;
  type: 'number' | 'string' | 'date';
}

interface AggregationConfig {
  column: string;
  function: 'sum' | 'avg' | 'min' | 'max' | 'count' | 'distinct';
}

interface ConditionalFormat {
  column: string;
  condition: '>' | '<' | '=' | '>=' | '<=' | 'contains';
  value: string | number;
  style: {
    backgroundColor?: string;
    textColor?: string;
    isBold?: boolean;
    isItalic?: boolean;
  };
}

interface TableRelation {
  fromTable: string;
  toTable: string;
  fromColumn: string;
  toColumn: string;
}

interface FilterConfig {
  column: string;
  operator: Operator;
  value: string;
}

interface TableRow {
  id?: number;
  [key: string]: string | number | boolean | null | undefined;
}

interface DashboardItem {
  i: string;
  x: number;
  y: number;
  w: number;
  h: number;
  config: ChartConfig;
  data: TableRow[];
  columns?: string[];
}

export default function ReportBuilderPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("tables");
  const [selectedTables, setSelectedTables] = useState<string[]>([]);
  const [selectedColumns, setSelectedColumns] = useState<string[]>([]);
  const [filters, setFilters] = useState<FilterConfig[]>([
    { column: "", operator: "=", value: "" }
  ]);
  const [groupBy, setGroupBy] = useState("");
  const [orderBy, setOrderBy] = useState("");
  const [showBuilder, setShowBuilder] = useState(true);

  // Add these states inside the component
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: SortDirection }>({
    key: "",
    direction: null,
  });
  const [columnWidths, setColumnWidths] = useState<{ [key: string]: number }>({});
  const [calculatedFields, setCalculatedFields] = useState<CalculatedField[]>([]);
  const [aggregations, setAggregations] = useState<AggregationConfig[]>([]);
  const [showCalculatedFieldDialog, setShowCalculatedFieldDialog] = useState(false);
  const [showAggregationDialog, setShowAggregationDialog] = useState(false);
  const [conditionalFormats, setConditionalFormats] = useState<ConditionalFormat[]>([]);
  const [showConditionalFormatDialog, setShowConditionalFormatDialog] = useState(false);
  const [selectedJoins, setSelectedJoins] = useState<TableRelation[]>([]);
  const [showJoinDialog, setShowJoinDialog] = useState(false);
  const [isChartBuilderOpen, setIsChartBuilderOpen] = useState(false);
  const [selectedTableData, setSelectedTableData] = useState<TableRow[]>([]);
  const [selectedTableColumns, setSelectedTableColumns] = useState<string[]>([]);
  const [dashboardItems, setDashboardItems] = useState<DashboardItem[]>([]);
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [initialChartConfig, setInitialChartConfig] = useState<ChartConfig | null>(null);
  const [queryResult, setQueryResult] = useState<TableRow[]>([]);
  const [pinnedItems, setPinnedItems] = useState<{ [id: string]: boolean }>({});

  const handleTabChange = (value: string) => {
    setActiveTab(value);
  };

  // Update the handleGenerateReport function
  const handleGenerateReport = async () => {
    try {
      // Import and use the sample data
      const { sampleData } = await import('../sampleData');
      
      // Set the query result to the sample data
      setQueryResult(sampleData as TableRow[]);
      
      // Set the selected columns to all columns from the sample data
      const columns = Object.keys(sampleData[0]);
      setSelectedColumns(columns);
      
      // Hide the builder
      setShowBuilder(false);
            } catch (error) {
      console.error('Error generating report:', error);
            }
  };

  // Function to handle adding or updating a new chart widget
  const handleChartAdded = (config: ChartConfig) => {
    if (editingItemId) {
      // Update existing widget
      setDashboardItems(dashboardItems.map(item =>
        item.i === editingItemId ? { ...item, config: config } : item
      ));
      setEditingItemId(null); // Exit editing mode
      setInitialChartConfig(null); // Clear initial config
    } else {
      // Add new widget
      const newWidgetId = `widget-${Date.now()}`;
      const newWidgetItem: DashboardItem = {
        i: newWidgetId,
        x: (dashboardItems.length * 6) % 12, // Simple logic to place widgets side by side
        y: Math.floor((dashboardItems.length * 6) / 12) * 4, // Stack rows
        w: 6, // Default width
        h: 8, // Default height
        config: config, // Store chart configuration
        data: selectedTableData, // Store the data used for the chart
        columns: selectedTableColumns, // Store the columns used for the chart
      };
      setDashboardItems([...dashboardItems, newWidgetItem]);
    }
    setIsChartBuilderOpen(false); // Close the dialog after adding/updating
  };

  // Function to handle deleting a widget
  const handleDeleteItem = (itemId: string) => {
    console.log('Attempting to delete item:', itemId);
    setDashboardItems(dashboardItems.filter(item => item.i !== itemId));
    console.log('dashboardItems after deletion:', dashboardItems.filter(item => item.i !== itemId));
  };

  // Function to handle editing a widget
  const handleEditItem = (item: DashboardItem) => {
    setEditingItemId(item.i);
    setInitialChartConfig(item.config);
    setIsChartBuilderOpen(true);
  };

  // Add these functions inside the component
  const handleSort = (column: string) => {
    setSortConfig((current) => ({
      key: column,
      direction:
        current.key === column
          ? current.direction === "asc"
            ? "desc"
            : current.direction === "desc"
            ? null
            : "asc"
          : "asc",
    }));
  };

  const handleResizeColumn = (column: string, width: number) => {
    setColumnWidths((prev) => ({
      ...prev,
      [column]: width,
    }));
  };

  const sortedData = [...queryResult].sort((a, b) => {
    if (!sortConfig.key || !sortConfig.direction) return 0;
    
    const aValue = a[sortConfig.key] ?? '';
    const bValue = b[sortConfig.key] ?? '';
    
    if (sortConfig.direction === "asc") {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  const totalPages = Math.ceil(sortedData.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedData = sortedData.slice(startIndex, startIndex + pageSize);

  // Add a function to apply conditional formatting to table cells
  const getCellStyle = (column: string, value: string | number | boolean | null | undefined): React.CSSProperties => {
    const format = conditionalFormats.find(f => {
      const cellValue = value;
      const formatValue = f.value;
      
      switch (f.condition) {
        case '>':
          return typeof cellValue === 'number' && cellValue > Number(formatValue);
        case '<':
          return typeof cellValue === 'number' && cellValue < Number(formatValue);
        case '=':
          return cellValue == formatValue;
        case '>=':
          return typeof cellValue === 'number' && cellValue >= Number(formatValue);
        case '<=':
          return typeof cellValue === 'number' && cellValue <= Number(formatValue);
        case 'contains':
          return String(cellValue).toLowerCase().includes(String(formatValue).toLowerCase());
        default:
          return false;
      }
    });

    if (format) {
      return {
        backgroundColor: format.style.backgroundColor,
        color: format.style.textColor,
        fontWeight: format.style.isBold ? 'bold' : 'normal',
        fontStyle: format.style.isItalic ? 'italic' : 'normal'
      };
    }

    return {};
  };

  const handleAddWidget = () => {
    // Get the current table data and columns
    // Set the sample data and columns
    setSelectedTableData(sampleData as TableRow[]);
    const columns = sampleData && sampleData[0] ? Object.keys(sampleData[0]) : [];
      setSelectedTableColumns(columns);
    setEditingItemId(null); // Ensure not in editing mode when adding new
    setInitialChartConfig(null); // Clear initial config
      setIsChartBuilderOpen(true);
  };

  const handleTogglePin = (itemId: string) => {
    setPinnedItems((prev) => ({ ...prev, [itemId]: !prev[itemId] }));
  };

  return (
    <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 py-6">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Create Report</h1>
              <p className="text-sm text-muted-foreground mt-1">
          Build and customize your report
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="flex items-center gap-2" onClick={() => router.push("/workspace/studio/design-reports/briefs/create")}>
              <FileText className="h-4 w-4" />
              Create Brief
            </Button>
            <Button className="flex items-center gap-2">
              <Save className="h-4 w-4" />
              Save Report
            </Button>
          </div>
        </div>

        <Card>
          <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
            <TabsList className="w-full justify-start h-10 bg-transparent p-0 border-b">
              <TabsTrigger 
                value="tables" 
                className="relative h-10 px-4 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none"
              >
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-4 w-4" />
                  <span className="text-sm font-medium">Tables</span>
                </div>
              </TabsTrigger>
              <TabsTrigger 
                value="dashboard" 
                className="relative h-10 px-4 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none"
              >
                <div className="flex items-center gap-2">
                  <LayoutDashboard className="h-4 w-4" />
                  <span className="text-sm font-medium">Dashboard</span>
                </div>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="tables" className="mt-0">
              {showBuilder ? (
                <div className="space-y-6 p-6">
                  <div className="space-y-2">
                    <Label>Select Tables</Label>
                <Select
                      value={selectedTables.join(",")}
                      onValueChange={(value) => {
                        const newTable = value;
                        setSelectedTables(prev => {
                          if (prev.includes(newTable)) {
                            return prev.filter(t => t !== newTable);
                          }
                          return [...prev, newTable];
                        });
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select tables" />
                      </SelectTrigger>
                      <SelectContent>
                  {Object.keys(mockTables).map((table) => (
                          <SelectItem 
                            key={table} 
                            value={table}
                          >
                            <div className="flex items-center gap-2">
                              <Checkbox
                                checked={selectedTables.includes(table)}
                                onCheckedChange={() => {
                                  setSelectedTables(prev => {
                                    if (prev.includes(table)) {
                                      return prev.filter(t => t !== table);
                                    }
                                    return [...prev, table];
                                  });
                                }}
                              />
                              <span>{table.charAt(0).toUpperCase() + table.slice(1)}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                </Select>
                    {selectedTables.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {selectedTables.map((table) => (
                          <Badge 
                            key={table} 
                            variant="secondary"
                            className="flex items-center gap-1"
                          >
                            {table}
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-4 w-4 p-0 hover:bg-transparent"
                              onClick={() => {
                                setSelectedTables(prev => prev.filter(t => t !== table));
                              }}
                            >
                              <X className="h-3 w-3" />
                            </Button>
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>

                  {selectedTables.length > 1 && (
                    <div className="space-y-4">
                      <div className="flex flex-col gap-2">
                        <Label>Table Relationships</Label>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setShowJoinDialog(true)}
                          className="flex items-center gap-2 w-fit"
                        >
                          <Plus className="h-4 w-4" />
                          Add Join
                        </Button>
                      </div>

                      {selectedJoins.length > 0 && (
                        <div className="space-y-2">
                          {selectedJoins.map((join, index) => (
                            <div key={index} className="flex items-center gap-2 p-2 border rounded-md">
                              <div className="flex-1">
                                <div className="text-sm font-medium">
                                  {join.fromTable}.{join.fromColumn} = {join.toTable}.{join.toColumn}
                                </div>
                              </div>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => {
                                  setSelectedJoins(joins => joins.filter((_, i) => i !== index));
                                }}
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="space-y-4">
                    <div className="flex flex-col gap-2">
                      <Label>Calculated Fields</Label>
                    <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setShowCalculatedFieldDialog(true)}
                          className="flex items-center gap-2 w-fit"
                        >
                          <Plus className="h-4 w-4" />
                          Add Calculated Field
                    </Button>
                    </div>

                    {calculatedFields.length > 0 && (
                      <div className="space-y-2">
                        {calculatedFields.map((field, index) => (
                          <div key={index} className="flex items-center gap-2 p-2 border rounded-md">
                            <div className="flex-1">
                              <div className="text-sm font-medium">{field.name}</div>
                              <div className="text-xs text-muted-foreground">{field.formula}</div>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => {
                                setCalculatedFields(fields => fields.filter((_, i) => i !== index));
                              }}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-col gap-2">
                      <Label>Aggregations</Label>
                            <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setShowAggregationDialog(true)}
                        className="flex items-center gap-2 w-fit"
                      >
                        <Plus className="h-4 w-4" />
                        Add Aggregation
                            </Button>
                    </div>

                    {aggregations.length > 0 && (
                      <div className="space-y-2">
                        {aggregations.map((agg, index) => (
                          <div key={index} className="flex items-center gap-2 p-2 border rounded-md">
                            <div className="flex-1">
                              <div className="text-sm font-medium">{agg.function.toUpperCase()}({agg.column})</div>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => {
                                setAggregations(aggs => aggs.filter((_, i) => i !== index));
                              }}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-col gap-2">
                      <Label>Conditional Formatting</Label>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setShowConditionalFormatDialog(true)}
                        className="flex items-center gap-2 w-fit"
                      >
                        <Plus className="h-4 w-4" />
                        Add Formatting Rule
                      </Button>
                    </div>

                    {conditionalFormats.length > 0 && (
                      <div className="space-y-2">
                        {conditionalFormats.map((format, index) => (
                          <div key={index} className="flex items-center gap-2 p-2 border rounded-md">
                            <div className="flex-1">
                              <div className="text-sm font-medium">
                                {format.column} {format.condition} {format.value}
                              </div>
                              <div className="text-xs text-muted-foreground">
                                {format.style.backgroundColor && `Background: ${format.style.backgroundColor}`}
                                {format.style.textColor && `Text: ${format.style.textColor}`}
                                {format.style.isBold && 'Bold'}
                                {format.style.isItalic && 'Italic'}
                              </div>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => {
                                setConditionalFormats(formats => formats.filter((_, i) => i !== index));
                              }}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label>Group By</Label>
                      <div className="flex gap-2">
                        <Select value={groupBy} onValueChange={setGroupBy}>
                          <SelectTrigger>
                            <SelectValue placeholder="Group by" />
                          </SelectTrigger>
                          <SelectContent>
                          {selectedColumns.map((column) => (
                              <SelectItem key={column} value={column}>
                              {column}
                              </SelectItem>
                          ))}
                          </SelectContent>
                        </Select>
                        {groupBy && (
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setGroupBy("")}
                            className="h-10 w-10 shrink-0 hover:bg-muted"
                          >
                            <X className="h-4 w-4 text-muted-foreground" />
                          </Button>
                        )}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Order By</Label>
                      <div className="flex gap-2">
                        <Select value={orderBy} onValueChange={setOrderBy}>
                          <SelectTrigger>
                            <SelectValue placeholder="Order by" />
                          </SelectTrigger>
                          <SelectContent>
                          {selectedColumns.map((column) => (
                              <SelectItem key={column} value={column}>
                              {column}
                              </SelectItem>
                          ))}
                          </SelectContent>
                        </Select>
                        {orderBy && (
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setOrderBy("")}
                            className="h-10 w-10 shrink-0 hover:bg-muted"
                          >
                            <X className="h-4 w-4 text-muted-foreground" />
                          </Button>
                        )}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Filter By</Label>
                      <div className="flex flex-col gap-2">
                        <Select
                          value={filters[0].column}
                          onValueChange={(value) => setFilters([{ ...filters[0], column: value }])}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select column" />
                          </SelectTrigger>
                          <SelectContent>
                            {selectedColumns.map((column) => (
                              <SelectItem key={column} value={column}>
                                {column}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {filters[0].column && (
                          <div className="flex gap-2">
                            <Select
                              value={filters[0].operator}
                              onValueChange={(value: Operator) => setFilters([{ ...filters[0], operator: value }])}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Select operator" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="=">Equals</SelectItem>
                                <SelectItem value="!=">Not Equals</SelectItem>
                                <SelectItem value=">">Greater Than</SelectItem>
                                <SelectItem value="<">Less Than</SelectItem>
                                <SelectItem value=">=">Greater Than or Equal</SelectItem>
                                <SelectItem value="<=">Less Than or Equal</SelectItem>
                                <SelectItem value="LIKE">Contains</SelectItem>
                              </SelectContent>
                            </Select>
                            <Input
                              placeholder="Enter value"
                              value={filters[0].value}
                              onChange={(e) => setFilters([{ ...filters[0], value: e.target.value }])}
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <Button
                      className="w-full"
                    onClick={handleGenerateReport}
                  >
                    Generate Report
                  </Button>
                </div>
              ) : (
                <div className="p-6">
                  <div className="flex justify-end mb-4">
                    <Button
                      variant="outline"
                      onClick={() => setShowBuilder(true)}
                      className="flex items-center gap-2"
                    >
                      <BarChart3 className="h-4 w-4" />
                      Back to Builder
                    </Button>
                  </div>
                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          {selectedColumns.map((column) => (
                            <TableHead 
                              key={column}
                              style={{ width: columnWidths[column] || 'auto' }}
                              className="relative group"
                            >
                              <div className="flex items-center gap-2">
                                <span>
                                  {column.charAt(0).toUpperCase() + column.slice(1).replace(/_/g, ' ')}
                                </span>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-8 w-8 p-0"
                                  onClick={() => handleSort(column)}
                                >
                                  <ArrowUpDown className="h-4 w-4" />
                                </Button>
                              </div>
                              <div
                                className="absolute right-0 top-0 h-full w-1 cursor-col-resize opacity-0 group-hover:opacity-100"
                                onMouseDown={(e) => {
                                  const startX = e.pageX;
                                  const startWidth = columnWidths[column] || 150;
                                  
                                  const handleMouseMove = (e: MouseEvent) => {
                                    const newWidth = startWidth + (e.pageX - startX);
                                    if (newWidth > 50) {
                                      handleResizeColumn(column, newWidth);
                                    }
                                  };
                                  
                                  const handleMouseUp = () => {
                                    document.removeEventListener('mousemove', handleMouseMove);
                                    document.removeEventListener('mouseup', handleMouseUp);
                                  };
                                  
                                  document.addEventListener('mousemove', handleMouseMove);
                                  document.addEventListener('mouseup', handleMouseUp);
                                }}
                              />
                            </TableHead>
                          ))}
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {paginatedData.map((row, i) => (
                          <TableRow key={i}>
                            {selectedColumns.map((column) => (
                              <TableCell key={column} style={getCellStyle(column, row[column])}>
                                {row[column]}
                              </TableCell>
                            ))}
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                  
                  <div className="flex items-center justify-between px-2 py-4">
                    <div className="flex items-center gap-2">
                      <p className="text-sm text-muted-foreground">
                        Page {currentPage} of {totalPages}
                      </p>
                        <Select
                        value={pageSize.toString()}
                        onValueChange={(value) => {
                          setPageSize(Number(value));
                          setCurrentPage(1);
                        }}
                      >
                        <SelectTrigger className="h-8 w-[70px]">
                          <SelectValue placeholder={pageSize} />
                        </SelectTrigger>
                        <SelectContent side="top">
                          {[5, 10, 20].map((size) => (
                            <SelectItem key={size} value={size.toString()}>
                              {size}
                            </SelectItem>
                          ))}
                        </SelectContent>
                        </Select>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage(1)}
                        disabled={currentPage === 1}
                      >
                        <ChevronsLeft className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                        disabled={currentPage === 1}
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                        disabled={currentPage === totalPages}
                      >
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                  <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage(totalPages)}
                        disabled={currentPage === totalPages}
                      >
                        <ChevronsRight className="h-4 w-4" />
                  </Button>
                    </div>
                  </div>
                </div>
              )}
            </TabsContent>

            <TabsContent value="dashboard" className="mt-0">
              <div className="space-y-6 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                  </div>
                      <Button className="flex items-center gap-2" onClick={handleAddWidget}>
                        <Plus className="h-4 w-4" />
                        Add Widget
                      </Button>
                </div>

                <div className="relative min-h-[800px] bg-grid-pattern" style={{
                  backgroundImage: `
                    radial-gradient(circle at center, rgba(0, 0, 0, 0.08) 1px, transparent 1px)
                  `,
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
                    cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }} // Adjusted cols for simpler layout
                    rowHeight={50}
                    isDraggable
                    isResizable
                    margin={[10, 10]} // Adjusted margin
                    containerPadding={[10, 10]} // Adjusted container padding
                    useCSSTransforms={true}
                    compactType={null}
                    preventCollision={true}
                  >
                    {dashboardItems.map(item => (
                      <div key={item.i} className="h-full">
                        <Card className="h-full flex flex-col">
                          <CardHeader className="flex-none flex flex-row items-center justify-between">
                            {/* Display chart title if available in config */}
                            <CardTitle>{item.config.title || item.config.xAxis || 'Chart Widget'}</CardTitle>
                            <div className="flex items-center gap-2">
                              <Button
                                variant={pinnedItems[item.i] ? "default" : "ghost"}
                                size="icon"
                                className={"h-6 w-6"}
                                onClick={() => handleTogglePin(item.i)}
                                aria-label={pinnedItems[item.i] ? "Unpin chart" : "Pin chart"}
                                onMouseDown={e => e.stopPropagation()}
                                onTouchStart={e => e.stopPropagation()}
                              >
                                <Pin className={pinnedItems[item.i] ? "h-4 w-4 fill-primary" : "h-4 w-4"} fill={pinnedItems[item.i] ? "currentColor" : "none"} />
                              </Button>
                              {/* Edit Button */}
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6"
                                onClick={() => handleEditItem(item as unknown as DashboardItem)}
                                onMouseDown={(e) => e.stopPropagation()}
                                onTouchStart={(e) => e.stopPropagation()}
                              >
                                <Pencil className="h-4 w-4" />
                              </Button>
                              {/* Delete Button */}
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6 text-red-500 hover:bg-red-500/10"
                                onClick={() => handleDeleteItem(item.i)}
                                onMouseDown={(e) => e.stopPropagation()}
                                onTouchStart={(e) => e.stopPropagation()}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </CardHeader>
                          <CardContent className="flex-1 min-h-0">
                            {/* Render the chart using DashboardWidget */}
                            <DashboardWidget
                              config={item.config}
                              widgetData={item.data}
                              height="100%"
                            />
                          </CardContent>
                        </Card>
                      </div>
                    ))}
                  </ResponsiveGridLayout>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </Card>
      </div>

      {/* Add Calculated Field Dialog */}
      <Dialog open={showCalculatedFieldDialog} onOpenChange={setShowCalculatedFieldDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Calculated Field</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Field Name</Label>
              <Input placeholder="Enter field name" />
            </div>
            <div className="space-y-2">
              <Label>Formula</Label>
              <div className="flex gap-2">
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select column" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectedColumns.map((column) => (
                      <SelectItem key={column} value={column}>
                        {column}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select operator" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="+">+</SelectItem>
                    <SelectItem value="-">-</SelectItem>
                    <SelectItem value="*">×</SelectItem>
                    <SelectItem value="/">÷</SelectItem>
                  </SelectContent>
                </Select>
                <Input placeholder="Value or column" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Result Type</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="number">Number</SelectItem>
                  <SelectItem value="string">String</SelectItem>
                  <SelectItem value="date">Date</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCalculatedFieldDialog(false)}>
              Cancel
            </Button>
            <Button>Add Field</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Aggregation Dialog */}
      <Dialog open={showAggregationDialog} onOpenChange={setShowAggregationDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Aggregation</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Column</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select column" />
                </SelectTrigger>
                <SelectContent>
                  {selectedColumns.map((column) => (
                    <SelectItem key={column} value={column}>
                      {column}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Aggregation Function</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select function" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sum">Sum</SelectItem>
                  <SelectItem value="avg">Average</SelectItem>
                  <SelectItem value="min">Minimum</SelectItem>
                  <SelectItem value="max">Maximum</SelectItem>
                  <SelectItem value="count">Count</SelectItem>
                  <SelectItem value="distinct">Distinct Count</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAggregationDialog(false)}>
              Cancel
            </Button>
            <Button>Add Aggregation</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Conditional Format Dialog */}
      <Dialog open={showConditionalFormatDialog} onOpenChange={setShowConditionalFormatDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Conditional Format</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Column</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select column" />
                </SelectTrigger>
                <SelectContent>
                  {selectedColumns.map((column) => (
                    <SelectItem key={column} value={column}>
                      {column}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Condition</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select condition" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value=">">Greater Than</SelectItem>
                  <SelectItem value="<">Less Than</SelectItem>
                  <SelectItem value="=">Equals</SelectItem>
                  <SelectItem value=">=">Greater Than or Equal</SelectItem>
                  <SelectItem value="<=">Less Than or Equal</SelectItem>
                  <SelectItem value="contains">Contains</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Value</Label>
              <Input placeholder="Enter value" />
            </div>
            <div className="space-y-2">
              <Label>Formatting</Label>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Background Color</Label>
                  <Input type="color" />
                </div>
                <div className="space-y-2">
                  <Label>Text Color</Label>
                  <Input type="color" />
                </div>
              </div>
              <div className="flex gap-4 mt-2">
                <div className="flex items-center gap-2">
                  <Checkbox id="bold" />
                  <Label htmlFor="bold">Bold</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox id="italic" />
                  <Label htmlFor="italic">Italic</Label>
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowConditionalFormatDialog(false)}>
              Cancel
            </Button>
            <Button>Add Format</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Join Dialog */}
      <Dialog open={showJoinDialog} onOpenChange={setShowJoinDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Table Join</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>From Table</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select table" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectedTables.map((table) => (
                      <SelectItem key={table} value={table}>
                        {table}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>To Table</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select table" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectedTables.map((table) => (
                      <SelectItem key={table} value={table}>
                        {table}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>From Column</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select column" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectedTables.map((table) => (
                      mockTables[table as keyof typeof mockTables].map((column) => (
                        <SelectItem key={column} value={column}>
                          {column}
                        </SelectItem>
                      ))
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>To Column</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select column" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectedTables.map((table) => (
                      mockTables[table as keyof typeof mockTables].map((column) => (
                        <SelectItem key={column} value={column}>
                          {column}
                        </SelectItem>
                      ))
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowJoinDialog(false)}>
              Cancel
            </Button>
            <Button>Add Join</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add ChartBuilderDialog */}
      <ChartBuilderDialog
        isOpen={isChartBuilderOpen}
        onClose={() => setIsChartBuilderOpen(false)}
        tableData={selectedTableData}
        columns={selectedTableColumns}
        onAddWidget={handleChartAdded}
        initialConfig={initialChartConfig}
      />
    </div>
  );
} 