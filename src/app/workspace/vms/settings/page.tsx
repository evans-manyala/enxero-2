'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { vmsSettingsSchema, type VMSSettings } from '@/lib/validations/vms';
import { FormField } from '@/components/ui/unified/FormField';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';

import { Switch } from '@/components/ui/switch';
import { toast } from '@/components/ui/use-toast';

const defaultSettings: VMSSettings = {
  preRegistrationRequired: true,
  maxVisitorsPerTenant: 10,
  blacklistDuration: 30,
  requireHostApproval: true,
  allowMultiplePasses: false,
  parkingPassLimit: 5,
};

export default function VMSSettings() {
  const [loading, setLoading] = useState(false);

  const form = useForm<VMSSettings>({
    resolver: zodResolver(vmsSettingsSchema),
    defaultValues: defaultSettings,
  });

  const onSubmit = async (_data: VMSSettings) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      toast({
        title: 'Success',
        description: 'Settings have been updated successfully.',
      });
    } catch {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to update settings. Please try again.',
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
          <h1 className="text-2xl font-bold tracking-tight">VMS Settings</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Configure visitor management system settings
          </p>
        </div>
      </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>General Settings</CardTitle>
              <CardDescription>Configure general visitor management settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-row items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                  <label className="text-base font-medium">
                        Require Pre-registration
                  </label>
                  <p className="text-sm text-muted-foreground">
                        Visitors must be pre-registered before arrival
                  </p>
                    </div>
                      <Switch
                  checked={form.watch("preRegistrationRequired")}
                  onCheckedChange={(value) => form.setValue("preRegistrationRequired", value)}
                />
              </div>

              <div className="flex flex-row items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                  <label className="text-base font-medium">
                        Require Host Approval
                  </label>
                  <p className="text-sm text-muted-foreground">
                        Host must approve visitor check-in
                  </p>
                    </div>
                      <Switch
                  checked={form.watch("requireHostApproval")}
                  onCheckedChange={(value) => form.setValue("requireHostApproval", value)}
                      />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Pass Settings</CardTitle>
              <CardDescription>Configure visitor pass settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="maxVisitorsPerTenant"
                label="Maximum Visitors per Tenant"
                description="Maximum number of concurrent visitors allowed per tenant"
                placeholder="Enter maximum visitors per tenant"
                        type="number"
              />

              <FormField
                control={form.control}
                name="parkingPassLimit"
                label="Parking Pass Limit"
                description="Maximum number of parking passes that can be issued"
                placeholder="Enter parking pass limit"
                        type="number"
              />

              <div className="flex flex-row items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                  <label className="text-base font-medium">
                        Allow Multiple Passes
                  </label>
                  <p className="text-sm text-muted-foreground">
                        Visitors can have multiple active passes
                  </p>
                    </div>
                      <Switch
                  checked={form.watch("allowMultiplePasses")}
                  onCheckedChange={(value) => form.setValue("allowMultiplePasses", value)}
                      />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Blacklist Settings</CardTitle>
              <CardDescription>Configure blacklist management settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="blacklistDuration"
                label="Blacklist Duration (Days)"
                description="Number of days a visitor remains blacklisted"
                placeholder="Enter blacklist duration in days"
                        type="number"
              />
            </CardContent>
          </Card>

          <div className="flex justify-end gap-2">
            <Button type="submit" disabled={loading}>
              {loading ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
} 