import { useState } from "react";

export function useGPSLocation() {
  const [isCapturingGPS, setIsCapturingGPS] = useState(false);

  const getCurrentLocation = async () => {
    setIsCapturingGPS(true);
    
    return new Promise((resolve, reject) => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            setIsCapturingGPS(false);
            resolve({
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
              accuracy: position.coords.accuracy
            });
          },
          (error) => {
            setIsCapturingGPS(false);
            reject(error);
          },
          {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 60000
          }
        );
      } else {
        setIsCapturingGPS(false);
        reject(new Error("Geolocation is not supported"));
      }
    });
  };

  return {
    getCurrentLocation,
    isCapturingGPS
  };
} 