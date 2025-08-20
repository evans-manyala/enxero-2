import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { Block } from '@/types/business/property';

interface BlockStore {
  // State
  blocks: Block[];
  currentBlock: Block | null;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  getPropertyBlocks: (propertyId: string) => Block[];
  setPropertyBlocks: (propertyId: string, blocks: Block[]) => void;
  addPropertyBlock: (propertyId: string, block: Block) => void;
  updatePropertyBlock: (propertyId: string, blockId: string, updates: Partial<Block>) => void;
  deletePropertyBlock: (propertyId: string, blockId: string) => void;
  getBlocksByType: (type: string) => Block[];
  getBlocksByStatus: (status: string) => Block[];
  searchBlocks: (query: string) => Block[];
  getBlockStats: () => {
    total: number;
    active: number;
    inactive: number;
    maintenance: number;
    construction: number;
    byType: {
      residential: number;
      commercial: number;
      industrial: number;
      mixedUse: number;
    };
    occupancyRate: number;
    totalUnits: number;
    occupiedUnits: number;
  };
  
  // Loading states
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setCurrentBlock: (block: Block | null) => void;
}

export const useBlockStore = create<BlockStore>()(
  devtools(
    persist(
      (set, get) => ({
        // Initial state
        blocks: [],
        currentBlock: null,
        isLoading: false,
        error: null,
        
        // Actions
        getPropertyBlocks: (propertyId: string) => {
          return get().blocks.filter(block => block.propertyId === propertyId);
        },
        
        setPropertyBlocks: (propertyId: string, blocks: Block[]) => {
          const existingBlocks = get().blocks.filter(block => block.propertyId !== propertyId);
          set({ blocks: [...existingBlocks, ...blocks] });
        },
        
        addPropertyBlock: (propertyId: string, block: Block) => {
          set(state => ({ blocks: [...state.blocks, block] }));
        },
        
        updatePropertyBlock: (propertyId: string, blockId: string, updates: Partial<Block>) => {
          set(state => ({
            blocks: state.blocks.map(block => 
              block.id === blockId ? { ...block, ...updates } : block
            )
          }));
        },
        
        deletePropertyBlock: (propertyId: string, blockId: string) => {
          set(state => ({
            blocks: state.blocks.filter(block => block.id !== blockId)
          }));
        },
        
        getBlocksByType: (type: string) => {
          return get().blocks.filter(block => block.type === type);
        },
        
        getBlocksByStatus: (status: string) => {
          return get().blocks.filter(block => block.status === status);
        },
        
        searchBlocks: (query: string) => {
          const blocks = get().blocks;
          return blocks.filter(block => 
            block.name.toLowerCase().includes(query.toLowerCase()) ||
            block.description?.toLowerCase().includes(query.toLowerCase())
          );
        },
        
        getBlockStats: () => {
          const blocks = get().blocks;
          const total = blocks.length;
          const active = blocks.filter(b => b.status === 'active').length;
          const inactive = blocks.filter(b => b.status === 'inactive').length;
          const maintenance = blocks.filter(b => b.status === 'suspended').length;
          const construction = blocks.filter(b => b.status === 'pending').length;
          
          const byType = {
            residential: blocks.filter(b => b.type === 'Residential').length,
            commercial: blocks.filter(b => b.type === 'Commercial').length,
            industrial: blocks.filter(b => b.type === 'Industrial').length,
            mixedUse: blocks.filter(b => b.type === 'Mixed Use').length,
          };
          
          const totalUnits = blocks.reduce((sum, block) => sum + (block.units?.length || 0), 0);
          const occupiedUnits = blocks.reduce((sum, block) => 
            sum + (block.units?.filter(unit => unit.status === 'Occupied').length || 0), 0
          );
          
          return {
            total,
            active,
            inactive,
            maintenance,
            construction,
            byType,
            occupancyRate: totalUnits > 0 ? (occupiedUnits / totalUnits) * 100 : 0,
            totalUnits,
            occupiedUnits,
          };
        },
        
        setLoading: (loading: boolean) => set({ isLoading: loading }),
        setError: (error: string | null) => set({ error }),
        setCurrentBlock: (block: Block | null) => set({ currentBlock: block }),
      }),
      {
        name: 'block-store',
      }
    )
  )
);
