"use client";

import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Badge } from "@/components/ui/badge";
import { Camera, Video, Upload, Trash2, Square } from 'lucide-react';
import { toast } from "sonner";
import Image from 'next/image';

interface MediaFile {
  id: string;
  type: 'photo' | 'video';
  file: File;
  url: string;
  timestamp: Date;
  location?: {
    latitude: number;
    longitude: number;
  };
  description?: string;
}

interface MediaCaptureProps {
  onMediaCapture: (files: MediaFile[]) => void;
  maxFiles?: number;
  allowPhotos?: boolean;
  allowVideos?: boolean;
  showLocation?: boolean;
  title?: string;
}

export function MediaCapture({ 
  onMediaCapture, maxFiles = 5, allowPhotos = true, allowVideos = true, showLocation = true, title = "Media Capture"
}: MediaCaptureProps) {
  const [capturedMedia, setCapturedMedia] = useState<MediaFile[]>([]);
  const [isCapturing, setIsCapturing] = useState(false);
  const [captureMode, setCaptureMode] = useState<'photo' | 'video'>('photo');
  const [isRecording, setIsRecording] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    return () => {
      stopCapture();
    };
  }, []);

  const startCapture = async () => {
    try {
      setIsCapturing(true);
      setError(null);

      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
        audio: captureMode === 'video'
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
      }
    } catch {
      setError("Failed to access camera. Please check permissions.");
      setIsCapturing(false);
    }
  };

  const stopCapture = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsCapturing(false);
    setIsRecording(false);
  };

  const capturePhoto = async () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    if (!ctx) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0);

    canvas.toBlob(async (blob) => {
      if (!blob) return;

      const file = new File([blob], `photo_${Date.now()}.jpg`, { type: 'image/jpeg' });
      const url = URL.createObjectURL(blob);

      const mediaFile: MediaFile = {
        id: `photo_${Date.now()}`,
        type: 'photo',
        file,
        url,
        timestamp: new Date(),
        location: showLocation ? await getCurrentLocation() : undefined
      };

      addMediaFile(mediaFile);
      toast.success("Photo captured successfully");
    }, 'image/jpeg', 0.8);
  };

  const startVideoRecording = () => {
    if (!streamRef.current) return;

    recordedChunksRef.current = [];
    const mediaRecorder = new MediaRecorder(streamRef.current);
    mediaRecorderRef.current = mediaRecorder;

    mediaRecorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        recordedChunksRef.current.push(event.data);
      }
    };

    mediaRecorder.onstop = async () => {
      const blob = new Blob(recordedChunksRef.current, { type: 'video/webm' });
      const file = new File([blob], `video_${Date.now()}.webm`, { type: 'video/webm' });
      const url = URL.createObjectURL(blob);

      const mediaFile: MediaFile = {
        id: `video_${Date.now()}`,
        type: 'video',
        file,
        url,
        timestamp: new Date(),
        location: showLocation ? await getCurrentLocation() : undefined
      };

      addMediaFile(mediaFile);
      toast.success("Video recorded successfully");
    };

    mediaRecorder.start();
    setIsRecording(true);
  };

  const stopVideoRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const getCurrentLocation = async (): Promise<{ latitude: number; longitude: number } | undefined> => {
    try {
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 5000,
          maximumAge: 60000
        });
      });

      return {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude
      };
    } catch {
      console.warn("Failed to get location for media capture");
      return undefined;
    }
  };

  const addMediaFile = (mediaFile: MediaFile) => {
    if (capturedMedia.length >= maxFiles) {
      toast.error(`Maximum ${maxFiles} files allowed`);
      return;
    }

    setCapturedMedia(prev => [...prev, mediaFile]);
    onMediaCapture([...capturedMedia, mediaFile]);
  };

  const removeMediaFile = (id: string) => {
    setCapturedMedia(prev => {
      const filtered = prev.filter(file => file.id !== id);
      onMediaCapture(filtered);
      return filtered;
    });
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const isPhoto = file.type.startsWith('image/');
      const isVideo = file.type.startsWith('video/');

      if ((isPhoto && !allowPhotos) || (isVideo && !allowVideos)) {
        toast.error(`File type not allowed: ${file.type}`);
        continue;
      }

      if (capturedMedia.length >= maxFiles) {
        toast.error(`Maximum ${maxFiles} files allowed`);
        break;
      }

      const url = URL.createObjectURL(file);
      const mediaFile: MediaFile = {
        id: `upload_${Date.now()}_${i}`,
        type: isPhoto ? 'photo' : 'video',
        file,
        url,
        timestamp: new Date(),
        location: showLocation ? await getCurrentLocation() : undefined
      };

      addMediaFile(mediaFile);
    }

    // Reset input
    event.target.value = '';
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Camera className="h-5 w-5" />
          {title}
          <Badge variant="outline">{capturedMedia.length}/{maxFiles}</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {error ? (
          <div className="text-center space-y-2">
            <p className="text-red-600 text-sm">{error}</p>
            <Button size="sm" onClick={startCapture}>Retry</Button>
          </div>
        ) : (
          <>
            {/* Capture Controls */}
            {!isCapturing ? (
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  {allowPhotos && (
                    <Button
                      size="sm"
                      onClick={() => {
                        setCaptureMode('photo');
                        startCapture();
                      }}
                    >
                      <Camera className="h-4 w-4 mr-2" />
                      Take Photo
                    </Button>
                  )}
                  {allowVideos && (
                    <Button
                      size="sm"
                      onClick={() => {
                        setCaptureMode('video');
                        startCapture();
                      }}
                    >
                      <Video className="h-4 w-4 mr-2" />
                      Record Video
                    </Button>
                  )}
                </div>
                
                <div className="relative">
                  <input
                    type="file"
                    multiple
                    accept={`${allowPhotos ? 'image/*' : ''}${allowPhotos && allowVideos ? ',' : ''}${allowVideos ? 'video/*' : ''}`}
                    onChange={handleFileUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <Button variant="outline" className="w-full">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Files
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {/* Camera Preview */}
                <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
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
                </div>

                {/* Capture Controls */}
                <div className="flex items-center justify-center gap-2">
                  {captureMode === 'photo' ? (
                    <Button onClick={capturePhoto} size="lg">
                      <Camera className="h-5 w-5 mr-2" />
                      Capture Photo
                    </Button>
                  ) : (
                    <>
                      {!isRecording ? (
                        <Button onClick={startVideoRecording} size="lg">
                          <Video className="h-5 w-5 mr-2" />
                          Start Recording
                        </Button>
                      ) : (
                        <Button onClick={stopVideoRecording} size="lg" variant="destructive">
                          <Square className="h-5 w-5 mr-2" />
                          Stop Recording
                        </Button>
                      )}
                    </>
                  )}
                  <Button variant="outline" onClick={stopCapture}>
                    Cancel
                  </Button>
                </div>
              </div>
            )}

            {/* Captured Media */}
            {capturedMedia.length > 0 && (
              <div className="space-y-3">
                <div className="text-sm font-medium">Captured Media</div>
                <div className="grid grid-cols-2 gap-3">
                  {capturedMedia.map((media) => (
                    <div key={media.id} className="relative group">
                      {media.type === 'photo' ? (
                        <Image
                          src={media.url}
                          alt="Captured"
                          width={400}
                          height={300}
                          className="w-full h-24 object-cover rounded-lg"
                        />
                      ) : (
                        <video
                          src={media.url}
                          className="w-full h-24 object-cover rounded-lg"
                          controls
                        />
                      )}
                      
                      <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => removeMediaFile(media.id)}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                      
                      <div className="mt-1 text-xs text-muted-foreground">
                        {media.type === 'photo' ? 'Photo' : 'Video'} - {formatFileSize(media.file.size)}
                        {media.location && (
                          <div className="text-xs">
                            📍 {media.location.latitude.toFixed(4)}, {media.location.longitude.toFixed(4)}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
} 