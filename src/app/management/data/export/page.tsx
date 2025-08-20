"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Download, 
  FileText, 
  Calendar,
  Clock,
  AlertTriangle,
  RefreshCw,
  Filter,
  Users,
  Building,
  MapPin
} from "lucide-react";
import { DataTable } from "@/components/ui/data-table";

// Mock data for export queue
const exportQueue = [
  {
    id: 1,
    company: "Acme Corp",
    dataType: "User Data",
    format: "CSV",
    progress: 75,
    status: "In Progress",
    estimatedTime: "2 minutes"
  },
  {
    id: 2,
    company: "TechStart Inc",
    dataType: "Property Data",
    format: "JSON",
    progress: 100,
    status: "Completed",
    estimatedTime: "Completed"
  },
  {
    id: 3,
    company: "Global Solutions",
    dataType: "Patrol Data",
    format: "CSV",
    progress: 0,
    status: "Queued",
    estimatedTime: "5 minutes"
  }
];

// Mock data for export history
const exportHistory = [
  {
    id: 1,
    date: "2024-03-15 14:30:00",
    company: "Acme Corp",
    dataType: "User Data",
    format: "CSV",
    status: "Completed",
    size: "2.3 MB"
  },
  {
    id: 2,
    date: "2024-03-14 10:15:00",
    company: "TechStart Inc",
    dataType: "Property Data",
    format: "JSON",
    status: "Completed",
    size: "1.7 MB"
  },
  {
    id: 3,
    date: "2024-03-13 16:45:00",
    company: "Global Solutions",
    dataType: "Patrol Data",
    format: "CSV",
    status: "Failed",
    size: "0 MB"
  }
];

export default function ExportDataPage() {
  const [selectedCompany, setSelectedCompany] = useState("");
  const [selectedDataType, setSelectedDataType] = useState("");
  const [selectedFormat, setSelectedFormat] = useState("CSV");
  const [dateRange, setDateRange] = useState({ start: "", end: "" });
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    setIsExporting(true);
    // Simulate export process
    setTimeout(() => {
      setIsExporting(false);
    }, 3000);
  };

  const exportQueueColumns = [
    { key: "company", header: "Company" },
    { key: "dataType", header: "Data Type" },
    { key: "format", header: "Format" },
    { 
      key: "progress", 
      header: "Progress",
      cell: (item: unknown) => (
        <div className="space-y-1">
          <div className="flex justify-between text-sm">
            <span>{(item as { progress: number }).progress}%</span>
            <span>{(item as { estimatedTime: string }).estimatedTime}</span>
          </div>
          <Progress value={(item as { progress: number }).progress} className="w-full h-2" />
        </div>
      )
    },
    { 
      key: "status", 
      header: "Status",
      cell: (item: unknown) => {
        const exportItem = item as { status: string };
        return (
          <Badge 
            variant={exportItem.status === "Completed" ? "default" : exportItem.status === "In Progress" ? "secondary" : "outline"}
            className={exportItem.status === "Completed" ? "bg-green-100 text-green-800" : ""}
          >
            {exportItem.status}
          </Badge>
        );
      }
    },
    {
      key: "actions",
      header: "Actions",
      cell: (item: unknown) => {
        const exportItem = item as { status: string };
        return (
          <div className="flex gap-2">
            {exportItem.status === "Completed" && (
              <Button variant="ghost" size="sm">
                <Download className="h-4 w-4" />
              </Button>
            )}
            <Button variant="ghost" size="sm">
              <AlertTriangle className="h-4 w-4" />
            </Button>
          </div>
        );
      },
    },
  ];

  const exportHistoryColumns = [
    { key: "date", header: "Date & Time" },
    { key: "company", header: "Company" },
    { key: "dataType", header: "Data Type" },
    { key: "format", header: "Format" },
    { key: "size", header: "Size" },
    { 
      key: "status", 
      header: "Status",
      cell: (item: unknown) => {
        const historyItem = item as { status: string };
        return (
          <Badge 
            variant={historyItem.status === "Completed" ? "default" : "destructive"}
            className={historyItem.status === "Completed" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}
          >
            {historyItem.status}
          </Badge>
        );
      }
    },
    {
      key: "actions",
      header: "Actions",
      cell: (item: unknown) => {
        const historyItem = item as { status: string };
        return (
          <div className="flex gap-2">
            {historyItem.status === "Completed" && (
              <Button variant="ghost" size="sm">
                <Download className="h-4 w-4" />
              </Button>
            )}
            <Button variant="ghost" size="sm">
              <FileText className="h-4 w-4" />
            </Button>
          </div>
        );
      },
    },
  ];

  return (
    <div className="space-y-6 pt-6 px-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Export Data</h1>
        <p className="text-sm text-muted-foreground">
          Export system data for compliance, migration, or analysis
        </p>
      </div>

      {/* Export Options */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Export Configuration
          </CardTitle>
          <CardDescription>
            Configure export parameters and data selection
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
                     <div className="grid gap-4 md:grid-cols-2">
             <div className="space-y-2">
               <label className="text-sm font-medium">Company</label>
               <select 
                 className="w-full p-2 border rounded-md"
                 value={selectedCompany}
                 onChange={(e) => setSelectedCompany(e.target.value)}
               >
                 <option value="">All Companies</option>
                 <option value="acme">Acme Corp</option>
                 <option value="techstart">TechStart Inc</option>
                 <option value="global">Global Solutions</option>
               </select>
             </div>

             <div className="space-y-2">
               <label className="text-sm font-medium">Data Type</label>
               <select 
                 className="w-full p-2 border rounded-md"
                 value={selectedDataType}
                 onChange={(e) => setSelectedDataType(e.target.value)}
               >
                 <option value="">All Data Types</option>
                 <option value="users">User Data</option>
                 <option value="properties">Property Data</option>
                 <option value="patrols">Patrol Data</option>
                 <option value="access">Access Control Data</option>
                 <option value="audit">Audit Logs</option>
               </select>
             </div>

             <div className="space-y-2">
               <label className="text-sm font-medium">Format</label>
               <select 
                 className="w-full p-2 border rounded-md"
                 value={selectedFormat}
                 onChange={(e) => setSelectedFormat(e.target.value)}
               >
                 <option value="CSV">CSV</option>
                 <option value="JSON">JSON</option>
                 <option value="XML">XML</option>
                 <option value="Excel">Excel</option>
               </select>
             </div>

             <div className="space-y-2">
               <label className="text-sm font-medium">Date Range</label>
               <div className="flex gap-2">
                 <input
                   type="date"
                   className="flex-1 p-2 border rounded-md"
                   value={dateRange.start}
                   onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
                 />
                 <input
                   type="date"
                   className="flex-1 p-2 border rounded-md"
                   value={dateRange.end}
                   onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
                 />
               </div>
             </div>
           </div>

          <div className="flex items-center gap-4">
            <Button 
              onClick={handleExport}
              disabled={isExporting}
              className="flex items-center gap-2"
            >
              {isExporting ? (
                <RefreshCw className="h-4 w-4 animate-spin" />
              ) : (
                <Download className="h-4 w-4" />
              )}
              {isExporting ? "Exporting..." : "Start Export"}
            </Button>
            
            <Button variant="outline" className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Schedule Export
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Export Queue */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Export Queue
          </CardTitle>
          <CardDescription>
            Current and pending export operations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable 
            data={exportQueue} 
            columns={exportQueueColumns}
            searchKey="company"
          />
        </CardContent>
      </Card>

      {/* Export History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Export History
          </CardTitle>
          <CardDescription>
            Completed export operations and their status
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable 
            data={exportHistory} 
            columns={exportHistoryColumns}
            searchKey="company"
          />
        </CardContent>
      </Card>

      {/* Data Type Information */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">User Data</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,247</div>
            <p className="text-xs text-muted-foreground">
              Active user records
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Property Data</CardTitle>
            <Building className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">89</div>
            <p className="text-xs text-muted-foreground">
              Managed properties
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Patrol Data</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">15,432</div>
            <p className="text-xs text-muted-foreground">
              Patrol records this month
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
