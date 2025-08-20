"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { Label } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  Building,
  BellRing,
  Settings,
  DollarSign,
} from "lucide-react";

export default function PropertySettingsPage() {
  return (
    <div className="py-10">
      <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Property Settings</h1>
          <p className="text-sm text-muted-foreground mt-1">Configure property management system settings and preferences</p>
        </div>
      </div>

             {/* Settings Grid */}
       <div className="grid gap-6 grid-cols-1">
        {/* Property Information */}
        <Card className="shadow-lg">
          <CardHeader className="flex flex-row items-center space-y-0 pb-2">
            <Building className="h-4 w-4 mr-2" />
            <CardTitle className="text-sm font-medium">Property Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="propertyName">Property Name</Label>
              <Input id="propertyName" placeholder="Enter property name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="propertyType">Property Type</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select property type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="residential">Residential</SelectItem>
                  <SelectItem value="commercial">Commercial</SelectItem>
                  <SelectItem value="mixed">Mixed Use</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Input id="address" placeholder="Enter property address" />
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card className="shadow-lg">
          <CardHeader className="flex flex-row items-center space-y-0 pb-2">
            <BellRing className="h-4 w-4 mr-2" />
            <CardTitle className="text-sm font-medium">Notification Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Maintenance Alerts</Label>
                <p className="text-xs text-muted-foreground">Receive alerts for maintenance requests</p>
              </div>
              <Switch />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Lease Notifications</Label>
                <p className="text-xs text-muted-foreground">Get notified about lease renewals and expiries</p>
              </div>
              <Switch />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Payment Reminders</Label>
                <p className="text-xs text-muted-foreground">Send automatic payment reminders to tenants</p>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>

        {/* Financial Settings */}
        <Card className="shadow-lg">
          <CardHeader className="flex flex-row items-center space-y-0 pb-2">
            <DollarSign className="h-4 w-4 mr-2" />
            <CardTitle className="text-sm font-medium">Financial Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="currency">Currency</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select currency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="usd">USD ($)</SelectItem>
                  <SelectItem value="eur">EUR (€)</SelectItem>
                  <SelectItem value="gbp">GBP (£)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="paymentDue">Payment Due Day</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select due day" />
                </SelectTrigger>
                <SelectContent>
                  {[1, 5, 10, 15, 20, 25, 30].map((day) => (
                    <SelectItem key={day} value={day.toString()}>
                      {day}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Late Fee</Label>
                <p className="text-xs text-muted-foreground">Enable automatic late fee charges</p>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>

        {/* Maintenance Settings */}
        <Card className="shadow-lg">
          <CardHeader className="flex flex-row items-center space-y-0 pb-2">
            <Settings className="h-4 w-4 mr-2" />
            <CardTitle className="text-sm font-medium">Maintenance Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="priorityLevels">Priority Levels</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select priority levels" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="3">3 Levels (Low, Medium, High)</SelectItem>
                  <SelectItem value="4">4 Levels (Low, Medium, High, Critical)</SelectItem>
                  <SelectItem value="5">5 Levels (Very Low to Very High)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Auto-Assignment</Label>
                <p className="text-xs text-muted-foreground">Automatically assign maintenance requests</p>
              </div>
              <Switch />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Tenant Requests</Label>
                <p className="text-xs text-muted-foreground">Allow tenants to submit maintenance requests</p>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-4">
        <Button variant="outline">Cancel</Button>
        <Button>Save Changes</Button>
      </div>
      </div>
    </div>
  );
} 