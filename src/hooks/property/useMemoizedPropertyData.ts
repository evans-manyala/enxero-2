import { useMemo } from 'react';
import { Property, Unit } from '@/types/business';
import { getPropertyStats, calculateOccupancyRate } from '@/utils/business/propertyManagement';

export function useMemoizedPropertyData(property: Property | undefined) {
  const stats = useMemo(() => {
    if (!property) return null;
    return getPropertyStats(property);
  }, [property]);

  const occupancyRate = useMemo(() => {
    if (!property) return 0;
    return calculateOccupancyRate(property);
  }, [property]);

  const unitsByStatus = useMemo(() => {
    if (!property) return {};
    
    return property.blocks.reduce((acc, block) => {
      block.units.forEach(unit => {
        if (!acc[unit.status]) acc[unit.status] = [];
        acc[unit.status].push(unit);
      });
      return acc;
    }, {} as Record<string, Unit[]>);
  }, [property]);

  const blocksByStatus = useMemo(() => {
    if (!property) return {};
    
    return property.blocks.reduce((acc, block) => {
      if (!acc[block.status]) acc[block.status] = [];
      acc[block.status].push(block);
      return acc;
    }, {} as Record<string, typeof property.blocks>);
  }, [property]);

  const totalUnits = useMemo(() => {
    if (!property) return 0;
    return property.blocks.reduce((total, block) => total + block.units.length, 0);
  }, [property]);

  const occupiedUnits = useMemo(() => {
    if (!property) return 0;
    return property.blocks.reduce((total, block) => 
      total + block.units.filter(unit => unit.tenant).length, 0
    );
  }, [property]);

  const occupancyPercentage = useMemo(() => {
    if (totalUnits === 0) return 0;
    return Math.round((occupiedUnits / totalUnits) * 100);
  }, [occupiedUnits, totalUnits]);

  return {
    stats,
    occupancyRate,
    unitsByStatus,
    blocksByStatus,
    totalUnits,
    occupiedUnits,
    occupancyPercentage,
  };
} 