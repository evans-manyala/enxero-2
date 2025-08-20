import { Resident, ResidentFilters } from "@/types/business";

/**
 * Filter residents based on search criteria
 */
export function filterResidents(
  residents: Resident[],
  filters: ResidentFilters
): Resident[] {
  return residents.filter((resident) => {
    // Search query filter
    const matchesSearch = filters.searchQuery === "" || 
      resident.name.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
      resident.email.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
      resident.phone.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
      resident.idNumber.toLowerCase().includes(filters.searchQuery.toLowerCase());

    // Status filter
    const matchesStatus = filters.statusFilter === "all" || 
      resident.status === filters.statusFilter;

    // Unit filter
    const matchesUnit = !filters.unitFilter || 
      resident.unitId === filters.unitFilter;

    // Type filter
    const matchesType = !filters.typeFilter || 
      filters.typeFilter === "all" || 
      resident.type === filters.typeFilter;

    return matchesSearch && matchesStatus && matchesUnit && matchesType;
  });
}

/**
 * Sort residents by a specific field
 */
export function sortResidents(
  residents: Resident[],
  sortBy: keyof Resident = "name",
  sortOrder: "asc" | "desc" = "asc"
): Resident[] {
  return [...residents].sort((a, b) => {
    const aValue = a[sortBy];
    const bValue = b[sortBy];

    if (aValue === null || aValue === undefined) return 1;
    if (bValue === null || bValue === undefined) return -1;

    if (typeof aValue === "string" && typeof bValue === "string") {
      const comparison = aValue.localeCompare(bValue);
      return sortOrder === "asc" ? comparison : -comparison;
    }

    if (typeof aValue === "number" && typeof bValue === "number") {
      return sortOrder === "asc" ? aValue - bValue : bValue - aValue;
    }

    if (aValue instanceof Date && bValue instanceof Date) {
      return sortOrder === "asc" 
        ? aValue.getTime() - bValue.getTime() 
        : bValue.getTime() - aValue.getTime();
    }

    return 0;
  });
}

/**
 * Get residents grouped by unit
 */
export function groupResidentsByUnit(residents: Resident[]): Record<string, Resident[]> {
  return residents.reduce((groups, resident) => {
    const unitId = resident.unitId;
    if (!groups[unitId]) {
      groups[unitId] = [];
    }
    groups[unitId].push(resident);
    return groups;
  }, {} as Record<string, Resident[]>);
}

/**
 * Get residents grouped by status
 */
export function groupResidentsByStatus(residents: Resident[]): Record<string, Resident[]> {
  return residents.reduce((groups, resident) => {
    const status = resident.status;
    if (!groups[status]) {
      groups[status] = [];
    }
    groups[status].push(resident);
    return groups;
  }, {} as Record<string, Resident[]>);
}

/**
 * Calculate resident statistics
 */
export function calculateResidentStats(residents: Resident[]) {
  return {
    total: residents.length,
    active: residents.filter(r => r.status === "active").length,
    inactive: residents.filter(r => r.status === "inactive").length,
    pending: residents.filter(r => r.status === "pending").length,
    suspended: residents.filter(r => r.status === "suspended").length,
    byType: {
      individual: residents.filter(r => r.type === "Individual").length,
      corporate: residents.filter(r => r.type === "Corporate").length,
      student: residents.filter(r => r.type === "Student").length,
    },
  };
}

/**
 * Validate resident data
 */
export function validateResidentData(data: Partial<Resident>): {
  isValid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (!data.name || data.name.trim() === "") {
    errors.push("Name is required");
  }

  if (!data.email || data.email.trim() === "") {
    errors.push("Email is required");
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.push("Email format is invalid");
  }

  if (!data.unitId || data.unitId.trim() === "") {
    errors.push("Unit ID is required");
  }

  if (data.rent !== undefined && data.rent < 0) {
    errors.push("Rent cannot be negative");
  }

  if (data.deposit !== undefined && data.deposit < 0) {
    errors.push("Deposit cannot be negative");
  }

  if (data.leaseStart && data.leaseEnd) {
    const startDate = new Date(data.leaseStart);
    const endDate = new Date(data.leaseEnd);
    if (startDate >= endDate) {
      errors.push("Lease end date must be after start date");
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Format resident for display
 */
export function formatResidentForDisplay(resident: Resident) {
  return {
    ...resident,
    displayName: resident.name,
    displayEmail: resident.email,
    displayPhone: resident.phone || "N/A",
    displayRent: resident.rent ? `$${resident.rent.toLocaleString()}` : "N/A",
    displayDeposit: resident.deposit ? `$${resident.deposit.toLocaleString()}` : "N/A",
    displayLeasePeriod: resident.leaseStart && resident.leaseEnd 
      ? `${new Date(resident.leaseStart).toLocaleDateString()} - ${new Date(resident.leaseEnd).toLocaleDateString()}`
      : "N/A",
  };
} 