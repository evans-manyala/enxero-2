"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Badge } from "@/components/ui/badge";
import { QrCode, X, CheckCircle, AlertTriangle } from 'lucide-react';
import { toast } from "sonner";

interface QRScannerProps {
  onScan: (data: string) => void;
  onClose: () => void;
  isOpen: boolean;
  title?: string;
}

export function QRScanner({ onScan, onClose, isOpen, title = "Scan QR Code" }: QRScannerProps) {
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const handleQRDetected = useCallback((data: string) => {
    setScanResult(data);
    setIsScanning(false);
    stopScanning();
    
    // Parse QR data
    try {
      const [type, _id, name, _timestamp] = data.split(':');
      if (type === 'checkpoint') {
        toast.success(`Checkpoint scanned: ${name}`);
        onScan(data);
      } else {
        toast.error("Invalid QR code format");
      }
    } catch {
      toast.error("Invalid QR code");
    }
  }, [onScan]);

  const detectQRCode = useCallback(() => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    if (!ctx) return;

    const scanFrame = () => {
      if (video.readyState === video.HAVE_ENOUGH_DATA) {
        canvas.height = video.videoHeight;
        canvas.width = video.videoWidth;
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

        const _imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        
        // Simple QR code detection (in production, use a proper QR library)
        // For now, we'll simulate QR detection
        setTimeout(() => {
          // Simulate QR code detection
          const mockQRData = "checkpoint:cp-1:Main Gate:2024-01-15T10:30:00Z";
          handleQRDetected(mockQRData);
        }, 2000);
      }

      if (isScanning && !scanResult) {
        requestAnimationFrame(scanFrame);
      }
    };

    scanFrame();
  }, [isScanning, scanResult, handleQRDetected]);

  const startScanning = useCallback(async () => {
    try {
      setIsScanning(true);
      setError(null);
      setScanResult(null);

      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" }
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
      }

      // Start QR code detection
      detectQRCode();
    } catch {
      setError("Failed to access camera. Please check permissions.");
      setIsScanning(false);
    }
  }, [detectQRCode]);

  useEffect(() => {
    if (isOpen && !isScanning) {
      startScanning();
    }
    return () => {
      stopScanning();
    };
  }, [isOpen, isScanning, startScanning]);

  const stopScanning = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsScanning(false);
  };





  const handleRetry = () => {
    setScanResult(null);
    setError(null);
    startScanning();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <Card className="w-full max-w-md mx-4">
        <CardHeader className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <QrCode className="h-5 w-5" />
            {title}
          </CardTitle>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {error ? (
            <div className="text-center space-y-4">
              <AlertTriangle className="h-12 w-12 text-red-500 mx-auto" />
              <p className="text-red-600">{error}</p>
              <Button onClick={handleRetry}>Retry</Button>
            </div>
          ) : scanResult ? (
            <div className="text-center space-y-4">
              <CheckCircle className="h-12 w-12 text-green-500 mx-auto" />
              <p className="text-green-600">QR Code Scanned Successfully!</p>
              <Badge variant="outline" className="break-all">
                {scanResult}
              </Badge>
              <Button onClick={onClose}>Close</Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="relative aspect-square bg-black rounded-lg overflow-hidden">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  className="w-full h-full object-cover"
                />
                <canvas
                  ref={canvasRef}
                  className="hidden"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="border-2 border-white/50 w-48 h-48 rounded-lg">
                    <div className="absolute top-0 left-0 w-4 h-4 border-l-2 border-t-2 border-white"></div>
                    <div className="absolute top-0 right-0 w-4 h-4 border-r-2 border-t-2 border-white"></div>
                    <div className="absolute bottom-0 left-0 w-4 h-4 border-l-2 border-b-2 border-white"></div>
                    <div className="absolute bottom-0 right-0 w-4 h-4 border-r-2 border-b-2 border-white"></div>
                  </div>
                </div>
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground">
                  Position the QR code within the frame
                </p>
                {isScanning && (
                  <div className="flex items-center justify-center gap-2 mt-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                    <span className="text-sm text-blue-600">Scanning...</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
} 