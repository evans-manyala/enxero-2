"use client";



import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Badge } from "@/components/ui/badge";
import { Button } from '@/components/ui/unified';
import { usePropertyData } from "@/hooks/use-property-data";

import Link from "next/link";
import { AlertCircle, Building2, Users, Car, Key, UserCheck, Ticket } from "lucide-react";


export default function PropertyManagementPage() {
  const {
    property,
    isLoading,
    error,
    units,
    blocks,
    tenants,
    parkingSpaces,
    isValidProperty,
    propertyId: _propertyId,
  } = usePropertyData();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading property details...</p>
        </div>
      </div>
    );
  }

  if (error || !isValidProperty) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-destructive mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2 dark:text-foreground">Property Not Found</h1>
          <p className="text-muted-foreground mb-4 dark:text-muted-foreground/90">
            {error || "The property you're looking for doesn't exist or has been removed."}
          </p>
          <Button asChild>
            <Link href="/workspace/property-management?dev=true">Back to Properties</Link>
          </Button>
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2 dark:text-foreground">Property Not Found</h1>
          <p className="text-muted-foreground mb-4 dark:text-muted-foreground/90">
            The property you're looking for doesn't exist or has been removed.
          </p>
          <Button asChild>
            <Link href="/workspace/property-management?dev=true">Back to Properties</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 mb-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight dark:text-foreground">{property.name}</h1>
          <p className="text-muted-foreground dark:text-muted-foreground/90">Property ID: {property.id}</p>
        </div>
        <Badge variant={property.status === "active" ? "default" : "secondary"} className="dark:border-border/40">
          {property.status === "active" ? "Active" : "Inactive"}
        </Badge>
      </div>



      {/* Property Statistics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="dark:border-border/40">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium dark:text-foreground">Total Units</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold dark:text-foreground">{units.length}</div>
            <p className="text-xs text-muted-foreground dark:text-muted-foreground/90">
              {units.length > 0 ? `${units.filter(u => u.status === "Occupied").length} occupied` : "No units"}
            </p>
          </CardContent>
        </Card>

        <Card className="dark:border-border/40">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium dark:text-foreground">Total Blocks</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold dark:text-foreground">{blocks.length}</div>
            <p className="text-xs text-muted-foreground dark:text-muted-foreground/90">
              {blocks.length > 0 ? "Active blocks" : "No blocks"}
            </p>
          </CardContent>
        </Card>

        <Card className="dark:border-border/40">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium dark:text-foreground">Total Tenants</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold dark:text-foreground">{tenants.length}</div>
            <p className="text-xs text-muted-foreground dark:text-muted-foreground/90">
              {tenants.length > 0 ? `${tenants.filter(t => t.status === "active").length} active` : "No tenants"}
            </p>
          </CardContent>
        </Card>

        <Card className="dark:border-border/40">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium dark:text-foreground">Parking Spaces</CardTitle>
            <Car className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold dark:text-foreground">{parkingSpaces.length}</div>
            <p className="text-xs text-muted-foreground dark:text-muted-foreground/90">
              {parkingSpaces.length > 0 ? `${parkingSpaces.filter(p => p.status === "Available").length} available` : "No parking"}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Additional Statistics */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="dark:border-border/40">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium dark:text-foreground">Access Points</CardTitle>
            <Key className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold dark:text-foreground">3</div>
            <p className="text-xs text-muted-foreground dark:text-muted-foreground/90">
              2 active, 1 maintenance
            </p>
          </CardContent>
        </Card>

        <Card className="dark:border-border/40">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium dark:text-foreground">Residents</CardTitle>
            <UserCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold dark:text-foreground">24</div>
            <p className="text-xs text-muted-foreground dark:text-muted-foreground/90">
              20 active, 4 pending
            </p>
          </CardContent>
        </Card>

        <Card className="dark:border-border/40">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium dark:text-foreground">Passes</CardTitle>
            <Ticket className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold dark:text-foreground">87</div>
            <p className="text-xs text-muted-foreground dark:text-muted-foreground/90">
              42 visitor, 18 resident, 27 vehicle
            </p>
          </CardContent>
        </Card>
      </div>


    </div>
  );
} 