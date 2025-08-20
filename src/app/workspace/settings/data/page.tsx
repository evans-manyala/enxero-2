"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Label } from '@/components/ui/unified';
import { Switch } from "@/components/ui/switch";
import { Download, Upload, Trash2, Database } from "lucide-react";
import { DataTable } from "@/components/ui/data-table";

const importHistory = [
  {
    id: 1,
    date: "2024-03-15",
    type: "CSV Import",
    status: "Completed",
  },
];

export default function DataManagementSettingsPage() {
  const columns = [
    { key: "date", header: "Date" },
    { key: "type", header: "Type" },
    {
      key: "status",
      header: "Status",
      cell: (item: (typeof importHistory)[0]) => (
        <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">
          {item.status}
        </span>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      cell: () => (
        <div className="flex justify-end">
          <Button variant="ghost" size="icon">
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Data Management</h1>
        <p className="text-muted-foreground">
          Manage your data backups, exports, and storage settings.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Backup Settings</CardTitle>
          <CardDescription>
            Configure automatic backups and storage settings.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Automatic Backups</Label>
              <p className="text-sm text-muted-foreground">
                Enable daily automatic backups
              </p>
            </div>
            <Switch />
          </div>
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Backup Retention</Label>
              <p className="text-sm text-muted-foreground">
                Keep backups for 30 days
              </p>
            </div>
            <Switch defaultChecked />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Data Export</CardTitle>
          <CardDescription>
            Export your data in various formats.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Export Data</Label>
            <div className="flex items-center gap-4">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Download CSV
              </Button>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Download JSON
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Data Import</CardTitle>
          <CardDescription>Import data from external sources.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Import Data</Label>
            <div className="flex items-center gap-4">
              <Button variant="outline">
                <Upload className="h-4 w-4 mr-2" />
                Upload File
              </Button>
              <Button variant="outline">
                <Database className="h-4 w-4 mr-2" />
                Import from Database
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Import History</Label>
            <DataTable data={importHistory} columns={columns} />
            <div className="mb-4" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
