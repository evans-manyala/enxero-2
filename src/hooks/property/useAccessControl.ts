import { useState, useEffect, useCallback } from 'react';
import { useParams } from 'next/navigation';
import { accessControlService } from '@/services/business/accessControlService';
import { AccessPoint, PropertyPass, AccessPointFormData, PropertyPassFormData } from '@/types/business';

interface UseAccessControlReturn {
  // Access Points
  accessPoints: AccessPoint[];
  isLoadingAccessPoints: boolean;
  accessPointsError: string | null;
  
  // Property Passes
  propertyPasses: PropertyPass[];
  isLoadingPasses: boolean;
  passesError: string | null;
  
  // Dialog states
  isAccessPointDialogOpen: boolean;
  isPassDialogOpen: boolean;
  editingAccessPoint: AccessPoint | null;
  editingPass: PropertyPass | null;
  
  // Actions
  createAccessPoint: (data: AccessPointFormData) => Promise<void>;
  updateAccessPoint: (id: string, data: Partial<AccessPoint>) => Promise<void>;
  deleteAccessPoint: (id: string) => Promise<void>;
  createPropertyPass: (data: PropertyPassFormData) => Promise<void>;
  updatePropertyPass: (id: string, data: Partial<PropertyPass>) => Promise<void>;
  deletePropertyPass: (id: string) => Promise<void>;
  
  // Dialog controls
  setIsAccessPointDialogOpen: (open: boolean) => void;
  setIsPassDialogOpen: (open: boolean) => void;
  startEditingAccessPoint: (accessPoint: AccessPoint) => void;
  startEditingPass: (pass: PropertyPass) => void;
  
  // Refresh methods
  refreshAccessPoints: () => Promise<void>;
  refreshPropertyPasses: () => Promise<void>;
}

export function useAccessControl(): UseAccessControlReturn {
  const params = useParams();
  const propertyId = params.propertyId as string;
  
  // Access Points state
  const [accessPoints, setAccessPoints] = useState<AccessPoint[]>([]);
  const [isLoadingAccessPoints, setIsLoadingAccessPoints] = useState(false);
  const [accessPointsError, setAccessPointsError] = useState<string | null>(null);
  
  // Property Passes state
  const [propertyPasses, setPropertyPasses] = useState<PropertyPass[]>([]);
  const [isLoadingPasses, setIsLoadingPasses] = useState(false);
  const [passesError, setPassesError] = useState<string | null>(null);
  
  // Dialog states
  const [isAccessPointDialogOpen, setIsAccessPointDialogOpen] = useState(false);
  const [isPassDialogOpen, setIsPassDialogOpen] = useState(false);
  const [editingAccessPoint, setEditingAccessPoint] = useState<AccessPoint | null>(null);
  const [editingPass, setEditingPass] = useState<PropertyPass | null>(null);

  const loadAccessPoints = useCallback(async () => {
    if (!propertyId) return;
    
    try {
      setIsLoadingAccessPoints(true);
      setAccessPointsError(null);
      
      const response = await accessControlService.getPropertyAccessPoints(propertyId);
      setAccessPoints(response.accessPoints);
    } catch (err) {
      setAccessPointsError(err instanceof Error ? err.message : 'Failed to load access points');
    } finally {
      setIsLoadingAccessPoints(false);
    }
  }, [propertyId]);

  const loadPropertyPasses = useCallback(async () => {
    if (!propertyId) return;
    
    try {
      setIsLoadingPasses(true);
      setPassesError(null);
      
      const response = await accessControlService.getPropertyPassesByProperty(propertyId);
      setPropertyPasses(response.propertyPasses);
    } catch (err) {
      setPassesError(err instanceof Error ? err.message : 'Failed to load property passes');
    } finally {
      setIsLoadingPasses(false);
    }
  }, [propertyId]);

  const createAccessPoint = async (data: AccessPointFormData) => {
    try {
      setIsLoadingAccessPoints(true);
      setAccessPointsError(null);
      
      const response = await accessControlService.createAccessPoint({
        ...data,
        propertyId,
      });
      
      setAccessPoints(prev => [...prev, response.accessPoint]);
      setIsAccessPointDialogOpen(false);
      setEditingAccessPoint(null);
    } catch (err) {
      setAccessPointsError(err instanceof Error ? err.message : 'Failed to create access point');
    } finally {
      setIsLoadingAccessPoints(false);
    }
  };

  const updateAccessPoint = async (id: string, data: Partial<AccessPoint>) => {
    try {
      setIsLoadingAccessPoints(true);
      setAccessPointsError(null);
      
      const response = await accessControlService.updateAccessPoint(id, data);
      setAccessPoints(prev => prev.map(ap => ap.id === id ? response.accessPoint : ap));
      setIsAccessPointDialogOpen(false);
      setEditingAccessPoint(null);
    } catch (err) {
      setAccessPointsError(err instanceof Error ? err.message : 'Failed to update access point');
    } finally {
      setIsLoadingAccessPoints(false);
    }
  };

  const deleteAccessPoint = async (id: string) => {
    try {
      setIsLoadingAccessPoints(true);
      setAccessPointsError(null);
      
      await accessControlService.deleteAccessPoint(id);
      setAccessPoints(prev => prev.filter(ap => ap.id !== id));
    } catch (err) {
      setAccessPointsError(err instanceof Error ? err.message : 'Failed to delete access point');
    } finally {
      setIsLoadingAccessPoints(false);
    }
  };

  const createPropertyPass = async (data: PropertyPassFormData) => {
    try {
      setIsLoadingPasses(true);
      setPassesError(null);
      
      const response = await accessControlService.createPropertyPass({
        ...data,
        propertyId,
      });
      
      setPropertyPasses(prev => [...prev, response.propertyPass]);
      setIsPassDialogOpen(false);
      setEditingPass(null);
    } catch (err) {
      setPassesError(err instanceof Error ? err.message : 'Failed to create property pass');
    } finally {
      setIsLoadingPasses(false);
    }
  };

  const updatePropertyPass = async (id: string, data: Partial<PropertyPass>) => {
    try {
      setIsLoadingPasses(true);
      setPassesError(null);
      
      const response = await accessControlService.updatePropertyPass(id, data);
      setPropertyPasses(prev => prev.map(pass => pass.id === id ? response.propertyPass : pass));
      setIsPassDialogOpen(false);
      setEditingPass(null);
    } catch (err) {
      setPassesError(err instanceof Error ? err.message : 'Failed to update property pass');
    } finally {
      setIsLoadingPasses(false);
    }
  };

  const deletePropertyPass = async (id: string) => {
    try {
      setIsLoadingPasses(true);
      setPassesError(null);
      
      await accessControlService.deletePropertyPass(id);
      setPropertyPasses(prev => prev.filter(pass => pass.id !== id));
    } catch (err) {
      setPassesError(err instanceof Error ? err.message : 'Failed to delete property pass');
    } finally {
      setIsLoadingPasses(false);
    }
  };

  const startEditingAccessPoint = (accessPoint: AccessPoint) => {
    setEditingAccessPoint(accessPoint);
    setIsAccessPointDialogOpen(true);
  };

  const startEditingPass = (pass: PropertyPass) => {
    setEditingPass(pass);
    setIsPassDialogOpen(true);
  };

  useEffect(() => {
    loadAccessPoints();
    loadPropertyPasses();
  }, [propertyId, loadAccessPoints, loadPropertyPasses]);

  return {
    accessPoints,
    isLoadingAccessPoints,
    accessPointsError,
    propertyPasses,
    isLoadingPasses,
    passesError,
    isAccessPointDialogOpen,
    isPassDialogOpen,
    editingAccessPoint,
    editingPass,
    createAccessPoint,
    updateAccessPoint,
    deleteAccessPoint,
    createPropertyPass,
    updatePropertyPass,
    deletePropertyPass,
    setIsAccessPointDialogOpen,
    setIsPassDialogOpen,
    startEditingAccessPoint,
    startEditingPass,
    refreshAccessPoints: loadAccessPoints,
    refreshPropertyPasses: loadPropertyPasses,
  };
} 