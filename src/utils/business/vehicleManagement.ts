import { Vehicle, VehicleFormData } from '@/types/business';

export function validateVehicleData(data: VehicleFormData): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!data.make?.trim()) {
    errors.push('Make is required');
  }

  if (!data.model?.trim()) {
    errors.push('Model is required');
  }

  if (!data.licensePlate?.trim()) {
    errors.push('License plate is required');
  }

  if (!data.ownerId?.trim()) {
    errors.push('Owner ID is required');
  }

  if (!data.ownerType) {
    errors.push('Owner type is required');
  }

  if (data.year && (data.year < 1900 || data.year > new Date().getFullYear() + 1)) {
    errors.push('Year must be between 1900 and next year');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

export function calculateVehicleStats(vehicles: Vehicle[]) {
  const total = vehicles.length;
  const active = vehicles.filter(v => v.status === 'active').length;
  const inactive = vehicles.filter(v => v.status === 'inactive').length;
  const maintenance = vehicles.filter(v => v.status === 'maintenance').length;
  const assigned = vehicles.filter(v => v.unitId).length;
  const unassigned = vehicles.filter(v => !v.unitId).length;

  return {
    total,
    active,
    inactive,
    maintenance,
    assigned,
    unassigned,
    assignmentRate: total > 0 ? Math.round((assigned / total) * 100) : 0,
  };
}

export function filterVehicles(vehicles: Vehicle[], filters: {
  search?: string;
  make?: string;
  model?: string;
  status?: string;
  ownerType?: 'tenant' | 'resident';
  propertyId?: string;
  unitId?: string;
}): Vehicle[] {
  return vehicles.filter(vehicle => {
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      const matchesSearch = 
        vehicle.make.toLowerCase().includes(searchTerm) ||
        vehicle.model.toLowerCase().includes(searchTerm) ||
        vehicle.licensePlate.toLowerCase().includes(searchTerm) ||
        (vehicle.color && vehicle.color.toLowerCase().includes(searchTerm));
      
      if (!matchesSearch) return false;
    }

    if (filters.make && vehicle.make !== filters.make) return false;
    if (filters.model && vehicle.model !== filters.model) return false;
    if (filters.status && vehicle.status !== filters.status) return false;
    if (filters.ownerType && vehicle.ownerType !== filters.ownerType) return false;
    if (filters.propertyId && vehicle.propertyId !== filters.propertyId) return false;
    if (filters.unitId && vehicle.unitId !== filters.unitId) return false;

    return true;
  });
}

export function assignVehicleToUnit(vehicle: Vehicle, unitId: string): Vehicle {
  return {
    ...vehicle,
    unitId,
  };
}

export function unassignVehicle(vehicle: Vehicle): Vehicle {
  const { unitId, ...vehicleWithoutUnit } = vehicle;
  return vehicleWithoutUnit;
}

export function checkVehicleHealth(vehicle: Vehicle): { isHealthy: boolean; issues: string[] } {
  const issues: string[] = [];

  if (!vehicle.licensePlate?.trim()) {
    issues.push('Missing license plate');
  }

  if (!vehicle.make?.trim() || !vehicle.model?.trim()) {
    issues.push('Missing make or model');
  }

  if (!vehicle.ownerId?.trim()) {
    issues.push('Missing owner information');
  }

  if (vehicle.status === 'maintenance') {
    issues.push('Vehicle is under maintenance');
  }

  return {
    isHealthy: issues.length === 0,
    issues,
  };
}

export function generateVehicleReport(vehicles: Vehicle[]) {
  const stats = calculateVehicleStats(vehicles);
  
  return {
    summary: {
      totalVehicles: stats.total,
      activeVehicles: stats.active,
      assignedVehicles: stats.assigned,
      assignmentRate: stats.assignmentRate,
    },
    byStatus: {
      active: vehicles.filter(v => v.status === 'active'),
      inactive: vehicles.filter(v => v.status === 'inactive'),
      maintenance: vehicles.filter(v => v.status === 'maintenance'),
    },
    byOwnerType: {
      tenant: vehicles.filter(v => v.ownerType === 'tenant'),
      resident: vehicles.filter(v => v.ownerType === 'resident'),
    },
    unassigned: vehicles.filter(v => !v.unitId),
  };
}

export function exportVehicleData(vehicles: Vehicle[]) {
  return vehicles.map(vehicle => ({
    id: vehicle.id,
    make: vehicle.make,
    model: vehicle.model,
    year: vehicle.year,
    color: vehicle.color,
    licensePlate: vehicle.licensePlate,
    ownerType: vehicle.ownerType,
    status: vehicle.status,
    unitId: vehicle.unitId,
    propertyId: vehicle.propertyId,
    createdAt: vehicle.createdAt,
    updatedAt: vehicle.updatedAt,
  }));
}

export function compareVehicles(vehicle1: Vehicle, vehicle2: Vehicle): string[] {
  const differences: string[] = [];

  if (vehicle1.make !== vehicle2.make) differences.push('Make');
  if (vehicle1.model !== vehicle2.model) differences.push('Model');
  if (vehicle1.year !== vehicle2.year) differences.push('Year');
  if (vehicle1.color !== vehicle2.color) differences.push('Color');
  if (vehicle1.licensePlate !== vehicle2.licensePlate) differences.push('License Plate');
  if (vehicle1.ownerType !== vehicle2.ownerType) differences.push('Owner Type');
  if (vehicle1.status !== vehicle2.status) differences.push('Status');
  if (vehicle1.unitId !== vehicle2.unitId) differences.push('Unit Assignment');

  return differences;
}

export function formatLicensePlate(licensePlate: string): string {
  return licensePlate.toUpperCase().replace(/\s+/g, '');
}

export function validateLicensePlate(licensePlate: string): boolean {
  const formatted = formatLicensePlate(licensePlate);
  return formatted.length >= 3 && /^[A-Z0-9]+$/.test(formatted);
}

export function calculateVehicleAge(year?: number): number | null {
  if (!year) return null;
  const currentYear = new Date().getFullYear();
  return currentYear - year;
}

export function getVehicleDisplayName(vehicle: Vehicle): string {
  const year = vehicle.year ? ` (${vehicle.year})` : '';
  const color = vehicle.color ? ` - ${vehicle.color}` : '';
  return `${vehicle.make} ${vehicle.model}${year}${color}`;
} 