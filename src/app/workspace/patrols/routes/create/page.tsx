"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Label } from '@/components/ui/unified';
import { Route, MapPin, Users, Calendar, Save, ArrowLeft, Plus, Trash2 } from "lucide-react";
import { PatrolPermissionGate } from "@/components/rbac/PatrolPermissionGate";
import { usePermissions } from "@/hooks/use-rbac/usePermissions";
import { toast } from "sonner";
import Link from "next/link";

interface Checkpoint {
  id: string;
  name: string;
  description: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
}

interface Guard {
  id: string;
  name: string;
  status: 'available' | 'assigned' | 'off-duty';
}

interface RouteFormData {
  name: string;
  description: string;
  selectedCheckpoints: Checkpoint[];
  assignedGuards: Guard[];
  schedule: {
    frequency: 'daily' | 'weekly' | 'custom';
    startTime: string;
    endTime: string;
    daysOfWeek: number[];
  };
}

export default function CreateRoutePage() {
  const { hasPermission: _hasPermission } = usePermissions();
  const [routeData, setRouteData] = useState<RouteFormData>({
    name: '',
    description: '',
    selectedCheckpoints: [],
    assignedGuards: [],
    schedule: {
      frequency: 'daily',
      startTime: '08:00',
      endTime: '18:00',
      daysOfWeek: [1, 2, 3, 4, 5] // Monday to Friday
    }
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Mock data for demonstration
  const mockCheckpoints: Checkpoint[] = [
    {
      id: "cp-1",
      name: "Main Gate",
      description: "Primary entrance checkpoint",
      coordinates: { latitude: -1.2921, longitude: 36.8219 }
    },
    {
      id: "cp-2",
      name: "Reception",
      description: "Reception area checkpoint",
      coordinates: { latitude: -1.2921, longitude: 36.8219 }
    },
    {
      id: "cp-3",
      name: "Parking Area",
      description: "Parking lot checkpoint",
      coordinates: { latitude: -1.2921, longitude: 36.8219 }
    },
    {
      id: "cp-4",
      name: "North Wing",
      description: "North wing entrance",
      coordinates: { latitude: -1.2921, longitude: 36.8219 }
    },
    {
      id: "cp-5",
      name: "South Wing",
      description: "South wing entrance",
      coordinates: { latitude: -1.2921, longitude: 36.8219 }
    }
  ];

  const mockGuards: Guard[] = [
    {
      id: "guard-1",
      name: "John Smith",
      status: 'available'
    },
    {
      id: "guard-2",
      name: "Sarah Johnson",
      status: 'available'
    },
    {
      id: "guard-3",
      name: "Mike Wilson",
      status: 'assigned'
    },
    {
      id: "guard-4",
      name: "Lisa Brown",
      status: 'available'
    }
  ];

  const availableGuards = mockGuards.filter(guard => guard.status === 'available');

  const handleAddCheckpoint = (checkpoint: Checkpoint) => {
    if (!routeData.selectedCheckpoints.find(cp => cp.id === checkpoint.id)) {
      setRouteData(prev => ({
        ...prev,
        selectedCheckpoints: [...prev.selectedCheckpoints, checkpoint]
      }));
    }
  };

  const handleRemoveCheckpoint = (checkpointId: string) => {
    setRouteData(prev => ({
      ...prev,
      selectedCheckpoints: prev.selectedCheckpoints.filter(cp => cp.id !== checkpointId)
    }));
  };

  const handleAddGuard = (guard: Guard) => {
    if (!routeData.assignedGuards.find(g => g.id === guard.id)) {
      setRouteData(prev => ({
        ...prev,
        assignedGuards: [...prev.assignedGuards, guard]
      }));
    }
  };

  const handleRemoveGuard = (guardId: string) => {
    setRouteData(prev => ({
      ...prev,
      assignedGuards: prev.assignedGuards.filter(g => g.id !== guardId)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // TODO: Implement actual API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success("Route created successfully");
      // TODO: Navigate to routes list
    } catch {
      toast.error("Failed to create route");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PatrolPermissionGate permission="create:routes">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/workspace/patrols/routes">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Routes
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold">Create Patrol Route</h1>
              <p className="text-muted-foreground">Define a new patrol route with checkpoints and guards</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Route className="h-5 w-5" />
                Route Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Route Name</Label>
                  <Input
                    id="name"
                    value={routeData.name}
                    onChange={(e) => setRouteData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Enter route name"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={routeData.description}
                    onChange={(e) => setRouteData(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Describe the route"
                    rows={3}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Checkpoint Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Checkpoints ({routeData.selectedCheckpoints.length} selected)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Selected Checkpoints */}
                {routeData.selectedCheckpoints.length > 0 && (
                  <div className="space-y-2">
                    <Label>Selected Checkpoints</Label>
                    <div className="flex flex-wrap gap-2">
                      {routeData.selectedCheckpoints.map((checkpoint, index) => (
                        <Badge key={checkpoint.id} variant="secondary" className="flex items-center gap-1">
                          {index + 1}. {checkpoint.name}
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRemoveCheckpoint(checkpoint.id)}
                            className="h-4 w-4 p-0"
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {/* Available Checkpoints */}
                <div>
                  <Label>Available Checkpoints</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
                    {mockCheckpoints
                      .filter(cp => !routeData.selectedCheckpoints.find(selected => selected.id === cp.id))
                      .map(checkpoint => (
                        <div
                          key={checkpoint.id}
                          className="flex items-center justify-between p-2 border rounded-lg hover:bg-gray-50 cursor-pointer"
                          onClick={() => handleAddCheckpoint(checkpoint)}
                        >
                          <div>
                            <div className="font-medium">{checkpoint.name}</div>
                            <div className="text-sm text-muted-foreground">{checkpoint.description}</div>
                          </div>
                          <Button type="button" variant="ghost" size="sm">
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Guard Assignment */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Guard Assignment ({routeData.assignedGuards.length} assigned)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Assigned Guards */}
                {routeData.assignedGuards.length > 0 && (
                  <div className="space-y-2">
                    <Label>Assigned Guards</Label>
                    <div className="flex flex-wrap gap-2">
                      {routeData.assignedGuards.map(guard => (
                        <Badge key={guard.id} variant="secondary" className="flex items-center gap-1">
                          {guard.name}
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRemoveGuard(guard.id)}
                            className="h-4 w-4 p-0"
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {/* Available Guards */}
                <div>
                  <Label>Available Guards</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
                    {availableGuards
                      .filter(guard => !routeData.assignedGuards.find(assigned => assigned.id === guard.id))
                      .map(guard => (
                        <div
                          key={guard.id}
                          className="flex items-center justify-between p-2 border rounded-lg hover:bg-gray-50 cursor-pointer"
                          onClick={() => handleAddGuard(guard)}
                        >
                          <div>
                            <div className="font-medium">{guard.name}</div>
                            <div className="text-sm text-muted-foreground">Available</div>
                          </div>
                          <Button type="button" variant="ghost" size="sm">
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Schedule */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Schedule
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="frequency">Frequency</Label>
                  <select
                    id="frequency"
                    value={routeData.schedule.frequency}
                    onChange={(e) => setRouteData(prev => ({
                      ...prev,
                      schedule: { ...prev.schedule, frequency: e.target.value as 'daily' | 'weekly' | 'custom' }
                    }))}
                    className="w-full px-3 py-2 border rounded-md"
                  >
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                    <option value="custom">Custom</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="startTime">Start Time</Label>
                  <Input
                    id="startTime"
                    type="time"
                    value={routeData.schedule.startTime}
                    onChange={(e) => setRouteData(prev => ({
                      ...prev,
                      schedule: { ...prev.schedule, startTime: e.target.value }
                    }))}
                  />
                </div>
                <div>
                  <Label htmlFor="endTime">End Time</Label>
                  <Input
                    id="endTime"
                    type="time"
                    value={routeData.schedule.endTime}
                    onChange={(e) => setRouteData(prev => ({
                      ...prev,
                      schedule: { ...prev.schedule, endTime: e.target.value }
                    }))}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Submit */}
          <div className="flex items-center justify-end gap-4">
            <Link href="/workspace/patrols/routes">
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </Link>
            <Button type="submit" disabled={isSubmitting}>
              <Save className="h-4 w-4 mr-2" />
              {isSubmitting ? "Creating..." : "Create Route"}
            </Button>
          </div>
        </form>
      </div>
    </PatrolPermissionGate>
  );
} 