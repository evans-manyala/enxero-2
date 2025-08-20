import { Block } from "@/types/business/property";
import { BlockFilters } from "@/types/business/block";

export function filterBlocks(blocks: Block[], filters: BlockFilters): Block[] {
  return blocks.filter((block) => {
    // Search query filter
    if (filters.searchQuery) {
      const searchLower = filters.searchQuery.toLowerCase();
      const matchesSearch = 
        block.name.toLowerCase().includes(searchLower) ||
        block.description?.toLowerCase().includes(searchLower);
      
      if (!matchesSearch) return false;
    }

    // Status filter
    if (filters.statusFilter && filters.statusFilter !== "all") {
      if (block.status !== filters.statusFilter) return false;
    }

    // Floor filter
    if (filters.floorLevelFilter !== undefined) {
      if (block.floorLevel !== filters.floorLevelFilter) return false;
    }

    return true;
  });
}

export function sortBlocks(blocks: Block[], sortBy: keyof Block = "name", sortOrder: "asc" | "desc" = "asc"): Block[] {
  return [...blocks].sort((a, b) => {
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

export function groupBlocksByStatus(blocks: Block[]): Record<string, Block[]> {
  return blocks.reduce((acc, block) => {
    const status = block.status;
    if (!acc[status]) {
      acc[status] = [];
    }
    acc[status].push(block);
    return acc;
  }, {} as Record<string, Block[]>);
}

export function calculateBlockStats(blocks: Block[]) {
  const total = blocks.length;
  const active = blocks.filter(b => b.status === "active").length;
  const inactive = blocks.filter(b => b.status === "inactive").length;
  const maintenance = blocks.filter(b => b.status === "suspended").length;

  const totalUnits = blocks.reduce((acc, b) => acc + b.units.length, 0);
  const occupiedUnits = blocks.reduce((acc, b) => 
    acc + b.units.filter(unit => unit.status === "Occupied").length, 0);
  const occupancyRate = totalUnits > 0 ? (occupiedUnits / totalUnits) * 100 : 0;

  return {
    total,
    active,
    inactive,
    maintenance,
    construction: 0, // Not available in current Block type
    byType: {
      residential: 0, // Not available in current Block type
      commercial: 0,
      industrial: 0,
      mixedUse: 0,
    },
    occupancyRate,
    totalUnits,
    occupiedUnits,
  };
}

export function validateBlockData(data: Partial<Block>): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!data.name || data.name.trim().length === 0) {
    errors.push("Block name is required");
  }

  if (!data.propertyId) {
    errors.push("Property ID is required");
  }

  if (data.floorLevel !== undefined && data.floorLevel < 0) {
    errors.push("Floor level must be a positive number");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

export function formatBlockForDisplay(block: Block) {
  const totalUnits = block.units.length;
  const occupiedUnits = block.units.filter(unit => unit.status === "Occupied").length;
  const occupancyRate = totalUnits > 0 ? (occupiedUnits / totalUnits) * 100 : 0;

  return {
    displayName: block.name,
    displayStatus: block.status,
    displayFloorLevel: `Floor ${block.floorLevel}`,
    displayUnits: `${occupiedUnits}/${totalUnits} units`,
    displayOccupancyRate: `${occupancyRate.toFixed(1)}%`,
  };
} 