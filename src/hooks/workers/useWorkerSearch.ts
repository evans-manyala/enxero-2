import { useState, useCallback, useMemo, useRef } from 'react';

import { useWorkerStore } from '@/hooks/stores/useWorkerStore';
import { sortWorkers } from '@/utils/business/workerUtils';
import { WORKER_FILTER_OPTIONS, WORKER_SORT_FIELDS } from '@/constants/workers';

interface SearchHistoryItem {
  query: string;
  timestamp: Date;
  resultCount: number;
}

export const useWorkerSearch = () => {
  const {
    workers,
    sortBy,
    sortDirection,
    setFilters,
    clearFilters,
    setSortBy,
    getFilteredWorkers,
  } = useWorkerStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchHistory, setSearchHistory] = useState<SearchHistoryItem[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Advanced filters state
  const [advancedFilters, setAdvancedFilters] = useState({
    workerType: [] as string[],
    shift: [] as string[],
    status: [] as string[],
    location: [] as string[],
    hasExpiringDocuments: false,
    salaryRange: { min: 0, max: 1000000 },
    hireDateRange: { start: null as Date | null, end: null as Date | null },
  });

  // Search with debouncing
  const debouncedSearch = useCallback((query: string) => {
    // Clear any existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    
    // Set new timeout
    timeoutRef.current = setTimeout(() => {
      setSearchQuery(query);
      setIsSearching(true);
      
      // Simulate search delay
      setTimeout(() => {
        setIsSearching(false);
      }, 300);
    }, 300);
  }, []);

  // Perform search with current filters
  const performSearch = useCallback(() => {
    const currentFilters = {
      search: searchQuery,
      ...advancedFilters,
    };

    setFilters(currentFilters);
    
    // Add to search history
    const filteredResults = getFilteredWorkers();
    const historyItem: SearchHistoryItem = {
      query: searchQuery,
      timestamp: new Date(),
      resultCount: filteredResults.length,
    };

    setSearchHistory(prev => {
      const newHistory = [historyItem, ...prev.slice(0, 9)]; // Keep last 10 searches
      return newHistory;
    });
  }, [searchQuery, advancedFilters, setFilters, getFilteredWorkers]);

  // Get search results
  const searchResults = useMemo(() => {
    const filtered = getFilteredWorkers();
    return sortWorkers(filtered, sortBy, sortDirection);
  }, [getFilteredWorkers, sortBy, sortDirection]);

  // Update search query
  const updateSearchQuery = useCallback((query: string) => {
    debouncedSearch(query);
  }, [debouncedSearch]);

  // Update advanced filters
  const updateAdvancedFilters = useCallback((newFilters: Partial<typeof advancedFilters>) => {
    setAdvancedFilters(prev => ({ ...prev, ...newFilters }));
  }, []);

  // Clear all filters
  const clearAllFilters = useCallback(() => {
    setSearchQuery('');
    setAdvancedFilters({
      workerType: [],
      shift: [],
      status: [],
      location: [],
      hasExpiringDocuments: false,
      salaryRange: { min: 0, max: 1000000 },
      hireDateRange: { start: null, end: null },
    });
    clearFilters();
  }, [clearFilters]);

  // Get unique locations from workers
  const availableLocations = useMemo(() => {
    const locations = new Set(workers.map(w => w.location));
    return Array.from(locations).sort();
  }, [workers]);

  // Get search suggestions
  const getSearchSuggestions = useCallback((query: string) => {
    if (!query.trim()) return [];
    
    const suggestions = new Set<string>();
    const queryLower = query.toLowerCase();
    
    workers.forEach(worker => {
      if (worker.fullName.toLowerCase().includes(queryLower)) {
        suggestions.add(worker.fullName);
      }
      if (worker.email.toLowerCase().includes(queryLower)) {
        suggestions.add(worker.email);
      }
      if (worker.workerType.toLowerCase().includes(queryLower)) {
        suggestions.add(worker.workerType);
      }
      if (worker.location.toLowerCase().includes(queryLower)) {
        suggestions.add(worker.location);
      }
    });
    
    return Array.from(suggestions).slice(0, 5);
  }, [workers]);

  // Get recent searches
  const getRecentSearches = useCallback(() => {
    return searchHistory.slice(0, 5);
  }, [searchHistory]);

  // Quick filters
  const applyQuickFilter = useCallback((filterType: string, value: string) => {
    switch (filterType) {
      case 'workerType':
        setAdvancedFilters(prev => ({
          ...prev,
          workerType: prev.workerType.includes(value) 
            ? prev.workerType.filter(t => t !== value)
            : [...prev.workerType, value]
        }));
        break;
      case 'shift':
        setAdvancedFilters(prev => ({
          ...prev,
          shift: prev.shift.includes(value) 
            ? prev.shift.filter(s => s !== value)
            : [...prev.shift, value]
        }));
        break;
      case 'status':
        setAdvancedFilters(prev => ({
          ...prev,
          status: prev.status.includes(value) 
            ? prev.status.filter(s => s !== value)
            : [...prev.status, value]
        }));
        break;
      case 'location':
        setAdvancedFilters(prev => ({
          ...prev,
          location: prev.location.includes(value) 
            ? prev.location.filter(l => l !== value)
            : [...prev.location, value]
        }));
        break;
    }
  }, []);

  // Search statistics
  const searchStats = useMemo(() => {
    const total = workers.length;
    const filtered = searchResults.length;
    const appliedFilters = Object.values(advancedFilters).some(filter => 
      Array.isArray(filter) ? filter.length > 0 : filter
    );
    
    return {
      total,
      filtered,
      appliedFilters,
      searchQuery: searchQuery.trim(),
    };
  }, [workers.length, searchResults.length, advancedFilters, searchQuery]);

  return {
    // State
    searchQuery,
    searchResults,
    searchHistory,
    advancedFilters,
    isSearching,
    searchStats,
    
    // Available options
    availableLocations,
    filterOptions: WORKER_FILTER_OPTIONS,
    sortFields: WORKER_SORT_FIELDS,
    
    // Actions
    updateSearchQuery,
    updateAdvancedFilters,
    performSearch,
    clearAllFilters,
    applyQuickFilter,
    getSearchSuggestions,
    getRecentSearches,
    
    // Sort actions
    setSortBy,
    sortBy,
    sortDirection,
  };
}; 