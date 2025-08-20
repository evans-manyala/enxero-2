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
import { 
  Trash2, 
  AlertTriangle, 
  Download, 
  Calendar,
  Building,
  Settings,
  FileText,
  DollarSign,
  HardDrive,
  RefreshCw,
  Archive
} from "lucide-react";
import { DataTable } from "@/components/ui/data-table";

// Mock data for expired subscriptions
const expiredSubscriptions = [
  {
    id: 1,
    companyName: "Acme Corporation",
    subscriptionExpired: "2024-01-15",
    dataRetentionUntil: "2024-04-15",
    dataSize: "2.3 GB",
    userCount: 45,
    propertyCount: 12,
    daysUntilDeletion: 15,
    status: "Retention Period"
  },
  {
    id: 2,
    companyName: "TechStart Inc",
    subscriptionExpired: "2024-02-01",
    dataRetentionUntil: "2024-05-01",
    dataSize: "1.7 GB",
    userCount: 23,
    propertyCount: 8,
    daysUntilDeletion: 30,
    status: "Retention Period"
  },
  {
    id: 3,
    companyName: "Global Solutions Ltd",
    subscriptionExpired: "2024-01-30",
    dataRetentionUntil: "2024-04-30",
    dataSize: "3.1 GB",
    userCount: 67,
    propertyCount: 15,
    daysUntilDeletion: 5,
    status: "Critical"
  },
  {
    id: 4,
    companyName: "Innovation Corp",
    subscriptionExpired: "2024-02-15",
    dataRetentionUntil: "2024-05-15",
    dataSize: "0.8 GB",
    userCount: 12,
    propertyCount: 3,
    daysUntilDeletion: 45,
    status: "Retention Period"
  },
  {
    id: 5,
    companyName: "Legacy Systems",
    subscriptionExpired: "2024-01-10",
    dataRetentionUntil: "2024-04-10",
    dataSize: "4.2 GB",
    userCount: 89,
    propertyCount: 22,
    daysUntilDeletion: 0,
    status: "Ready for Deletion"
  }
];

// Mock data for cleanup history
const cleanupHistory = [
  {
    id: 1,
    date: "2024-03-15 14:30:00",
    company: "Old Tech Solutions",
    action: "Data Deleted",
    dataSize: "1.5 GB",
    reason: "Retention period expired"
  },
  {
    id: 2,
    date: "2024-03-14 10:15:00",
    company: "Startup XYZ",
    action: "Retention Extended",
    dataSize: "0.8 GB",
    reason: "Customer request"
  },
  {
    id: 3,
    date: "2024-03-13 16:45:00",
    company: "Test Company",
    action: "Data Exported",
    dataSize: "2.1 GB",
    reason: "Before deletion"
  }
];

export default function DataCleanupPage() {
  const [_selectedCompanies, _setSelectedCompanies] = useState<number[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleBulkAction = (_action: string) => {
    setIsProcessing(true);
    // Simulate processing
    setTimeout(() => {
      setIsProcessing(false);
    }, 2000);
  };

  const columns = [
    { key: "companyName", header: "Company Name" },
    { key: "subscriptionExpired", header: "Subscription Expired" },
    { key: "dataRetentionUntil", header: "Data Retention Until" },
    { key: "dataSize", header: "Data Size" },
    { key: "userCount", header: "Users" },
    { key: "propertyCount", header: "Properties" },
    { 
      key: "daysUntilDeletion", 
      header: "Days Until Deletion",
      cell: (item: unknown) => {
        const cleanupItem = item as { daysUntilDeletion: number };
        return (
          <div className="flex items-center gap-2">
            <span className={cleanupItem.daysUntilDeletion <= 7 ? "text-red-600 font-semibold" : ""}>
              {cleanupItem.daysUntilDeletion}
            </span>
            {cleanupItem.daysUntilDeletion <= 7 && <AlertTriangle className="h-4 w-4 text-red-600" />}
          </div>
        );
      }
    },
    { 
      key: "status", 
      header: "Status",
      cell: (item: unknown) => {
        const cleanupItem = item as { status: string };
        return (
          <Badge 
            variant={
              cleanupItem.status === "Critical" ? "destructive" : 
              cleanupItem.status === "Ready for Deletion" ? "secondary" : 
              "outline"
            }
            className={
              cleanupItem.status === "Critical" ? "bg-red-100 text-red-800" :
              cleanupItem.status === "Ready for Deletion" ? "bg-yellow-100 text-yellow-800" :
              "bg-blue-100 text-blue-800"
            }
          >
            {cleanupItem.status}
          </Badge>
        );
      }
    },
    {
      key: "actions",
      header: "Actions",
      cell: (_item: unknown) => (
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" title="Extend Retention">
            <Calendar className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" title="Export Data">
            <Download className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" title="Delete Data">
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  const cleanupHistoryColumns = [
    { key: "date", header: "Date & Time" },
    { key: "company", header: "Company" },
    { key: "action", header: "Action" },
    { key: "dataSize", header: "Data Size" },
    { key: "reason", header: "Reason" },
  ];

  const totalStorageUsed = expiredSubscriptions.reduce((sum, item) => {
    return sum + parseFloat(item.dataSize.replace(' GB', ''));
  }, 0);

  const criticalCompanies = expiredSubscriptions.filter(item => item.daysUntilDeletion <= 7).length;

  return (
    <div className="space-y-6 pt-6 px-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Data Cleanup</h1>
        <p className="text-sm text-muted-foreground">
          Manage expired subscription data retention and cleanup operations
        </p>
      </div>

      {/* Analytics Dashboard */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Storage Used</CardTitle>
            <HardDrive className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalStorageUsed.toFixed(1)} GB</div>
            <p className="text-xs text-muted-foreground">
              By expired subscriptions
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Companies in Retention</CardTitle>
            <Building className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{expiredSubscriptions.length}</div>
            <p className="text-xs text-muted-foreground">
              With expired subscriptions
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical (≤7 days)</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{criticalCompanies}</div>
            <p className="text-xs text-muted-foreground">
              Require immediate attention
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cost Savings</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$1,247</div>
            <p className="text-xs text-muted-foreground">
              Monthly storage costs
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Retention Policy Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Retention Policy Settings
          </CardTitle>
          <CardDescription>
            Configure data retention policies for expired subscriptions
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <label className="text-sm font-medium">Default Retention Period</label>
              <select className="w-full p-2 border rounded-md">
                <option>90 days</option>
                <option>60 days</option>
                <option>30 days</option>
                <option>7 days</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Critical Alert Threshold</label>
              <select className="w-full p-2 border rounded-md">
                <option>7 days</option>
                <option>3 days</option>
                <option>1 day</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Auto-Archive</label>
              <select className="w-full p-2 border rounded-md">
                <option>Enabled</option>
                <option>Disabled</option>
              </select>
            </div>
          </div>
          
          <div className="flex gap-2">
            <Button variant="outline" className="flex items-center gap-2">
              <Archive className="h-4 w-4" />
              Archive to Cold Storage
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Export Policy Report
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Expired Subscriptions Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Expired Subscriptions
          </CardTitle>
          <CardDescription>
            Companies with expired subscriptions and their data retention status
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex items-center justify-between">
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => handleBulkAction('extend')}
                disabled={isProcessing}
              >
                {isProcessing ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Calendar className="h-4 w-4" />}
                Extend Retention
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => handleBulkAction('export')}
                disabled={isProcessing}
              >
                {isProcessing ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
                Bulk Export
              </Button>
              <Button 
                variant="destructive" 
                size="sm"
                onClick={() => handleBulkAction('delete')}
                disabled={isProcessing}
              >
                {isProcessing ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                Bulk Delete
              </Button>
            </div>
            <Badge variant="outline" className="bg-blue-50 text-blue-700">
              {expiredSubscriptions.length} companies
            </Badge>
          </div>
          
          <DataTable 
            data={expiredSubscriptions} 
            columns={columns}
            searchKey="companyName"
          />
        </CardContent>
      </Card>

      {/* Cleanup History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Cleanup History
          </CardTitle>
          <CardDescription>
            Recent cleanup operations and their outcomes
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable 
            data={cleanupHistory} 
            columns={cleanupHistoryColumns}
            searchKey="company"
          />
        </CardContent>
      </Card>
    </div>
  );
}
