import { Property, Unit, Tenant, Vehicle, AccessPoint, PropertyPass, ParkingSpace } from '@/types/business';

// Property Statistics
export function calculatePropertyStats(property: Property) {
  const totalUnits = property.blocks.reduce((acc, block) => acc + block.units.length, 0);
  const occupiedUnits = property.blocks.reduce((acc, block) => 
    acc + block.units.filter(unit => unit.status === 'Occupied' && unit.tenant).length, 0
  );
  const occupancyRate = totalUnits > 0 ? (occupiedUnits / totalUnits) * 100 : 0;

  return {
    totalUnits,
    occupiedUnits,
    vacantUnits: totalUnits - occupiedUnits,
    occupancyRate: Math.round(occupancyRate * 100) / 100,
    totalBlocks: property.blocks.length,
    totalTenants: property.tenants?.length || 0,
    totalResidents: property.residents?.length || 0,
    totalVehicles: property.vehicles?.length || 0,
    totalAccessPoints: property.accessPoints?.length || 0,
    totalPasses: property.propertyPasses?.length || 0,
  };
}

// Alias for backward compatibility
export function getPropertyStats(property: Property) {
  return calculatePropertyStats(property);
}

// Calculate occupancy rate for a property
export function calculateOccupancyRate(property: Property): number {
  const totalUnits = property.blocks.reduce((acc, block) => acc + block.units.length, 0);
  const occupiedUnits = property.blocks.reduce((acc, block) => 
    acc + block.units.filter(unit => unit.status === 'Occupied' && unit.tenant).length, 0
  );
  
  return totalUnits > 0 ? (occupiedUnits / totalUnits) * 100 : 0;
}

// Property Validation
export function validatePropertyData(data: Partial<Property>): {
  isValid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (!data.name?.trim()) {
    errors.push('Property name is required');
  }

  if (!data.physicalAddress?.trim()) {
    errors.push('Physical address is required');
  }

  if (!data.city?.trim()) {
    errors.push('City is required');
  }

  if (!data.manager?.trim()) {
    errors.push('Manager is required');
  }

  if (data.location) {
    if (typeof data.location.lat !== 'number' || typeof data.location.long !== 'number') {
      errors.push('Valid location coordinates are required');
    }
  }

  if (data.type && !['Residential', 'Commercial', 'Industrial', 'Mixed Use'].includes(data.type)) {
    errors.push('Invalid property type');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

// Property Search and Filtering
export function filterProperties(properties: Property[], filters: {
  search?: string;
  type?: string;
  status?: string;
  city?: string;
}): Property[] {
  return properties.filter(property => {
    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      const matchesSearch = 
        property.name.toLowerCase().includes(searchLower) ||
        property.physicalAddress.toLowerCase().includes(searchLower) ||
        property.city.toLowerCase().includes(searchLower) ||
        property.manager.toLowerCase().includes(searchLower);
      
      if (!matchesSearch) return false;
    }

    // Type filter
    if (filters.type && property.type !== filters.type) {
      return false;
    }

    // Status filter
    if (filters.status && property.status !== filters.status) {
      return false;
    }

    // City filter
    if (filters.city && property.city.toLowerCase() !== filters.city.toLowerCase()) {
      return false;
    }

    return true;
  });
}

// Property Hierarchy Management
export function getPropertyHierarchy(property: Property) {
  const hierarchy = {
    property: {
      id: property.id,
      name: property.name,
      type: property.type,
      status: property.status,
    },
    blocks: property.blocks.map(block => ({
      id: block.id,
      name: block.name,
      floorLevel: block.floorLevel,
      status: block.status,
      units: block.units.map(unit => ({
        id: unit.id,
        unitNumber: unit.unitNumber,
        type: unit.type,
        status: unit.status,
        tenant: unit.tenant,
        residents: unit.residents,
      })),
    })),
  };

  return hierarchy;
}

// Unit Management
export function getUnitsByBlock(property: Property): Record<string, Unit[]> {
  const unitsByBlock: Record<string, Unit[]> = {};
  
  property.blocks.forEach(block => {
    unitsByBlock[block.id] = block.units;
  });

  return unitsByBlock;
}

export function getUnitStats(units: Unit[]) {
  const totalUnits = units.length;
  const occupiedUnits = units.filter(unit => unit.status === 'Occupied' && unit.tenant).length;
  const vacantUnits = totalUnits - occupiedUnits;
  const underMaintenance = units.filter(unit => unit.status === 'Under maintenance').length;

  const byType = units.reduce((acc, unit) => {
    acc[unit.type] = (acc[unit.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return {
    totalUnits,
    occupiedUnits,
    vacantUnits,
    underMaintenance,
    occupancyRate: totalUnits > 0 ? (occupiedUnits / totalUnits) * 100 : 0,
    byType,
  };
}

// Tenant Management
export function getTenantsByUnit(property: Property): Record<string, Tenant> {
  const tenantsByUnit: Record<string, Tenant> = {};
  
  property.blocks.forEach(block => {
    block.units.forEach(unit => {
      if (unit.tenant) {
        tenantsByUnit[unit.id] = unit.tenant;
      }
    });
  });

  return tenantsByUnit;
}

export function getTenantStats(tenants: Tenant[]) {
  const totalTenants = tenants.length;
  const activeTenants = tenants.filter(tenant => tenant.status === 'active').length;
  const expiredLeases = tenants.filter(tenant => 
    tenant.leaseEnd && new Date(tenant.leaseEnd) < new Date()
  ).length;
  const expiringSoon = tenants.filter(tenant => {
    if (!tenant.leaseEnd) return false;
    const daysUntilExpiry = Math.ceil(
      (new Date(tenant.leaseEnd).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
    );
    return daysUntilExpiry <= 30 && daysUntilExpiry > 0;
  }).length;

  const byType = tenants.reduce((acc, tenant) => {
    acc[tenant.type] = (acc[tenant.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return {
    totalTenants,
    activeTenants,
    expiredLeases,
    expiringSoon,
    byType,
  };
}

// Vehicle Management
export function getVehicleStats(vehicles: Vehicle[]) {
  const totalVehicles = vehicles.length;
  const activeVehicles = vehicles.filter(vehicle => vehicle.status === 'active').length;
  const maintenanceVehicles = vehicles.filter(vehicle => vehicle.status === 'maintenance').length;
  
  // Note: Vehicle type doesn't have registrationExpiry property, so we'll skip those checks
  const expiredRegistrations = 0; // Not available in current Vehicle type
  const expiringRegistrations = 0; // Not available in current Vehicle type

  const byMake = vehicles.reduce((acc, vehicle) => {
    acc[vehicle.make] = (acc[vehicle.make] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const byOwnerType = vehicles.reduce((acc, vehicle) => {
    acc[vehicle.ownerType] = (acc[vehicle.ownerType] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return {
    totalVehicles,
    activeVehicles,
    maintenanceVehicles,
    expiredRegistrations,
    expiringRegistrations,
    byMake,
    byOwnerType,
  };
}

// Access Control Management
export function getAccessControlStats(accessPoints: AccessPoint[], propertyPasses: PropertyPass[]) {
  const totalAccessPoints = accessPoints.length;
  const activeAccessPoints = accessPoints.filter(ap => ap.status === 'active').length;
  
  const totalPasses = propertyPasses.length;
  const activePasses = propertyPasses.filter(pass => pass.status === 'active').length;
  const expiredPasses = propertyPasses.filter(pass => 
    new Date(pass.validUntil) < new Date()
  ).length;

  const byPassType = propertyPasses.reduce((acc, pass) => {
    acc[pass.passType] = (acc[pass.passType] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const byAccessPoint = propertyPasses.reduce((acc, pass) => {
    acc[pass.accessPointId] = (acc[pass.accessPointId] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return {
    totalAccessPoints,
    activeAccessPoints,
    totalPasses,
    activePasses,
    expiredPasses,
    byPassType,
    byAccessPoint,
  };
}

// Parking Management
export function getParkingStats(parkingSpaces: ParkingSpace[]) {
  const totalSpaces = parkingSpaces.length;
  const availableSpaces = parkingSpaces.filter(space => space.status === 'Available').length;
  const assignedSpaces = parkingSpaces.filter(space => space.status === 'Assigned').length;
  const reservedSpaces = parkingSpaces.filter(space => space.status === 'Reserved').length;
  const maintenanceSpaces = parkingSpaces.filter(space => space.status === 'Maintenance').length;

  const byType = parkingSpaces.reduce((acc, space) => {
    acc[space.type] = (acc[space.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return {
    totalSpaces,
    availableSpaces,
    assignedSpaces,
    reservedSpaces,
    maintenanceSpaces,
    utilizationRate: totalSpaces > 0 ? ((totalSpaces - availableSpaces) / totalSpaces) * 100 : 0,
    byType,
  };
}

// Data Export Functions
export function exportPropertyData(property: Property, format: 'json' | 'csv' = 'json') {
  if (format === 'json') {
    return JSON.stringify(property, null, 2);
  }

  // CSV format
  const csvData = [
    ['Property ID', 'Name', 'Type', 'Address', 'City', 'Manager', 'Status'],
    [
      property.id,
      property.name,
      property.type,
      property.physicalAddress,
      property.city,
      property.manager,
      property.status,
    ],
  ];

  return csvData.map(row => row.join(',')).join('\n');
}

// Property Comparison
export function compareProperties(property1: Property, property2: Property) {
  const differences: string[] = [];

  if (property1.name !== property2.name) differences.push('name');
  if (property1.type !== property2.type) differences.push('type');
  if (property1.status !== property2.status) differences.push('status');
  if (property1.city !== property2.city) differences.push('city');
  if (property1.manager !== property2.manager) differences.push('manager');

  return differences;
}

// Property Health Check
export function checkPropertyHealth(property: Property) {
  const issues: string[] = [];
  const warnings: string[] = [];

  // Check occupancy rate
  const stats = calculatePropertyStats(property);
  if (stats.occupancyRate < 50) {
    warnings.push(`Low occupancy rate: ${stats.occupancyRate}%`);
  }

  // Check for units without tenants
  const vacantUnits = property.blocks.reduce((acc, block) => 
    acc + block.units.filter(unit => !unit.tenant && unit.status === 'Vacant').length, 0
  );
  if (vacantUnits > 0) {
    warnings.push(`${vacantUnits} vacant units`);
  }

  // Check for expired leases
  const expiredLeases = property.tenants?.filter(tenant => 
    tenant.leaseEnd && new Date(tenant.leaseEnd) < new Date()
  ).length || 0;
  if (expiredLeases > 0) {
    issues.push(`${expiredLeases} expired leases`);
  }

  // Check for expired passes
  const expiredPasses = property.propertyPasses?.filter(pass => 
    new Date(pass.validUntil) < new Date()
  ).length || 0;
  if (expiredPasses > 0) {
    warnings.push(`${expiredPasses} expired access passes`);
  }

  return {
    isHealthy: issues.length === 0,
    issues,
    warnings,
    score: Math.max(0, 100 - (issues.length * 20) - (warnings.length * 5)),
  };
} 