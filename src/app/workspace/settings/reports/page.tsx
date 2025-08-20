"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { Label } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Switch } from "@/components/ui/switch";
import { Plus, Trash2, FileText, Mail } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DataTable } from "@/components/ui/data-table";

const scheduledReports = [
  {
    id: 1,
    reportType: "Financial Summary",
    schedule: "Weekly",
    format: "PDF",
    recipients: 3,
  },
  {
    id: 2,
    reportType: "Sales Report",
    schedule: "Monthly",
    format: "Excel",
    recipients: 2,
  },
];

export default function ReportsSettingsPage() {
  const columns = [
    {
      key: "reportType",
      header: "Report Type",
      cell: (report: (typeof scheduledReports)[0]) => (
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4" />
          {report.reportType}
        </div>
      ),
    },
    { key: "schedule", header: "Schedule" },
    { key: "format", header: "Format" },
    {
      key: "recipients",
      header: "Recipients",
      cell: (report: (typeof scheduledReports)[0]) => (
        <div className="flex items-center gap-2">
          <Mail className="h-4 w-4" />
          {report.recipients} recipients
        </div>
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
        <h1 className="text-2xl font-bold">Report Settings</h1>
        <p className="text-muted-foreground">
          Configure report generation and scheduling settings.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Scheduled Reports</CardTitle>
          <CardDescription>
            Manage your automated report schedules.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-medium">Active Schedules</h3>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Schedule
            </Button>
          </div>

          <DataTable data={scheduledReports} columns={columns} />
          <div className="mb-4" />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Report Templates</CardTitle>
          <CardDescription>
            Customize your report templates and layouts.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Default Template</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select a template" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="modern">Modern</SelectItem>
                <SelectItem value="classic">Classic</SelectItem>
                <SelectItem value="minimal">Minimal</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Company Logo</Label>
            <Input type="file" accept="image/*" />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Include Charts</Label>
              <p className="text-sm text-muted-foreground">
                Add visual charts to reports
              </p>
            </div>
            <Switch defaultChecked />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
