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
import { Plus, Trash2 } from "lucide-react";
import { DataTable } from "@/components/ui/data-table";

const taxRates = [
  {
    id: 1,
    name: "VAT",
    rate: 16,
    description: "Value Added Tax",
  },
];

export default function TaxesSettingsPage() {
  const columns = [
    { key: "name", header: "Name" },
    {
      key: "rate",
      header: "Rate",
      cell: (tax: (typeof taxRates)[0]) => `${tax.rate}%`,
    },
    { key: "description", header: "Description" },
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
        <h1 className="text-2xl font-bold">Tax Settings</h1>
        <p className="text-muted-foreground">
          Manage tax rates and configurations.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Tax Rates</CardTitle>
          <CardDescription>
            Configure tax rates for different categories.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-medium">Current Tax Rates</h3>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Tax Rate
            </Button>
          </div>

          <DataTable data={taxRates} columns={columns} />
          <div className="mb-4" />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Tax Settings</CardTitle>
          <CardDescription>
            Configure general tax-related settings.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="taxNumber">Tax Registration Number</Label>
            <Input id="taxNumber" placeholder="Enter tax registration number" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="taxPeriod">Tax Period</Label>
            <Input id="taxPeriod" type="month" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="taxAuthority">Tax Authority</Label>
            <Input id="taxAuthority" placeholder="Enter tax authority name" />
          </div>

          <Button>Save Changes</Button>
        </CardContent>
      </Card>
    </div>
  );
}
