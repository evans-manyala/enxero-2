import { Unit } from "../types/business/unit";

export interface UnitFilters {
  searchQuery: string;
  blockFilter?: string;
  statusFilter: "all" | "Occupied" | "Vacant" | "Reserved" | "Under contract" | "Under maintenance" | "Under renovation";
  typeFilter: "all" | "Studio" | "1 Bedroom" | "2 Bedroom" | "3 Bedroom" | "Commercial" | "Office" | "Shop" | "Warehouse";
  tenureFilter: "all" | "Owner Occupied" | "Rental" | "Leased" | "Shared Ownership";
  usageFilter: "all" | "Residential" | "Short Term Rental" | "Commercial" | "Mixed Use" | "Institutional";
}

export function filterUnits(units: Unit[], filters: UnitFilters): Unit[] {
  return units.filter((unit) => {
    // Search query filter
    if (filters.searchQuery) {
      const searchLower = filters.searchQuery.toLowerCase();
      const matchesSearch = 
        unit.unitNumber.toLowerCase().includes(searchLower) ||
        (unit.tenant || '').toLowerCase().includes(searchLower) ||
        unit.type.toLowerCase().includes(searchLower);
      
      if (!matchesSearch) return false;
    }

    // Block filter
    if (filters.blockFilter) {
      if (unit.blockId !== filters.blockFilter) return false;
    }

    // Status filter
    if (filters.statusFilter && filters.statusFilter !== "all") {
      if (unit.status !== filters.statusFilter) return false;
    }

    // Type filter
    if (filters.typeFilter && filters.typeFilter !== "all") {
      if (unit.type !== filters.typeFilter) return false;
    }

    // Tenure filter
    if (filters.tenureFilter && filters.tenureFilter !== "all") {
      if (unit.tenureType !== filters.tenureFilter) return false;
    }

    // Usage filter
    if (filters.usageFilter && filters.usageFilter !== "all") {
      if (unit.usageType !== filters.usageFilter) return false;
    }

    return true;
  });
}

export function sortUnits(units: Unit[], sortBy: keyof Unit = "unitNumber", sortOrder: "asc" | "desc" = "asc"): Unit[] {
  return [...units].sort((a, b) => {
    const aValue = a[sortBy];
    const bValue = b[sortBy];

    if (aValue === undefined && bValue === undefined) return 0;
    if (aValue === undefined) return sortOrder === "asc" ? 1 : -1;
    if (bValue === undefined) return sortOrder === "asc" ? -1 : 1;

    if (typeof aValue === "string" && typeof bValue === "string") {
      const comparison = aValue.localeCompare(bValue);
      return sortOrder === "asc" ? comparison : -comparison;
    }

    if (typeof aValue === "number" && typeof bValue === "number") {
      const comparison = aValue - bValue;
      return sortOrder === "asc" ? comparison : -comparison;
    }

    return 0;
  });
}

export function groupUnitsByBlock(units: Unit[]): Record<string, Unit[]> {
  return units.reduce((acc, unit) => {
    const blockId = unit.blockId;
    if (!acc[blockId]) {
      acc[blockId] = [];
    }
    acc[blockId].push(unit);
    return acc;
  }, {} as Record<string, Unit[]>);
}

export function groupUnitsByStatus(units: Unit[]): Record<string, Unit[]> {
  return units.reduce((acc, unit) => {
    const status = unit.status;
    if (!acc[status]) {
      acc[status] = [];
    }
    acc[status].push(unit);
    return acc;
  }, {} as Record<string, Unit[]>);
}

export function groupUnitsByType(units: Unit[]): Record<string, Unit[]> {
  return units.reduce((acc, unit) => {
    const type = unit.type;
    if (!acc[type]) {
      acc[type] = [];
    }
    acc[type].push(unit);
    return acc;
  }, {} as Record<string, Unit[]>);
}

export function calculateUnitStats(units: Unit[]) {
  const total = units.length;
  const occupied = units.filter(u => u.status === "Occupied").length;
  const vacant = units.filter(u => u.status === "Vacant").length;
  const reserved = units.filter(u => u.status === "Reserved").length;
  const underContract = units.filter(u => u.status === "Under contract").length;
  const underMaintenance = units.filter(u => u.status === "Under maintenance").length;
  const underRenovation = units.filter(u => u.status === "Under renovation").length;

  const byType = {
    studio: units.filter(u => u.type === "Studio").length,
    oneBedroom: units.filter(u => u.type === "1 Bedroom").length,
    twoBedroom: units.filter(u => u.type === "2 Bedroom").length,
    threeBedroom: units.filter(u => u.type === "3 Bedroom").length,
    commercial: units.filter(u => u.type === "Commercial").length,
  };

  const byTenure = {
    ownerOccupied: units.filter(u => u.tenureType === "Owner Occupied").length,
    rental: units.filter(u => u.tenureType === "Rental").length,
    leased: units.filter(u => u.tenureType === "Leased").length,
    sharedOwnership: units.filter(u => u.tenureType === "Shared Ownership").length,
  };

  const occupancyRate = total > 0 ? (occupied / total) * 100 : 0;
  const totalRent = units.reduce((sum, unit) => sum + unit.rent, 0);
  const averageRent = total > 0 ? totalRent / total : 0;
  const totalRevenue = totalRent;

  return {
    total,
    occupied,
    vacant,
    reserved,
    underContract,
    underMaintenance,
    underRenovation,
    byType,
    byTenure,
    occupancyRate,
    averageRent,
    totalRevenue,
  };
}

export function validateUnitData(data: Partial<Unit>): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!data.unitNumber || data.unitNumber.trim().length === 0) {
    errors.push("Unit number is required");
  }

  if (!data.propertyId) {
    errors.push("Property ID is required");
  }

  if (!data.blockId) {
    errors.push("Block ID is required");
  }

  if (data.size !== undefined && data.size <= 0) {
    errors.push("Unit size must be greater than 0");
  }

  if (data.rent !== undefined && data.rent < 0) {
    errors.push("Rent cannot be negative");
  }

  if (data.bedrooms !== undefined && data.bedrooms < 0) {
    errors.push("Number of bedrooms cannot be negative");
  }

  if (data.bathrooms !== undefined && data.bathrooms < 0) {
    errors.push("Number of bathrooms cannot be negative");
  }

  if (data.floorLevel !== undefined && data.floorLevel < 0) {
    errors.push("Floor level cannot be negative");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

export function formatUnitForDisplay(unit: Unit) {
  return {
    displayUnitNumber: unit.unitNumber,
    displayType: unit.type,
    displayStatus: unit.status,
    displaySize: `${unit.size} sqm`,
    displayBedrooms: unit.bedrooms ? `${unit.bedrooms} bed` : "N/A",
    displayBathrooms: unit.bathrooms ? `${unit.bathrooms} bath` : "N/A",
    displayRent: `$${unit.rent.toLocaleString()}`,
    displayTenant: unit.tenant || "Vacant",
    displayTenureType: unit.tenureType,
    displayUsageType: unit.usageType,
    displayFloorLevel: `Floor ${unit.floorLevel}`,
    displayParkingSpace: unit.parkingSpace || "No parking",
    displayMaintenanceIssues: unit.maintenanceIssues > 0 ? `${unit.maintenanceIssues} issues` : "No issues",
  };
} 