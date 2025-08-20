"use client";

import { useState, useEffect, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { QrCode, AlertTriangle, CheckCircle, Clock, Navigation, Play, Pause, Square } from 'lucide-react';
import { PatrolPermissionGate } from "@/components/rbac/PatrolPermissionGate";
import { usePatrolExecution } from "@/hooks/patrol/usePatrolExecution";
import { usePermissions } from "@/hooks/use-rbac/usePermissions";
import { QRScanner } from "@/components/patrol/QRScanner";
import { GPSTracker } from "@/components/patrol/GPSTracker";
import { MediaCapture } from "@/components/patrol/MediaCapture";
import { toast } from "sonner";

interface Checkpoint {
  id: string;
  name: string;
  description: string;
  status: 'pending' | 'completed' | 'skipped';
  completedAt?: Date;
  location: {
    latitude: number;
    longitude: number;
  };
}

interface ActivePatrol {
  id: string;
  routeName: string;
  startTime: Date;
  status: 'in-progress' | 'completed' | 'paused';
  currentCheckpoint: Checkpoint | null;
  completedCheckpoints: Checkpoint[];
  totalCheckpoints: number;
  estimatedTime: number; // minutes
  location: {
    latitude: number;
    longitude: number;
  };
}

interface IncidentReport {
  id: string;
  title: string;
  description: string;
  category: 'security' | 'maintenance' | 'safety';
  severity: 'low' | 'medium' | 'high' | 'critical';
  location: {
    latitude: number;
    longitude: number;
  };
  mediaFiles: unknown[];
  timestamp: Date;
}

export default function ActivePatrolPage() {
  const { hasPermission: _hasPermission } = usePermissions();
  const { startPatrol, pausePatrol, completePatrol, scanCheckpoint } = usePatrolExecution();
  const [showQRScanner, setShowQRScanner] = useState(false);
  const [showMediaCapture, setShowMediaCapture] = useState(false);
  const [isTrackingGPS, setIsTrackingGPS] = useState(false);
  const [_currentLocation, setCurrentLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [currentPatrol, setCurrentPatrol] = useState<ActivePatrol | null>(null);
  const [incidentReports, _setIncidentReports] = useState<IncidentReport[]>([]);

  // Mock data for demonstration
  const mockPatrol = useMemo(() => ({
    id: "patrol-1",
    routeName: "North Wing Route",
    startTime: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
    status: 'in-progress' as const,
    currentCheckpoint: {
      id: "cp-3",
      name: "Reception Area",
      description: "Main reception checkpoint",
      status: 'pending' as const,
      location: { latitude: -1.2921, longitude: 36.8219 }
    },
    completedCheckpoints: [
      {
        id: "cp-1",
        name: "Main Gate",
        description: "Primary entrance",
        status: 'completed' as const,
        completedAt: new Date(Date.now() - 25 * 60 * 1000),
        location: { latitude: -1.2921, longitude: 36.8219 }
      },
      {
        id: "cp-2",
        name: "Parking Area",
        description: "Parking lot checkpoint",
        status: 'completed' as const,
        completedAt: new Date(Date.now() - 20 * 60 * 1000),
        location: { latitude: -1.2921, longitude: 36.8219 }
      }
    ],
    totalCheckpoints: 6,
    estimatedTime: 45,
    location: { latitude: -1.2921, longitude: 36.8219 }
  }), []);

  useEffect(() => {
    setCurrentPatrol(mockPatrol);
    setIsTrackingGPS(true);
  }, [mockPatrol]);

  const handleStartPatrol = async () => {
    try {
      await startPatrol();
      setIsTrackingGPS(true);
      toast.success("Patrol started successfully");
    } catch {
      toast.error("Failed to start patrol");
    }
  };

  const handlePausePatrol = async () => {
    try {
      await pausePatrol();
      setIsTrackingGPS(false);
      toast.success("Patrol paused");
    } catch {
      toast.error("Failed to pause patrol");
    }
  };

  const handleCompletePatrol = async () => {
    try {
      await completePatrol();
      setIsTrackingGPS(false);
      toast.success("Patrol completed successfully");
    } catch {
      toast.error("Failed to complete patrol");
    }
  };

  const handleScanCheckpoint = async (qrData: string) => {
    try {
      await scanCheckpoint(qrData);
      setShowQRScanner(false);
      
      // Update patrol state
      if (currentPatrol && currentPatrol.currentCheckpoint) {
        const updatedPatrol = {
          ...currentPatrol,
          currentCheckpoint: {
            ...currentPatrol.currentCheckpoint,
            status: 'completed' as const,
            completedAt: new Date()
          },
          completedCheckpoints: [
            ...currentPatrol.completedCheckpoints,
            {
              ...currentPatrol.currentCheckpoint,
              status: 'completed' as const,
              completedAt: new Date()
            }
          ]
        };
        setCurrentPatrol(updatedPatrol);
      }
      
      toast.success("Checkpoint scanned successfully");
    } catch {
      toast.error("Failed to scan checkpoint");
    }
  };

  const handleLocationUpdate = (location: { latitude: number; longitude: number; accuracy: number; timestamp: Date; speed?: number; heading?: number }) => {
    setCurrentLocation({ latitude: location.latitude, longitude: location.longitude });
    // Update patrol location
    if (currentPatrol) {
      setCurrentPatrol({
        ...currentPatrol,
        location: {
          latitude: location.latitude,
          longitude: location.longitude
        }
      });
    }
  };

  const handleMediaCapture = (files: unknown[]) => {
    // Handle captured media files
    console.log("Captured media files:", files);
    setShowMediaCapture(false);
    toast.success(`${files.length} media files captured`);
  };

  const handleReportIncident = () => {
    setShowMediaCapture(true);
  };

  const getProgressPercentage = () => {
    if (!currentPatrol) return 0;
    return (currentPatrol.completedCheckpoints.length / currentPatrol.totalCheckpoints) * 100;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'in-progress':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'paused':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (!currentPatrol) {
    return (
      <PatrolPermissionGate permission="read:own-patrols">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 py-6">
          <div className="space-y-6">
            <div className="text-center space-y-4">
              <Navigation className="h-12 w-12 text-muted-foreground mx-auto" />
              <h2 className="text-xl font-semibold">No Active Patrol</h2>
              <p className="text-muted-foreground">
                You don't have any active patrols assigned at the moment.
              </p>
              <Button onClick={handleStartPatrol}>
                <Play className="h-4 w-4 mr-2" />
                Start Patrol
              </Button>
            </div>
          </div>
        </div>
      </PatrolPermissionGate>
    );
  }

  return (
    <PatrolPermissionGate permission="read:own-patrols">
      <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 py-6">
        <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Active Patrol</h1>
            <p className="text-muted-foreground">{currentPatrol.routeName}</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge className={getStatusColor(currentPatrol.status)}>
              {currentPatrol.status}
            </Badge>
            <Button variant="outline" size="sm">
              <Clock className="h-4 w-4 mr-2" />
              {Math.floor((Date.now() - currentPatrol.startTime.getTime()) / 60000)} min
            </Button>
          </div>
        </div>

        {/* GPS Tracking */}
        <GPSTracker
          onLocationUpdate={handleLocationUpdate}
          isTracking={isTrackingGPS}
          onStartTracking={() => setIsTrackingGPS(true)}
          onStopTracking={() => setIsTrackingGPS(false)}
          showControls={false}
        />

        {/* Patrol Progress */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Patrol Progress</span>
              <span className="text-sm font-normal">
                {currentPatrol.completedCheckpoints.length}/{currentPatrol.totalCheckpoints} checkpoints
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Progress value={getProgressPercentage()} className="w-full" />
            
            {/* Current Checkpoint */}
            {currentPatrol.currentCheckpoint && (
              <div className="p-4 border rounded-lg bg-blue-50">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Current Checkpoint</h3>
                    <p className="text-sm text-muted-foreground">
                      {currentPatrol.currentCheckpoint.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {currentPatrol.currentCheckpoint.description}
                    </p>
                  </div>
                  <Button onClick={() => setShowQRScanner(true)}>
                    <QrCode className="h-4 w-4 mr-2" />
                    Scan QR
                  </Button>
                </div>
              </div>
            )}

            {/* Completed Checkpoints */}
            {currentPatrol.completedCheckpoints.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-sm font-medium">Completed Checkpoints</h4>
                <div className="space-y-2">
                  {currentPatrol.completedCheckpoints.map((checkpoint) => (
                    <div key={checkpoint.id} className="flex items-center justify-between p-2 border rounded">
                      <div>
                        <div className="font-medium text-sm">{checkpoint.name}</div>
                        <div className="text-xs text-muted-foreground">
                          Completed at {checkpoint.completedAt?.toLocaleTimeString()}
                        </div>
                      </div>
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Patrol Controls */}
        <Card>
          <CardHeader>
            <CardTitle>Patrol Controls</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              {currentPatrol.status === 'in-progress' ? (
                <>
                  <Button variant="outline" onClick={handlePausePatrol}>
                    <Pause className="h-4 w-4 mr-2" />
                    Pause Patrol
                  </Button>
                  <Button variant="destructive" onClick={handleCompletePatrol}>
                    <Square className="h-4 w-4 mr-2" />
                    Complete Patrol
                  </Button>
                </>
              ) : (
                <Button onClick={handleStartPatrol}>
                  <Play className="h-4 w-4 mr-2" />
                  Resume Patrol
                </Button>
              )}
              
              <Button variant="outline" onClick={handleReportIncident}>
                <AlertTriangle className="h-4 w-4 mr-2" />
                Report Incident
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Incident Reports */}
        {incidentReports.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Recent Incidents</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {incidentReports.map((incident) => (
                  <div key={incident.id} className="flex items-center justify-between p-2 border rounded">
                    <div>
                      <div className="font-medium text-sm">{incident.title}</div>
                      <div className="text-xs text-muted-foreground">
                        {incident.category} - {incident.severity}
                      </div>
                    </div>
                    <Badge variant="outline">
                      {incident.timestamp.toLocaleTimeString()}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* QR Scanner Modal */}
        <QRScanner
          isOpen={showQRScanner}
          onClose={() => setShowQRScanner(false)}
          onScan={handleScanCheckpoint}
          title="Scan Checkpoint QR Code"
        />

        {/* Media Capture Modal */}
        {showMediaCapture && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="w-full max-w-2xl mx-4">
              <MediaCapture
                onMediaCapture={handleMediaCapture}
                maxFiles={10}
                allowPhotos={true}
                allowVideos={true}
                showLocation={true}
                title="Capture Incident Evidence"
              />
              <div className="mt-4 flex justify-end">
                <Button variant="outline" onClick={() => setShowMediaCapture(false)}>
                  Close
                </Button>
              </div>
            </div>
          </div>
        )}
        </div>
      </div>
    </PatrolPermissionGate>
  );
} 