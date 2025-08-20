"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { Badge } from "@/components/ui/badge";
import { DataTable } from "@/components/ui/data-table";
import { 
  Search, 
  Download, 
  Filter,
  Calendar,
  FileText,
  Eye,
  Printer,
  CheckCircle,
  AlertTriangle
} from "lucide-react";
import { PatrolPermissionGate } from "@/components/rbac/PatrolPermissionGate";
import { useReports } from "@/hooks/patrol/useReports";
import { usePermissions } from "@/hooks/use-rbac/usePermissions";
import { toast } from "sonner";

interface PatrolReport {
  id: string;
  guardName: string;
  routeName: string;
  startTime: Date;
  endTime: Date | null;
  completedCheckpoints: number;
  totalCheckpoints: number;
  incidents: number;
  status: 'completed' | 'in-progress' | 'paused';
  supervisorApproval: 'pending' | 'approved' | 'rejected';
  compliance: 'compliant' | 'non-compliant' | 'pending';
}

const columns = [
  {
    key: "guardName",
    header: "Guard Name",
  },
  {
    key: "routeName",
    header: "Route",
  },
  {
    key: "startTime",
    header: "Start Time",
    cell: (item: PatrolReport) => (
      <div className="text-sm">
        {new Date(item.startTime).toLocaleDateString()}
        <div className="text-xs text-muted-foreground">
          {new Date(item.startTime).toLocaleTimeString()}
        </div>
      </div>
    ),
  },
  {
    key: "endTime",
    header: "End Time",
    cell: (item: PatrolReport) => (
      <div className="text-sm">
        {item.endTime ? new Date(item.endTime).toLocaleDateString() : 'In Progress'}
        {item.endTime && (
          <div className="text-xs text-muted-foreground">
            {new Date(item.endTime).toLocaleTimeString()}
          </div>
        )}
      </div>
    ),
  },
  {
    key: "checkpoints",
    header: "Checkpoints",
    cell: (item: PatrolReport) => (
      <div className="text-sm">
        {item.completedCheckpoints}/{item.totalCheckpoints}
      </div>
    ),
  },
  {
    key: "incidents",
    header: "Incidents",
    cell: (item: PatrolReport) => (
      <Badge variant={item.incidents > 0 ? 'destructive' : 'secondary'}>
        {item.incidents}
      </Badge>
    ),
  },
  {
    key: "status",
    header: "Status",
    cell: (item: PatrolReport) => (
      <Badge variant={
        item.status === 'completed' ? 'default' : 
        item.status === 'in-progress' ? 'secondary' : 'outline'
      }>
        {item.status}
      </Badge>
    ),
  },
  {
    key: "supervisorApproval",
    header: "Approval",
    cell: (item: PatrolReport) => (
      <Badge variant={
        item.supervisorApproval === 'approved' ? 'default' :
        item.supervisorApproval === 'rejected' ? 'destructive' : 'secondary'
      }>
        {item.supervisorApproval}
      </Badge>
    ),
  },
  {
    key: "compliance",
    header: "Compliance",
    cell: (item: PatrolReport) => (
      <Badge variant={
        item.compliance === 'compliant' ? 'default' :
        item.compliance === 'non-compliant' ? 'destructive' : 'secondary'
      }>
        {item.compliance}
      </Badge>
    ),
  },
  {
    key: "actions",
    header: "Actions",
    cell: (_item: PatrolReport) => (
      <div className="flex gap-2">
        <Button variant="outline" size="sm">
          <Eye className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="sm">
          <Download className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="sm">
          <Printer className="h-4 w-4" />
        </Button>
      </div>
    ),
  },
];

export default function ReportsPage() {
  const { hasPermission: _hasPermission } = usePermissions();
  const { reports: _reports } = useReports();
  const [searchQuery, setSearchQuery] = useState("");
  const [dateRange, setDateRange] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [complianceFilter, setComplianceFilter] = useState("all");
  const [selectedReports, setSelectedReports] = useState<string[]>([]);

  // Mock data for demonstration
  const mockReports: PatrolReport[] = [
    {
      id: "report-1",
      guardName: "John Smith",
      routeName: "North Wing Route",
      startTime: new Date('2024-01-20T08:00:00'),
      endTime: new Date('2024-01-20T09:30:00'),
      completedCheckpoints: 8,
      totalCheckpoints: 8,
      incidents: 0,
      status: 'completed',
      supervisorApproval: 'approved',
      compliance: 'compliant'
    },
    {
      id: "report-2",
      guardName: "Sarah Johnson",
      routeName: "South Wing Route",
      startTime: new Date('2024-01-20T09:15:00'),
      endTime: new Date('2024-01-20T10:45:00'),
      completedCheckpoints: 6,
      totalCheckpoints: 6,
      incidents: 1,
      status: 'completed',
      supervisorApproval: 'pending',
      compliance: 'pending'
    },
    {
      id: "report-3",
      guardName: "Mike Wilson",
      routeName: "Parking Garage Route",
      startTime: new Date('2024-01-20T10:00:00'),
      endTime: null,
      completedCheckpoints: 3,
      totalCheckpoints: 5,
      incidents: 0,
      status: 'in-progress',
      supervisorApproval: 'pending',
      compliance: 'pending'
    },
    {
      id: "report-4",
      guardName: "Lisa Brown",
      routeName: "Perimeter Route",
      startTime: new Date('2024-01-19T20:00:00'),
      endTime: new Date('2024-01-19T21:30:00'),
      completedCheckpoints: 12,
      totalCheckpoints: 12,
      incidents: 2,
      status: 'completed',
      supervisorApproval: 'approved',
      compliance: 'non-compliant'
    }
  ];

  const filteredReports = mockReports.filter(report => {
    const matchesSearch = report.guardName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         report.routeName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || report.status === statusFilter;
    const matchesCompliance = complianceFilter === 'all' || report.compliance === complianceFilter;
    
    return matchesSearch && matchesStatus && matchesCompliance;
  });

  const handleBulkDownload = () => {
    if (selectedReports.length === 0) {
      toast.error("Please select reports to download");
      return;
    }
    toast.success(`Downloading ${selectedReports.length} reports...`);
  };

  const handleBulkExport = (format: 'pdf' | 'excel' | 'csv') => {
    if (selectedReports.length === 0) {
      toast.error("Please select reports to export");
      return;
    }
    toast.success(`Exporting ${selectedReports.length} reports as ${format.toUpperCase()}...`);
  };

  const handleSelectAll = () => {
    if (selectedReports.length === filteredReports.length) {
      setSelectedReports([]);
    } else {
      setSelectedReports(filteredReports.map(r => r.id));
    }
  };

  return (
    <PatrolPermissionGate permission="read:patrol-reports">
      <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 py-6">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Patrol Reports</h1>
            <p className="text-sm text-muted-foreground mt-1">
              View and export patrol reports with Kenyan compliance standards
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Calendar className="mr-2 h-4 w-4" />
              Date Range
            </Button>
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              Advanced Filters
            </Button>
          </div>
        </div>

        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle>Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search reports..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="px-3 py-2 border rounded-md text-sm"
              >
                <option value="all">All Dates</option>
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="custom">Custom Range</option>
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 border rounded-md text-sm"
              >
                <option value="all">All Status</option>
                <option value="completed">Completed</option>
                <option value="in-progress">In Progress</option>
                <option value="paused">Paused</option>
              </select>
              <select
                value={complianceFilter}
                onChange={(e) => setComplianceFilter(e.target.value)}
                className="px-3 py-2 border rounded-md text-sm"
              >
                <option value="all">All Compliance</option>
                <option value="compliant">Compliant</option>
                <option value="non-compliant">Non-Compliant</option>
                <option value="pending">Pending</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Reports Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Patrol Reports ({filteredReports.length})</CardTitle>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={handleSelectAll}
                >
                  {selectedReports.length === filteredReports.length ? 'Deselect All' : 'Select All'}
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={handleBulkDownload}
                  disabled={selectedReports.length === 0}
                >
                  <Download className="mr-2 h-4 w-4" />
                  Bulk Download
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleBulkExport('pdf')}
                  disabled={selectedReports.length === 0}
                >
                  <FileText className="mr-2 h-4 w-4" />
                  Export PDF
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleBulkExport('excel')}
                  disabled={selectedReports.length === 0}
                >
                  <FileText className="mr-2 h-4 w-4" />
                  Export Excel
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <DataTable
              columns={columns}
              data={filteredReports}
            />
          </CardContent>
        </Card>

        {/* Statistics */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Reports</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockReports.length}</div>
              <p className="text-xs text-muted-foreground">
                All time
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed Today</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {mockReports.filter(r => r.status === 'completed' && 
                  new Date(r.endTime!).toDateString() === new Date().toDateString()).length}
              </div>
              <p className="text-xs text-muted-foreground">
                Today's completed patrols
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Approval</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {mockReports.filter(r => r.supervisorApproval === 'pending').length}
              </div>
              <p className="text-xs text-muted-foreground">
                Awaiting supervisor review
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Compliance Rate</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {Math.round((mockReports.filter(r => r.compliance === 'compliant').length / mockReports.length) * 100)}%
              </div>
              <p className="text-xs text-muted-foreground">
                Meeting standards
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Kenyan Compliance Notice */}
        <Card className="border-blue-200 bg-blue-50">
          <CardHeader>
            <CardTitle className="text-blue-800">Kenyan Compliance Standards</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-blue-700 space-y-2">
              <p>• All reports include digital signatures for authenticity</p>
              <p>• GPS coordinates verified for location accuracy</p>
              <p>• Audit trail maintained for regulatory compliance</p>
              <p>• Data retention: 7 years minimum for patrol reports</p>
            </div>
          </CardContent>
        </Card>
        </div>
      </div>
    </PatrolPermissionGate>
  );
} 