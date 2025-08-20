"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Badge } from "@/components/ui/badge";
import { MapPin, Navigation, Clock, Signal, AlertTriangle } from 'lucide-react';
import { toast } from "sonner";

interface GPSLocation {
  latitude: number;
  longitude: number;
  accuracy: number;
  timestamp: Date;
  speed?: number;
  heading?: number;
}

interface GPSTrackerProps {
  onLocationUpdate: (location: GPSLocation) => void;
  isTracking: boolean;
  onStartTracking?: () => void;
  onStopTracking?: () => void;
  showControls?: boolean;
}

export function GPSTracker({ 
  onLocationUpdate, isTracking, onStartTracking, onStopTracking, showControls = true 
}: GPSTrackerProps) {
  const [currentLocation, setCurrentLocation] = useState<GPSLocation | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [trackingHistory, setTrackingHistory] = useState<GPSLocation[]>([]);
  const watchIdRef = useRef<number | null>(null);

  const handleLocationError = useCallback((error: GeolocationPositionError) => {
    setIsLoading(false);
    let errorMessage = "Failed to get location.";

    switch (error.code) {
      case error.PERMISSION_DENIED:
        errorMessage = "Location permission denied. Please enable location access.";
        break;
      case error.POSITION_UNAVAILABLE:
        errorMessage = "Location information unavailable.";
        break;
      case error.TIMEOUT:
        errorMessage = "Location request timed out.";
        break;
    }

    setError(errorMessage);
    toast.error(errorMessage);
  }, []);

  const startTracking = useCallback(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by this browser.");
      return;
    }

    setIsLoading(true);
    setError(null);

    const options = {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 60000
    };

    // Get initial position
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const location: GPSLocation = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          timestamp: new Date(),
          speed: position.coords.speed || undefined,
          heading: position.coords.heading || undefined
        };

        setCurrentLocation(location);
        onLocationUpdate(location);
        setIsLoading(false);

        // Start watching for position updates
        watchIdRef.current = navigator.geolocation.watchPosition(
          (position) => {
            const newLocation: GPSLocation = {
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
              accuracy: position.coords.accuracy,
              timestamp: new Date(),
              speed: position.coords.speed || undefined,
              heading: position.coords.heading || undefined
            };

            setCurrentLocation(newLocation);
            setTrackingHistory(prev => [...prev.slice(-10), newLocation]); // Keep last 10 locations
            onLocationUpdate(newLocation);
          },
          (error) => {
            handleLocationError(error);
          },
          options
        );
      },
      (error) => {
        handleLocationError(error);
      },
      options
    );
  }, [onLocationUpdate, handleLocationError]);

  const stopTracking = () => {
    if (watchIdRef.current) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
    setIsLoading(false);
  };

  useEffect(() => {
    if (isTracking) {
      startTracking();
    } else {
      stopTracking();
    }

    return () => {
      stopTracking();
    };
  }, [isTracking, startTracking]);

  const getAccuracyColor = (accuracy: number) => {
    if (accuracy <= 5) return 'text-green-600';
    if (accuracy <= 20) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getAccuracyLabel = (accuracy: number) => {
    if (accuracy <= 5) return 'Excellent';
    if (accuracy <= 20) return 'Good';
    if (accuracy <= 50) return 'Fair';
    return 'Poor';
  };

  const formatCoordinates = (lat: number, lng: number) => {
    return `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Navigation className="h-5 w-5" />
          GPS Tracking
          {isTracking && (
            <Badge className="bg-green-100 text-green-800">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-1"></div>
              Active
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {error ? (
          <div className="text-center space-y-2">
            <AlertTriangle className="h-8 w-8 text-red-500 mx-auto" />
            <p className="text-red-600 text-sm">{error}</p>
            <Button size="sm" onClick={startTracking}>Retry</Button>
          </div>
        ) : currentLocation ? (
          <div className="space-y-3">
            {/* Current Location */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <div className="text-xs text-muted-foreground">Latitude</div>
                <div className="font-mono text-sm">{currentLocation.latitude.toFixed(6)}</div>
              </div>
              <div className="space-y-1">
                <div className="text-xs text-muted-foreground">Longitude</div>
                <div className="font-mono text-sm">{currentLocation.longitude.toFixed(6)}</div>
              </div>
            </div>

            {/* Accuracy */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Signal className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">Accuracy</span>
              </div>
              <Badge className={getAccuracyColor(currentLocation.accuracy)}>
                {getAccuracyLabel(currentLocation.accuracy)} ({currentLocation.accuracy.toFixed(1)}m)
              </Badge>
            </div>

            {/* Speed and Heading */}
            {currentLocation.speed !== undefined && (
              <div className="flex items-center justify-between">
                <span className="text-sm">Speed</span>
                <span className="text-sm font-medium">
                  {(currentLocation.speed * 3.6).toFixed(1)} km/h
                </span>
              </div>
            )}

            {currentLocation.heading !== undefined && (
              <div className="flex items-center justify-between">
                <span className="text-sm">Heading</span>
                <span className="text-sm font-medium">
                  {currentLocation.heading.toFixed(0)}°
                </span>
              </div>
            )}

            {/* Last Update */}
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                Last Update
              </div>
              <span>{formatTime(currentLocation.timestamp)}</span>
            </div>

            {/* Tracking History */}
            {trackingHistory.length > 1 && (
              <div className="space-y-2">
                <div className="text-xs text-muted-foreground">Recent Locations</div>
                <div className="space-y-1 max-h-20 overflow-y-auto">
                  {trackingHistory.slice(-3).map((location, index) => (
                    <div key={index} className="text-xs text-muted-foreground">
                      {formatCoordinates(location.latitude, location.longitude)} - {formatTime(location.timestamp)}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center space-y-2">
            <MapPin className="h-8 w-8 text-muted-foreground mx-auto" />
            <p className="text-sm text-muted-foreground">
              {isLoading ? "Getting location..." : "No location data"}
            </p>
          </div>
        )}

        {/* Controls */}
        {showControls && (
          <div className="flex items-center gap-2 pt-2 border-t">
            {isTracking ? (
              <Button 
                size="sm" 
                variant="outline" 
                onClick={onStopTracking}
                className="flex-1"
              >
                Stop Tracking
              </Button>
            ) : (
              <Button 
                size="sm" 
                onClick={onStartTracking}
                className="flex-1"
                disabled={isLoading}
              >
                {isLoading ? "Starting..." : "Start Tracking"}
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
} 