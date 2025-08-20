import { useState, useEffect } from "react";

export function useIncidents() {
  const [incidents, _setIncidents] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // TODO: Implement real-time data fetching
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, []);

  return {
    incidents,
    isLoading
  };
} 