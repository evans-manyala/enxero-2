import { useState, useEffect } from "react";

export function useReports() {
  const [reports, _setReports] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // TODO: Implement reports data fetching
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, []);

  return {
    reports,
    isLoading
  };
} 