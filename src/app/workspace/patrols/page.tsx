"use client";

import { useState, useEffect, useRef } from "react";
import { Html5Qrcode } from "html5-qrcode";
import { Button } from '@/components/ui/unified';
import { Textarea } from "@/components/ui/textarea";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/unified';
import { Camera } from "lucide-react";
import { toast } from "sonner";
import Image from "next/image";

interface PatrolData {
  qrCode: string;
  image: string | null;
  details: string;
}

export default function PatrolPage() {
  const [patrolData, setPatrolData] = useState<PatrolData>({
    qrCode: "",
    image: null,
    details: "",
  });
  const [showScanner, setShowScanner] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const qrScanner = useRef<Html5Qrcode | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    // Initialize QR scanner
    if (showScanner && !qrScanner.current) {
      qrScanner.current = new Html5Qrcode("qr-reader");
      startQRScanner();
    }

    // Cleanup function
    return () => {
      if (qrScanner.current && qrScanner.current.isScanning) {
        qrScanner.current.stop().catch(console.error);
      }
      stopCamera();
    };
  }, [showScanner]);

  // Add new effect for handling video stream
  useEffect(() => {
    if (videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.play().catch((error) => {
        console.error("Error playing video:", error);
        toast.error("Error starting camera preview");
      });
    }
  }, [showCamera]);

  const startQRScanner = async () => {
    if (!qrScanner.current) return;

    try {
      await qrScanner.current.start(
        { facingMode: "environment" },
        { fps: 10, qrbox: { width: 250, height: 250 } },
        (decodedText: string) => {
          setPatrolData((prev) => ({ ...prev, qrCode: decodedText }));
          setShowScanner(false);
          toast.success("QR Code scanned successfully!");
        },
        (error) => {
          console.error("QR Code scanning error:", error);
        }
      );
    } catch (err) {
      console.error("Error starting QR scanner:", err);
      toast.error("Error starting QR scanner");
    }
  };

  // Handle image capture
  const startCamera = async () => {
    try {
      if (streamRef.current) {
        stopCamera();
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "environment",
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
      });

      streamRef.current = stream;
      setShowCamera(true);
    } catch (error) {
      console.error("Error accessing camera:", error);
      toast.error(
        "Error accessing camera. Please make sure camera permissions are granted."
      );
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setShowCamera(false);
  };

  const handleImageCapture = () => {
    try {
      const video = videoRef.current;
      if (!video || !video.videoWidth) {
        toast.error("Camera preview not ready yet");
        return;
      }

      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        toast.error("Could not initialize image capture");
        return;
      }

      ctx.drawImage(video, 0, 0);
      const imageData = canvas.toDataURL("image/jpeg", 0.8);

      setPatrolData((prev) => ({ ...prev, image: imageData }));
      stopCamera();
      toast.success("Image captured successfully!");
    } catch (error) {
      console.error("Error capturing image:", error);
      toast.error("Error capturing image");
    }
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // TODO: Implement API call to save patrol data
      console.log("Submitting patrol data:", patrolData);
      toast.success("Patrol recorded successfully!");

      // Reset form
      setPatrolData({
        qrCode: "",
        image: null,
        details: "",
      });
    } catch (error) {
      console.error("Error submitting patrol:", error);
      toast.error("Error recording patrol");
    }
  };

  return (
    <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 py-6">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Record Patrol</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Record your patrol by scanning QR codes and capturing images
            </p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Patrol Details</CardTitle>
            <CardDescription>
              Scan QR codes, capture images, and add any additional details about your patrol
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                {/* QR Code Scanner */}
                <div className="space-y-4">
                  <h2 className="text-lg font-semibold">QR Code Scan</h2>
                  {showScanner ? (
                    <div>
                      <div
                        id="qr-reader"
                        className="w-full max-w-[280px] sm:max-w-sm mx-auto"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                          if (qrScanner.current && qrScanner.current.isScanning) {
                            qrScanner.current.stop().catch(console.error);
                          }
                          setShowScanner(false);
                        }}
                        className="mt-4"
                      >
                        Cancel Scan
                      </Button>
                    </div>
                  ) : (
                    <div>
                      <Button
                        type="button"
                        onClick={() => setShowScanner(true)}
                      >
                        Start QR Code Scan
                      </Button>
                      {patrolData.qrCode && (
                        <p className="mt-2 text-sm text-muted-foreground break-all">
                          Scanned Code: {patrolData.qrCode}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Image Capture */}
                <div className="space-y-4">
                  <h2 className="text-lg font-semibold">Image Capture</h2>
                  {showCamera ? (
                    <div>
                      <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        className="w-full max-w-[280px] sm:max-w-sm mx-auto rounded-lg"
                      />
                      <div className="flex gap-2 mt-4">
                        <Button
                          type="button"
                          onClick={handleImageCapture}
                          className="flex-1"
                        >
                          Capture
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={stopCamera}
                          className="flex-1"
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <Button
                        type="button"
                        onClick={startCamera}
                        variant="outline"
                      >
                        <Camera className="mr-2 h-4 w-4" />
                        Take Picture
                      </Button>
                      {patrolData.image && (
                        <div className="mt-4">
                          <Image
                            src={patrolData.image}
                            alt="Patrol Report Image"
                            width={100}
                            height={100}
                            className="rounded-lg object-cover"
                          />
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() =>
                              setPatrolData((prev) => ({ ...prev, image: null }))
                            }
                            className="mt-2"
                          >
                            Remove Image
                          </Button>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Patrol Details */}
                <div className="space-y-4">
                  <h2 className="text-lg font-semibold">Additional Details</h2>
                  <Textarea
                    placeholder="Enter any additional details about the patrol..."
                    value={patrolData.details}
                    onChange={(e) =>
                      setPatrolData((prev) => ({
                        ...prev,
                        details: e.target.value,
                      }))
                    }
                    className="min-h-[100px]"
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <Button
                  type="submit"
                  disabled={!patrolData.qrCode}
                >
                  Submit Patrol Record
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
