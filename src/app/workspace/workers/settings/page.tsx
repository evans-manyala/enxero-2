"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { FormField } from '@/components/ui/unified/FormField';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';

import { Switch } from "@/components/ui/switch";
import { toast } from "@/components/ui/use-toast";
import { Users, Clock, Shield } from 'lucide-react';

// Validation schema for worker settings
const workerSettingsSchema = z.object({
  maxWorkersPerShift: z.number().min(1).max(100),
  shiftDuration: z.number().min(4).max(12),
  requireApproval: z.boolean(),
  allowOvertime: z.boolean(),
  autoAssignment: z.boolean(),
  notificationEnabled: z.boolean(),
  emergencyContact: z.string().min(1, "Emergency contact is required"),
  defaultLocation: z.string().min(1, "Default location is required"),
  shiftOverlap: z.number().min(0).max(4),
  breakDuration: z.number().min(15).max(120),
});

type WorkerSettings = z.infer<typeof workerSettingsSchema>;

const defaultSettings: WorkerSettings = {
  maxWorkersPerShift: 10,
  shiftDuration: 8,
  requireApproval: true,
  allowOvertime: false,
  autoAssignment: true,
  notificationEnabled: true,
  emergencyContact: "",
  defaultLocation: "",
  shiftOverlap: 1,
  breakDuration: 30,
};

export default function WorkerSettingsPage() {
  const [loading, setLoading] = useState(false);

  const form = useForm<WorkerSettings>({
    resolver: zodResolver(workerSettingsSchema),
    defaultValues: defaultSettings,
  });

  const onSubmit = async (_data: WorkerSettings) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast({
        title: "Success",
        description: "Worker settings have been updated successfully.",
      });
    } catch {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to update worker settings. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 py-6">
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Worker Management Settings</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Configure worker management system settings and preferences
          </p>
        </div>
      </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* General Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  General Settings
                </CardTitle>
                <CardDescription>Configure general worker management settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="maxWorkersPerShift"
                label="Maximum Workers per Shift"
                description="Maximum number of workers that can be assigned to a single shift"
                placeholder="Enter maximum workers per shift"
                          type="number"
                />

                <FormField
                  control={form.control}
                  name="shiftDuration"
                label="Default Shift Duration (hours)"
                description="Default duration for worker shifts in hours"
                placeholder="Enter shift duration"
                          type="number"
                />

                <FormField
                  control={form.control}
                  name="shiftOverlap"
                label="Shift Overlap (hours)"
                description="Allowable overlap time between consecutive shifts"
                placeholder="Enter shift overlap"
                          type="number"
                />
              </CardContent>
            </Card>

            {/* Approval Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Approval Settings
                </CardTitle>
                <CardDescription>Configure worker assignment approval requirements</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
              <div className="flex flex-row items-center justify-between rounded-lg border p-4">
                      <div className="space-y-0.5">
                  <label className="text-base font-medium">
                          Require Manager Approval
                  </label>
                  <p className="text-sm text-muted-foreground">
                          All worker assignments must be approved by a manager
                  </p>
                      </div>
                        <Switch
                  checked={form.watch("requireApproval")}
                  onCheckedChange={(value) => form.setValue("requireApproval", value)}
                />
              </div>

              <div className="flex flex-row items-center justify-between rounded-lg border p-4">
                      <div className="space-y-0.5">
                  <label className="text-base font-medium">
                          Enable Auto-Assignment
                  </label>
                  <p className="text-sm text-muted-foreground">
                          Automatically assign workers to shifts based on availability
                  </p>
                      </div>
                        <Switch
                  checked={form.watch("autoAssignment")}
                  onCheckedChange={(value) => form.setValue("autoAssignment", value)}
                />
              </div>
              </CardContent>
            </Card>

            {/* Overtime Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Overtime Settings
                </CardTitle>
                <CardDescription>Configure overtime policies and limits</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
              <div className="flex flex-row items-center justify-between rounded-lg border p-4">
                      <div className="space-y-0.5">
                  <label className="text-base font-medium">
                          Allow Overtime
                  </label>
                  <p className="text-sm text-muted-foreground">
                          Allow workers to work overtime shifts
                  </p>
                      </div>
                        <Switch
                  checked={form.watch("allowOvertime")}
                  onCheckedChange={(value) => form.setValue("allowOvertime", value)}
                />
              </div>

                <FormField
                  control={form.control}
                  name="breakDuration"
                label="Break Duration (minutes)"
                description="Standard break duration for workers during shifts"
                placeholder="Enter break duration"
                          type="number"
                />
              </CardContent>
            </Card>

            {/* Notification Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Notification Settings
                </CardTitle>
                <CardDescription>Configure notification preferences for worker management</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
              <div className="flex flex-row items-center justify-between rounded-lg border p-4">
                      <div className="space-y-0.5">
                  <label className="text-base font-medium">
                          Enable Notifications
                  </label>
                  <p className="text-sm text-muted-foreground">
                          Send notifications for shift changes and assignments
                  </p>
                      </div>
                        <Switch
                  checked={form.watch("notificationEnabled")}
                  onCheckedChange={(value) => form.setValue("notificationEnabled", value)}
                />
              </div>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Contact Information
                </CardTitle>
                <CardDescription>Configure emergency contact and location settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="emergencyContact"
                label="Emergency Contact"
                description="Primary emergency contact for worker-related incidents"
                          placeholder="Enter emergency contact number"
                />

                <FormField
                  control={form.control}
                  name="defaultLocation"
                label="Default Location"
                description="Default location for worker assignments"
                          placeholder="Enter default worker location"
                />
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex justify-end gap-4">
              <Button variant="outline" type="button" onClick={() => form.reset()}>
                Reset to Defaults
              </Button>
              <Button type="submit" disabled={loading}>
                {loading ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </form>
      </div>
    </div>
  );
} 