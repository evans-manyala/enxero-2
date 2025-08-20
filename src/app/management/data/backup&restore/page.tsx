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
  Upload, 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  Database,
  HardDrive,
  Settings,
  RefreshCw,
  FileText,
  Calendar
} from "lucide-react";
import { DataTable } from "@/components/ui/data-table";

// Mock data for backup status
const backupStatus = {
  lastBackup: "2024-03-15 14:30:00",
  nextBackup: "2024-03-16 02:00:00",
  backupSize: "2.3 GB",
  location: "AWS S3 - us-east-1",
  status: "success",
  health: "good"
};

// Mock data for backup history
const backupHistory = [
  {
    id: 1,
    date: "2024-03-15 14:30:00",
    type: "Automated",
    size: "2.3 GB",
    status: "Completed",
    duration: "5m 23s"
  },
  {
    id: 2,
    date: "2024-03-14 14:30:00",
    type: "Automated",
    size: "2.1 GB",
    status: "Completed",
    duration: "4m 45s"
  },
  {
    id: 3,
    date: "2024-03-13 14:30:00",
    type: "Manual",
    size: "2.2 GB",
    status: "Completed",
    duration: "5m 12s"
  },
  {
    id: 4,
    date: "2024-03-12 14:30:00",
    type: "Automated",
    size: "2.0 GB",
    status: "Failed",
    duration: "2m 15s"
  }
];

export default function BackupAndRestorePage() {
  const [isCreatingBackup, setIsCreatingBackup] = useState(false);
  const [backupProgress, setBackupProgress] = useState(0);

  const handleCreateBackup = async () => {
    setIsCreatingBackup(true);
    setBackupProgress(0);
    
    // Simulate backup progress
    const interval = setInterval(() => {
      setBackupProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsCreatingBackup(false);
          return 100;
        }
        return prev + 10;
      });
    }, 500);
  };

  const columns = [
    { key: "date", header: "Date & Time" },
    { key: "type", header: "Type" },
    { key: "size", header: "Size" },
    { 
      key: "status", 
      header: "Status",
      cell: (item: unknown) => {
        const backupItem = item as { status: string };
        return (
          <Badge 
            variant={backupItem.status === "Completed" ? "default" : "destructive"}
            className={backupItem.status === "Completed" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}
          >
            {backupItem.status}
          </Badge>
        );
      }
    },
    { key: "duration", header: "Duration" },
    {
      key: "actions",
      header: "Actions",
      cell: (_item: unknown) => (
        <div className="flex gap-2">
          <Button variant="ghost" size="sm">
            <Download className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm">
            <Upload className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6 pt-6 px-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Backup and Restore</h1>
        <p className="text-sm text-muted-foreground">
          Manage system backups and restore operations
        </p>
      </div>

      {/* Backup Status Dashboard */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Last Backup</CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{backupStatus.lastBackup}</div>
            <p className="text-xs text-muted-foreground">
              {backupStatus.status === "success" ? "Backup completed successfully" : "Backup failed"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Next Backup</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{backupStatus.nextBackup}</div>
            <p className="text-xs text-muted-foreground">
              Automated backup scheduled
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Backup Size</CardTitle>
            <HardDrive className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{backupStatus.backupSize}</div>
            <p className="text-xs text-muted-foreground">
              Stored in {backupStatus.location}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Health Status</CardTitle>
            {backupStatus.health === "good" ? (
              <CheckCircle className="h-4 w-4 text-green-600" />
            ) : (
              <AlertTriangle className="h-4 w-4 text-yellow-600" />
            )}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold capitalize">{backupStatus.health}</div>
            <p className="text-xs text-muted-foreground">
              System backup health
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Manual Backup Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Manual Backup Operations
          </CardTitle>
          <CardDescription>
            Create manual backups and configure backup settings
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <Button 
              onClick={handleCreateBackup}
              disabled={isCreatingBackup}
              className="flex items-center gap-2"
            >
              {isCreatingBackup ? (
                <RefreshCw className="h-4 w-4 animate-spin" />
              ) : (
                <Download className="h-4 w-4" />
              )}
              {isCreatingBackup ? "Creating Backup..." : "Create Backup Now"}
            </Button>
            
            <Button variant="outline" className="flex items-center gap-2">
              <Upload className="h-4 w-4" />
              Restore from Backup
            </Button>
          </div>

          {isCreatingBackup && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Backup Progress</span>
                <span>{backupProgress}%</span>
              </div>
              <Progress value={backupProgress} className="w-full" />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Backup History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Backup History
          </CardTitle>
          <CardDescription>
            Recent backup operations and their status
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable 
            data={backupHistory} 
            columns={columns}
            searchKey="type"
          />
        </CardContent>
      </Card>

      {/* Restore Operations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5" />
            Restore Operations
          </CardTitle>
          <CardDescription>
            Restore system data from available backups
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium">Select Backup Point</label>
              <select className="w-full p-2 border rounded-md">
                <option>2024-03-15 14:30:00 (Latest)</option>
                <option>2024-03-14 14:30:00</option>
                <option>2024-03-13 14:30:00</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Restore Type</label>
              <select className="w-full p-2 border rounded-md">
                <option>Full System Restore</option>
                <option>Database Only</option>
                <option>Files Only</option>
              </select>
            </div>
          </div>
          
          <div className="flex gap-2">
            <Button variant="destructive" className="flex items-center gap-2">
              <Upload className="h-4 w-4" />
              Restore System
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Schedule Restore
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
