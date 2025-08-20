"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Download, DollarSign, Users, AlertTriangle } from "lucide-react";
import { usePropertyStore } from '@/types/state/zustand-property';
import { useParams } from "next/navigation";
import { useClientTime } from '@/hooks';

type ReportType = "financial" | "occupancy" | "maintenance";

export default function PropertyReportsPage() {
  const params = useParams();
  const propertyId = params.propertyId as string;
  const { getProperty } = usePropertyStore();
  const property = getProperty(propertyId);
  const [currentTime] = useClientTime();
  const isClient = typeof window !== 'undefined';

  const [selectedReport, setSelectedReport] = useState<ReportType | null>(null);

  const handleGenerateReport = (reportType: ReportType) => {
    setSelectedReport(reportType);
    // Here you would typically make an API call to generate the report
    console.log(`Generating ${reportType} report for property ${propertyId}`);
  };

  const handleDownloadReport = () => {
    if (!selectedReport) return;
    // Here you would typically make an API call to download the report
    console.log(`Downloading ${selectedReport} report for property ${propertyId}`);
  };

  if (!property) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Property Not Found</h1>
          <p className="text-muted-foreground mb-4">
            The property you're looking for doesn't exist or has been removed.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Property Reports</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Generate and view reports for {property.name}
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
            <CardHeader>
            <CardTitle>Financial Reports</CardTitle>
            </CardHeader>
          <CardContent className="space-y-4">
              <div className="space-y-2">
              <p className="text-sm font-medium">Revenue Overview</p>
              <p className="text-sm text-muted-foreground">Track income and expenses</p>
                  </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">Payment History</p>
              <p className="text-sm text-muted-foreground">View payment records</p>
              </div>
            <Button variant="outline" className="w-full" onClick={() => handleGenerateReport("financial")}>
              <DollarSign className="mr-2 h-4 w-4" />
              Generate Financial Report
            </Button>
            </CardContent>
          </Card>

        <Card>
          <CardHeader>
            <CardTitle>Occupancy Reports</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <p className="text-sm font-medium">Occupancy Rate</p>
              <p className="text-sm text-muted-foreground">Track property occupancy</p>
              </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">Tenant History</p>
              <p className="text-sm text-muted-foreground">View tenant records</p>
            </div>
            <Button variant="outline" className="w-full" onClick={() => handleGenerateReport("occupancy")}>
              <Users className="mr-2 h-4 w-4" />
              Generate Occupancy Report
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Maintenance Reports</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <p className="text-sm font-medium">Issue Tracking</p>
              <p className="text-sm text-muted-foreground">Monitor maintenance issues</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">Service History</p>
              <p className="text-sm text-muted-foreground">View service records</p>
            </div>
            <Button variant="outline" className="w-full" onClick={() => handleGenerateReport("maintenance")}>
              <AlertTriangle className="mr-2 h-4 w-4" />
              Generate Maintenance Report
            </Button>
          </CardContent>
        </Card>
      </div>

      {selectedReport && (
      <Card>
        <CardHeader>
            <CardTitle>Generated Report</CardTitle>
        </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm font-medium capitalize">{selectedReport} Report</p>
                <p className="text-sm text-muted-foreground">
                  Generated on {isClient ? new Date(currentTime).toLocaleDateString() : ''}
                </p>
              </div>
              <Button onClick={handleDownloadReport}>
                <Download className="mr-2 h-4 w-4" />
                Download Report
              </Button>
            </div>
            <div className="border rounded-lg p-4">
              <p className="text-sm text-muted-foreground">
                Report preview will be displayed here
              </p>
          </div>
        </CardContent>
      </Card>
      )}
    </div>
  );
} 