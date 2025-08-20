"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Label } from '@/components/ui/unified';
import { AlertTriangle, MapPin, Camera, ArrowLeft, Save } from "lucide-react";
import { PatrolPermissionGate } from "@/components/rbac/PatrolPermissionGate";
import { usePermissions } from "@/hooks/use-rbac/usePermissions";
import { MediaCapture } from "@/components/patrol/MediaCapture";
import { GPSTracker } from "@/components/patrol/GPSTracker";
import { toast } from "sonner";
import Link from "next/link";

interface IncidentFormData {
  title: string;
  description: string;
  category: 'security' | 'maintenance' | 'safety';
  severity: 'low' | 'medium' | 'high' | 'critical';
  location: {
    latitude: number;
    longitude: number;
    accuracy: number;
  } | null;
  mediaFiles: unknown[];
  assignedTo?: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
}

export default function CreateIncidentPage() {
  const { hasPermission: _hasPermission } = usePermissions();
  const [incidentData, setIncidentData] = useState<IncidentFormData>({
    title: '',
    description: '',
    category: 'security',
    severity: 'medium',
    location: null,
    mediaFiles: [],
    priority: 'medium'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isTrackingGPS, setIsTrackingGPS] = useState(false);

  const handleLocationUpdate = (location: { latitude: number; longitude: number; accuracy: number; timestamp: Date; speed?: number; heading?: number }) => {
    setIncidentData(prev => ({
      ...prev,
      location: {
        latitude: location.latitude,
        longitude: location.longitude,
        accuracy: location.accuracy
      }
    }));
  };

  const handleMediaCapture = (files: unknown[]) => {
    setIncidentData(prev => ({
      ...prev,
      mediaFiles: files
    }));
    toast.success(`${files.length} media files captured`);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // TODO: Implement actual API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success("Incident reported successfully");
      // TODO: Navigate to incidents list
    } catch {
      toast.error("Failed to report incident");
    } finally {
      setIsSubmitting(false);
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-100 text-red-800';
      case 'high':
        return 'bg-orange-100 text-orange-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'security':
        return 'bg-red-100 text-red-800';
      case 'maintenance':
        return 'bg-yellow-100 text-yellow-800';
      case 'safety':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <PatrolPermissionGate permission="create:incidents">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/workspace/patrols/incidents">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Incidents
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold">Report Incident</h1>
              <p className="text-muted-foreground">Report a new security incident with evidence</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                Incident Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="title">Incident Title</Label>
                  <Input
                    id="title"
                    value={incidentData.title}
                    onChange={(e) => setIncidentData(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Brief description of the incident"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="category">Category</Label>
                  <select
                    id="category"
                    value={incidentData.category}
                    onChange={(e) => setIncidentData(prev => ({ ...prev, category: e.target.value as 'security' | 'maintenance' | 'safety' }))}
                    className="w-full px-3 py-2 border rounded-md"
                  >
                    <option value="security">Security</option>
                    <option value="maintenance">Maintenance</option>
                    <option value="safety">Safety</option>
                  </select>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="severity">Severity</Label>
                  <select
                    id="severity"
                    value={incidentData.severity}
                    onChange={(e) => setIncidentData(prev => ({ ...prev, severity: e.target.value as 'low' | 'medium' | 'high' | 'critical' }))}
                    className="w-full px-3 py-2 border rounded-md"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="priority">Priority</Label>
                  <select
                    id="priority"
                    value={incidentData.priority}
                    onChange={(e) => setIncidentData(prev => ({ ...prev, priority: e.target.value as 'low' | 'medium' | 'high' | 'urgent' }))}
                    className="w-full px-3 py-2 border rounded-md"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>
              </div>

              <div>
                <Label htmlFor="description">Detailed Description</Label>
                <Textarea
                  id="description"
                  value={incidentData.description}
                  onChange={(e) => setIncidentData(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Provide detailed information about the incident..."
                  rows={4}
                  required
                />
              </div>

              <div>
                <Label htmlFor="assignedTo">Assign To (Optional)</Label>
                <Input
                  id="assignedTo"
                  value={incidentData.assignedTo || ''}
                  onChange={(e) => setIncidentData(prev => ({ ...prev, assignedTo: e.target.value }))}
                  placeholder="Enter assignee name or team"
                />
              </div>
            </CardContent>
          </Card>

          {/* Location */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Incident Location
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {incidentData.location ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Badge className="bg-green-100 text-green-800">
                      Location Captured
                    </Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-3 p-3 bg-green-50 rounded-lg">
                    <div>
                      <div className="text-xs text-muted-foreground">Latitude</div>
                      <div className="font-mono text-sm">{incidentData.location.latitude.toFixed(6)}</div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">Longitude</div>
                      <div className="font-mono text-sm">{incidentData.location.longitude.toFixed(6)}</div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">Accuracy</div>
                      <div className="text-sm">{incidentData.location.accuracy.toFixed(1)}m</div>
                    </div>
                  </div>
                  <Button 
                    variant="outline" 
                    onClick={() => setIncidentData(prev => ({ ...prev, location: null }))}
                  >
                    Recapture Location
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="text-center space-y-2">
                    <MapPin className="h-8 w-8 text-muted-foreground mx-auto" />
                    <p className="text-sm text-muted-foreground">
                      Capture the exact location of the incident
                    </p>
                  </div>
                  <Button 
                    variant="outline" 
                    onClick={() => setIsTrackingGPS(!isTrackingGPS)}
                  >
                    {isTrackingGPS ? "Stop GPS Tracking" : "Start GPS Tracking"}
                  </Button>
                </div>
              )}

              {/* GPS Tracker */}
              {isTrackingGPS && (
                <GPSTracker
                  onLocationUpdate={handleLocationUpdate}
                  isTracking={isTrackingGPS}
                  onStartTracking={() => setIsTrackingGPS(true)}
                  onStopTracking={() => setIsTrackingGPS(false)}
                  showControls={false}
                />
              )}
            </CardContent>
          </Card>

          {/* Media Evidence */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Camera className="h-5 w-5" />
                Evidence Capture
              </CardTitle>
            </CardHeader>
            <CardContent>
              <MediaCapture
                onMediaCapture={handleMediaCapture}
                maxFiles={10}
                allowPhotos={true}
                allowVideos={true}
                showLocation={true}
                title="Capture Incident Evidence"
              />
            </CardContent>
          </Card>

          {/* Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Incident Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-3 border rounded-lg">
                  <div className="text-sm text-muted-foreground">Category</div>
                  <Badge className={getCategoryColor(incidentData.category)}>
                    {incidentData.category}
                  </Badge>
                </div>
                <div className="text-center p-3 border rounded-lg">
                  <div className="text-sm text-muted-foreground">Severity</div>
                  <Badge className={getSeverityColor(incidentData.severity)}>
                    {incidentData.severity}
                  </Badge>
                </div>
                <div className="text-center p-3 border rounded-lg">
                  <div className="text-sm text-muted-foreground">Priority</div>
                  <Badge variant="outline">
                    {incidentData.priority}
                  </Badge>
                </div>
                <div className="text-center p-3 border rounded-lg">
                  <div className="text-sm text-muted-foreground">Evidence</div>
                  <div className="font-medium">{incidentData.mediaFiles.length} files</div>
                </div>
              </div>

              {incidentData.location && (
                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="text-sm font-medium mb-2">Location</div>
                  <div className="text-sm text-muted-foreground">
                    {incidentData.location.latitude.toFixed(6)}, {incidentData.location.longitude.toFixed(6)}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Submit */}
          <div className="flex items-center justify-end gap-4">
            <Link href="/workspace/patrols/incidents">
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </Link>
            <Button 
              type="submit" 
              disabled={isSubmitting || !incidentData.title || !incidentData.description}
            >
              <Save className="h-4 w-4 mr-2" />
              {isSubmitting ? "Reporting..." : "Report Incident"}
            </Button>
          </div>
        </form>
      </div>
    </PatrolPermissionGate>
  );
} 