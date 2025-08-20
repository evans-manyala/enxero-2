import { useState, useCallback } from 'react';
import { Worker } from '@/types/business';
import { useWorkerStore } from '@/hooks/stores/useWorkerStore';
import { validateWorkerData } from '@/utils/business/workerUtils';
import { workerErrorHandler } from '@/lib/errors/workerErrors';

export const useWorkerManagement = () => {
  const {
    workers,
    currentWorker,
    isLoading,
    isCreating,
    isUpdating,
    isDeleting,
    error,
    validationErrors,
    fetchWorkers,
    createWorker,
    updateWorker,
    deleteWorker,
    getWorker,
    setCurrentWorker,
    clearError,
    clearValidationErrors,
  } = useWorkerStore();

  const [selectedWorker, setSelectedWorker] = useState<Worker | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  // Fetch all workers
  const loadWorkers = useCallback(async () => {
    try {
      await fetchWorkers();
    } catch (error) {
      console.error('Failed to load workers:', error);
    }
  }, [fetchWorkers]);

  // Create a new worker
  const addWorker = useCallback(async (workerData: Omit<Worker, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      // Validate worker data
      const validation = validateWorkerData(workerData);
      if (!validation.isValid) {
        throw new Error(`Validation failed: ${validation.errors.join(', ')}`);
      }

      await createWorker(workerData);
      return { success: true };
    } catch (error) {
      const errorResult = workerErrorHandler.handle(error);
      return { 
        success: false, 
        error: errorResult.message,
        details: errorResult.details 
      };
    }
  }, [createWorker]);

  // Update an existing worker
  const editWorker = useCallback(async (id: string, updates: Partial<Worker>) => {
    try {
      // Validate updates if they contain worker data
      if (Object.keys(updates).length > 0) {
        const validation = validateWorkerData(updates);
        if (!validation.isValid) {
          throw new Error(`Validation failed: ${validation.errors.join(', ')}`);
        }
      }

      await updateWorker(id, updates);
      return { success: true };
    } catch (error) {
      const errorResult = workerErrorHandler.handle(error);
      return { 
        success: false, 
        error: errorResult.message,
        details: errorResult.details 
      };
    }
  }, [updateWorker]);

  // Delete a worker
  const removeWorker = useCallback(async (id: string) => {
    try {
      await deleteWorker(id);
      return { success: true };
    } catch (error) {
      const errorResult = workerErrorHandler.handle(error);
      return { 
        success: false, 
        error: errorResult.message,
        details: errorResult.details 
      };
    }
  }, [deleteWorker]);

  // Get a specific worker
  const getWorkerById = useCallback((id: string) => {
    return getWorker(id);
  }, [getWorker]);

  // Select a worker for editing
  const selectWorkerForEdit = useCallback((worker: Worker) => {
    setSelectedWorker(worker);
    setCurrentWorker(worker);
    setIsEditing(true);
  }, [setCurrentWorker]);

  // Clear selected worker
  const clearSelectedWorker = useCallback(() => {
    setSelectedWorker(null);
    setCurrentWorker(null);
    setIsEditing(false);
  }, [setCurrentWorker]);

  // Bulk operations
  const bulkUpdateWorkers = useCallback(async (updates: { id: string; updates: Partial<Worker> }[]) => {
    const results = [];
    
    for (const { id, updates: workerUpdates } of updates) {
      try {
        await updateWorker(id, workerUpdates);
        results.push({ id, success: true });
      } catch (error) {
        const errorResult = workerErrorHandler.handle(error);
        results.push({ 
          id, 
          success: false, 
          error: errorResult.message 
        });
      }
    }
    
    return results;
  }, [updateWorker]);

  const bulkDeleteWorkers = useCallback(async (ids: string[]) => {
    const results = [];
    
    for (const id of ids) {
      try {
        await deleteWorker(id);
        results.push({ id, success: true });
      } catch (error) {
        const errorResult = workerErrorHandler.handle(error);
        results.push({ 
          id, 
          success: false, 
          error: errorResult.message 
        });
      }
    }
    
    return results;
  }, [deleteWorker]);

  // Error handling
  const handleError = useCallback((error: unknown) => {
    const errorResult = workerErrorHandler.handle(error);
    return errorResult;
  }, []);

  const clearErrors = useCallback(() => {
    clearError();
    clearValidationErrors();
  }, [clearError, clearValidationErrors]);

  // Loading states
  const isAnyLoading = isLoading || isCreating || isUpdating || isDeleting;

  return {
    // State
    workers,
    currentWorker,
    selectedWorker,
    isEditing,
    
    // Loading states
    isLoading,
    isCreating,
    isUpdating,
    isDeleting,
    isAnyLoading,
    
    // Error states
    error,
    validationErrors,
    
    // Actions
    loadWorkers,
    addWorker,
    editWorker,
    removeWorker,
    getWorkerById,
    selectWorkerForEdit,
    clearSelectedWorker,
    bulkUpdateWorkers,
    bulkDeleteWorkers,
    handleError,
    clearErrors,
  };
}; 