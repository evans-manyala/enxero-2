"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { Label } from '@/components/ui/unified';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { 
  Filter, 
  X, 
  RefreshCw
} from 'lucide-react';

interface FilterOption {
  value: string;
  label: string;
}

interface FilterConfig {
  key: string;
  label: string;
  type: 'text' | 'select' | 'checkbox' | 'date' | 'dateRange';
  options?: FilterOption[];
  placeholder?: string;
}

interface FilterPanelProps {
  title?: string;
  description?: string;
  filters: FilterConfig[];
  onApply: (filters: Record<string, unknown>) => void;
  onClear: () => void;
  className?: string;
}

export function FilterPanel({
  title = "Filters",
  description = "Apply filters to narrow down results",
  filters,
  onApply,
  onClear,
  className
}: FilterPanelProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [filterValues, setFilterValues] = useState<Record<string, string | string[]>>({});
  const [activeFilters, setActiveFilters] = useState<Record<string, string | string[]>>({});

  const handleFilterChange = (key: string, value: string | string[]) => {
    setFilterValues(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleApply = () => {
    const nonEmptyFilters = Object.fromEntries(
      Object.entries(filterValues).filter(([, value]) => {
        if (Array.isArray(value)) return value.length > 0;
        if (typeof value === 'string') return value.trim() !== '';
        return value !== null && value !== undefined;
      })
    );
    
    setActiveFilters(nonEmptyFilters);
    onApply(nonEmptyFilters);
    setIsOpen(false);
  };

  const handleClear = () => {
    setFilterValues({});
    setActiveFilters({});
    onClear();
  };

  const removeFilter = (key: string) => {
    const newActiveFilters = { ...activeFilters };
    delete newActiveFilters[key];
    setActiveFilters(newActiveFilters);
    onApply(newActiveFilters);
  };

  const renderFilterInput = (filter: FilterConfig) => {
    switch (filter.type) {
      case 'text':
        return (
          <Input
            placeholder={filter.placeholder || `Enter ${filter.label.toLowerCase()}`}
            value={filterValues[filter.key] || ''}
            onChange={(e) => handleFilterChange(filter.key, e.target.value)}
          />
        );
      
      case 'select':
        return (
          <Select
            value={(filterValues[filter.key] as string) || ''}
            onValueChange={(value) => handleFilterChange(filter.key, value)}
          >
            <SelectTrigger>
              <SelectValue placeholder={filter.placeholder || `Select ${filter.label.toLowerCase()}`} />
            </SelectTrigger>
            <SelectContent>
              {filter.options?.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );
      
      case 'checkbox':
        return (
          <div className="space-y-2">
            {filter.options?.map((option) => (
              <div key={option.value} className="flex items-center space-x-2">
                <Checkbox
                  id={`${filter.key}-${option.value}`}
                  checked={(filterValues[filter.key] as string[])?.includes(option.value) || false}
                  onCheckedChange={(checked) => {
                    const currentValues = (filterValues[filter.key] as string[]) || [];
                    const newValues = checked
                      ? [...currentValues, option.value]
                      : currentValues.filter((v: string) => v !== option.value);
                    handleFilterChange(filter.key, newValues);
                  }}
                />
                <Label htmlFor={`${filter.key}-${option.value}`} className="text-sm">
                  {option.label}
                </Label>
              </div>
            ))}
          </div>
        );
      
      case 'date':
        return (
          <Input
            type="date"
            value={filterValues[filter.key] || ''}
            onChange={(e) => handleFilterChange(filter.key, e.target.value)}
          />
        );
      
      case 'dateRange':
        return (
          <div className="flex items-center space-x-2">
            <Input
              type="date"
              placeholder="Start date"
              value={filterValues[`${filter.key}Start`] || ''}
              onChange={(e) => handleFilterChange(`${filter.key}Start`, e.target.value)}
            />
            <span className="text-muted-foreground">to</span>
            <Input
              type="date"
              placeholder="End date"
              value={filterValues[`${filter.key}End`] || ''}
              onChange={(e) => handleFilterChange(`${filter.key}End`, e.target.value)}
            />
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className={className}>
      {/* Filter Toggle Button */}
      <Button
        variant="outline"
        onClick={() => setIsOpen(!isOpen)}
        className="mb-4"
      >
        <Filter className="h-4 w-4 mr-2" />
        {title}
        {Object.keys(activeFilters).length > 0 && (
          <Badge variant="secondary" className="ml-2">
            {Object.keys(activeFilters).length}
          </Badge>
        )}
      </Button>

      {/* Active Filters */}
      {Object.keys(activeFilters).length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {Object.entries(activeFilters).map(([key, value]) => {
            const filter = filters.find(f => f.key === key);
            const displayValue = Array.isArray(value) ? value.join(', ') : String(value);
            
            return (
              <Badge key={key} variant="secondary" className="flex items-center gap-1">
                {filter?.label}: {displayValue}
                <X
                  className="h-3 w-3 cursor-pointer"
                  onClick={() => removeFilter(key)}
                />
              </Badge>
            );
          })}
        </div>
      )}

      {/* Filter Panel */}
      {isOpen && (
        <Card className="mb-4">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              {title}
              <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)}>
                <X className="h-4 w-4" />
              </Button>
            </CardTitle>
            {description && <CardDescription>{description}</CardDescription>}
          </CardHeader>
          <CardContent className="space-y-4">
            {filters.map((filter) => (
              <div key={filter.key} className="space-y-2">
                <Label htmlFor={filter.key} className="text-sm font-medium">
                  {filter.label}
                </Label>
                {renderFilterInput(filter)}
              </div>
            ))}
            
            <div className="flex items-center justify-between pt-4">
              <Button variant="outline" onClick={handleClear}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Clear All
              </Button>
              <div className="flex items-center space-x-2">
                <Button variant="outline" onClick={() => setIsOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleApply}>
                  Apply Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
