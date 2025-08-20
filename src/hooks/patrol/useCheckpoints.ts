import { useState, useEffect } from "react";

export function useCheckpoints() {
  const [checkpoints, _setCheckpoints] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // TODO: Implement checkpoint data fetching
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, []);

  return {
    checkpoints,
    isLoading
  };
} 