"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/unified';
import { Label } from '@/components/ui/unified';
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

export default function JournalsSettingsPage() {
  return (
    <div className="space-y-6">
      <div className="container space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Journals Settings</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Configure journal retention and compliance settings.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Journal Retention</CardTitle>
            <CardDescription>
              Define how journals are retained for compliance.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Record Operations Events</Label>
                <p className="text-sm text-muted-foreground">
                  Track all operational events in the journal
                </p>
              </div>
              <Switch />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Record Administrative Events</Label>
                <p className="text-sm text-muted-foreground">
                  Track all administrative events in the journal
                </p>
              </div>
              <Switch />
            </div>

            <div className="space-y-2">
              <Label>Live Journal Retention Period</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select retention period" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="30">Last 30 Days</SelectItem>
                  <SelectItem value="90">Last 90 Days</SelectItem>
                  <SelectItem value="365">Last Year</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Archived Journal Retention Period</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select retention period" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Last Year</SelectItem>
                  <SelectItem value="2">2 Calendar Years</SelectItem>
                  <SelectItem value="3">3 Calendar Years</SelectItem>
                  <SelectItem value="5">5 Calendar Years</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Journal Download Approver</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select approver" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="user1">John Doe</SelectItem>
                  <SelectItem value="user2">Jane Smith</SelectItem>
                  <SelectItem value="user3">Mike Johnson</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Journal Export</CardTitle>
            <CardDescription>
              Configure automatic journal export settings.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Export Journals Automatically</Label>
                <p className="text-sm text-muted-foreground">
                  Enable automatic journal exports
                </p>
              </div>
              <Switch />
            </div>

            <div className="space-y-2">
              <Label>Export Frequency</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select frequency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                  <SelectItem value="yearly">Yearly</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Exported Journal Destination</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select destination" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="internal">Internal Storage</SelectItem>
                  <SelectItem value="cloud">Secure Cloud</SelectItem>
                  <SelectItem value="ftp">External FTP</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Journal Alerts</CardTitle>
            <CardDescription>
              Configure journal alert settings.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Enable Journal Alerts</Label>
                <p className="text-sm text-muted-foreground">
                  Receive alerts for journal events
                </p>
              </div>
              <Switch />
            </div>

            <div className="space-y-2">
              <Label>Alert Types</Label>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox id="admin" />
                  <Label htmlFor="admin">Administrative Events</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="compliance" />
                  <Label htmlFor="compliance">Compliance-Impact Actions</Label>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Archived Journal Retrieval Access</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select access level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admins">Admins Only</SelectItem>
                  <SelectItem value="compliance">Compliance Team</SelectItem>
                  <SelectItem value="approvers">All Approvers</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
} 