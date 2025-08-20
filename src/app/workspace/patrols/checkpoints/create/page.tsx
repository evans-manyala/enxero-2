"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { Textarea } from "@/components/ui/textarea";

import { Label } from '@/components/ui/unified';
import { MapPin, QrCode, Navigation, Camera, Download, CheckCircle, ArrowLeft } from 'lucide-react';
import { PatrolPermissionGate } from "@/components/rbac/PatrolPermissionGate";
import { useGPSLocation } from "@/hooks/patrol/useGPSLocation";
import { usePermissions } from "@/hooks/use-rbac/usePermissions";
import { GPSTracker } from "@/components/patrol/GPSTracker";
import { toast } from "sonner";
import Link from "next/link";
import Image from "next/image";

interface CheckpointFormData {
  name: string;
  description: string;
  type: 'regular' | 'critical';
  gpsCoordinates: {
    latitude: number;
    longitude: number;
    accuracy: number;
  } | null;
  qrCodeData: string | null;
  photoUrl: string | null;
}

export default function CreateCheckpointPage() {
  const { hasPermission: _hasPermission } = usePermissions();
  const { getCurrentLocation, isCapturingGPS } = useGPSLocation();
  const [checkpointData, setCheckpointData] = useState<CheckpointFormData>({
    name: '',
    description: '',
    type: 'regular',
    gpsCoordinates: null,
    qrCodeData: null,
    photoUrl: null
  });
  const [isGeneratingQR, setIsGeneratingQR] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isTrackingGPS, setIsTrackingGPS] = useState(false);

  const handleGPSCapture = async () => {
    try {
      const location = await getCurrentLocation() as { latitude: number; longitude: number; accuracy: number };
      setCheckpointData(prev => ({
        ...prev,
        gpsCoordinates: {
          latitude: location.latitude,
          longitude: location.longitude,
          accuracy: location.accuracy
        }
      }));
      toast.success("GPS coordinates captured successfully");
    } catch {
      toast.error("Failed to capture GPS coordinates");
    }
  };

  const generateQRCode = async () => {
    if (!checkpointData.gpsCoordinates) {
      toast.error("Please capture GPS coordinates first");
      return;
    }

    setIsGeneratingQR(true);
    try {
      // Generate QR code data with checkpoint information
      const qrData = `checkpoint:${Date.now()}:${checkpointData.name}:${checkpointData.gpsCoordinates.latitude}:${checkpointData.gpsCoordinates.longitude}:${new Date().toISOString()}`;
      
      setCheckpointData(prev => ({
        ...prev,
        qrCodeData: qrData
      }));
      
      toast.success("QR code generated successfully");
    } catch {
      toast.error("Failed to generate QR code");
    } finally {
      setIsGeneratingQR(false);
    }
  };

  const handleLocationUpdate = (location: { latitude: number; longitude: number; accuracy: number; timestamp: Date; speed?: number; heading?: number }) => {
    setCheckpointData(prev => ({
      ...prev,
      gpsCoordinates: {
        latitude: location.latitude,
        longitude: location.longitude,
        accuracy: location.accuracy
      }
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // TODO: Implement actual API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success("Checkpoint created successfully");
      // TODO: Navigate to checkpoints list
    } catch {
      toast.error("Failed to create checkpoint");
    } finally {
      setIsSubmitting(false);
    }
  };

  const downloadQRCode = () => {
    if (!checkpointData.qrCodeData) return;
    
    // Create a canvas with QR code
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 200;
    canvas.height = 200;
    
    // Simple QR code representation (in production, use a proper QR library)
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, 200, 200);
    ctx.fillStyle = 'black';
    ctx.font = '8px monospace';
    ctx.fillText('QR Code', 80, 100);
    ctx.fillText('Generated', 80, 110);

    // Download the canvas as image
    const link = document.createElement('a');
    link.download = `checkpoint-${checkpointData.name}-qr.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  return (
    <PatrolPermissionGate permission="create:checkpoints">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/workspace/patrols/checkpoints">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Checkpoints
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold">Create Checkpoint</h1>
              <p className="text-muted-foreground">Create a new checkpoint with GPS coordinates and QR code</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Checkpoint Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Checkpoint Name</Label>
                  <Input
                    id="name"
                    value={checkpointData.name}
                    onChange={(e) => setCheckpointData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Enter checkpoint name"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="type">Type</Label>
                  <select
                    id="type"
                    value={checkpointData.type}
                    onChange={(e) => setCheckpointData(prev => ({ ...prev, type: e.target.value as 'regular' | 'critical' }))}
                    className="w-full px-3 py-2 border rounded-md"
                  >
                    <option value="regular">Regular</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={checkpointData.description}
                  onChange={(e) => setCheckpointData(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe the checkpoint location and purpose"
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          {/* GPS Capture */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Navigation className="h-5 w-5" />
                GPS Coordinates
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {checkpointData.gpsCoordinates ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="font-medium">GPS Coordinates Captured</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 p-3 bg-green-50 rounded-lg">
                    <div>
                      <div className="text-xs text-muted-foreground">Latitude</div>
                      <div className="font-mono text-sm">{checkpointData.gpsCoordinates.latitude.toFixed(6)}</div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">Longitude</div>
                      <div className="font-mono text-sm">{checkpointData.gpsCoordinates.longitude.toFixed(6)}</div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">Accuracy</div>
                      <div className="text-sm">{checkpointData.gpsCoordinates.accuracy.toFixed(1)}m</div>
                    </div>
                  </div>
                  <Button variant="outline" onClick={() => setCheckpointData(prev => ({ ...prev, gpsCoordinates: null }))}>
                    Recapture GPS
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="text-center space-y-2">
                    <Navigation className="h-8 w-8 text-muted-foreground mx-auto" />
                    <p className="text-sm text-muted-foreground">
                      Capture the exact GPS coordinates of this checkpoint
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button onClick={handleGPSCapture} disabled={isCapturingGPS}>
                      <MapPin className="h-4 w-4 mr-2" />
                      {isCapturingGPS ? "Capturing..." : "Capture GPS"}
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={() => setIsTrackingGPS(!isTrackingGPS)}
                    >
                      {isTrackingGPS ? "Stop Tracking" : "Start GPS Tracking"}
                    </Button>
                  </div>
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

          {/* QR Code Generation */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <QrCode className="h-5 w-5" />
                QR Code Generation
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {checkpointData.qrCodeData ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="font-medium">QR Code Generated</span>
                  </div>
                  <div className="p-4 border rounded-lg bg-gray-50">
                    <div className="text-center space-y-2">
                      <div className="w-32 h-32 bg-white border-2 border-gray-300 rounded mx-auto flex items-center justify-center">
                        <QrCode className="h-16 w-16 text-gray-400" />
                      </div>
                      <p className="text-xs text-muted-foreground">
                        QR Code for: {checkpointData.name}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button onClick={downloadQRCode} variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Download QR Code
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={() => setCheckpointData(prev => ({ ...prev, qrCodeData: null }))}
                    >
                      Regenerate QR
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="text-center space-y-2">
                    <QrCode className="h-8 w-8 text-muted-foreground mx-auto" />
                    <p className="text-sm text-muted-foreground">
                      Generate a QR code for this checkpoint
                    </p>
                  </div>
                  <Button 
                    onClick={generateQRCode} 
                    disabled={!checkpointData.gpsCoordinates || isGeneratingQR}
                  >
                    <QrCode className="h-4 w-4 mr-2" />
                    {isGeneratingQR ? "Generating..." : "Generate QR Code"}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Photo Capture */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Camera className="h-5 w-5" />
                Checkpoint Photo
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {checkpointData.photoUrl ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="font-medium">Photo Captured</span>
                  </div>
                  <Image 
                    src={checkpointData.photoUrl} 
                    alt="Checkpoint" 
                    width={400}
                    height={300}
                    className="w-full max-w-md rounded-lg"
                  />
                  <Button 
                    variant="outline" 
                    onClick={() => setCheckpointData(prev => ({ ...prev, photoUrl: null }))}
                  >
                    Retake Photo
                  </Button>
                </div>
              ) : (
                <div className="text-center space-y-2">
                  <Camera className="h-8 w-8 text-muted-foreground mx-auto" />
                  <p className="text-sm text-muted-foreground">
                    Take a photo of the checkpoint location
                  </p>
                  <Button variant="outline">
                    <Camera className="h-4 w-4 mr-2" />
                    Take Photo
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Submit */}
          <div className="flex items-center justify-end gap-4">
            <Link href="/workspace/patrols/checkpoints">
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </Link>
            <Button 
              type="submit" 
              disabled={isSubmitting || !checkpointData.gpsCoordinates || !checkpointData.qrCodeData}
            >
              <CheckCircle className="h-4 w-4 mr-2" />
              {isSubmitting ? "Creating..." : "Create Checkpoint"}
            </Button>
          </div>
        </form>
      </div>
    </PatrolPermissionGate>
  );
} 