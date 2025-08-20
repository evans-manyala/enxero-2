import { useState, useEffect } from "react";

export function usePatrolData() {
  const [activePatrols, _setActivePatrols] = useState([]);
  const [systemStatus, _setSystemStatus] = useState({
    totalGuards: 0,
    activePatrols: 0,
    pendingIncidents: 0,
    systemHealth: 'healthy'
  });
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
    activePatrols,
    systemStatus,
    isLoading
  };
} 