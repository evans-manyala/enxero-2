import { useState, useEffect } from "react";

export function useRoutes() {
  const [routes, _setRoutes] = useState([]);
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
    routes,
    isLoading
  };
} 