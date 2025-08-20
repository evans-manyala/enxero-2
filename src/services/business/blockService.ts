import { apiClient } from '../api/client';
import { Block, BlockFormData } from '@/types/business/block';

export class BlockService {
  // Get all blocks for a property
  async getPropertyBlocks(propertyId: string): Promise<{
    blocks: Block[];
    total: number;
  }> {
    const response = await apiClient.get<{
      blocks: Block[];
      total: number;
    }>(`/properties/${propertyId}/blocks`);
    return response.data;
  }

  // Get a specific block
  async getBlock(propertyId: string, blockId: string): Promise<Block> {
    const response = await apiClient.get<Block>(`/properties/${propertyId}/blocks/${blockId}`);
    return response.data;
  }

  // Create a new block
  async createBlock(propertyId: string, data: BlockFormData): Promise<Block> {
    const response = await apiClient.post<Block>(`/properties/${propertyId}/blocks`, data);
    return response.data;
  }

  // Update a block
  async updateBlock(propertyId: string, blockId: string, data: Partial<BlockFormData>): Promise<Block> {
    const response = await apiClient.put<Block>(`/properties/${propertyId}/blocks/${blockId}`, data);
    return response.data;
  }

  // Delete a block
  async deleteBlock(propertyId: string, blockId: string): Promise<void> {
    await apiClient.delete(`/properties/${propertyId}/blocks/${blockId}`);
  }

  // Get blocks by type
  async getBlocksByType(propertyId: string, type: Block["type"]): Promise<{
    blocks: Block[];
    total: number;
  }> {
    const response = await apiClient.get<{
      blocks: Block[];
      total: number;
    }>(`/properties/${propertyId}/blocks?type=${type}`);
    return response.data;
  }

  // Get blocks by status
  async getBlocksByStatus(propertyId: string, status: Block["status"]): Promise<{
    blocks: Block[];
    total: number;
  }> {
    const response = await apiClient.get<{
      blocks: Block[];
      total: number;
    }>(`/properties/${propertyId}/blocks?status=${status}`);
    return response.data;
  }

  // Search blocks
  async searchBlocks(propertyId: string, query: string): Promise<{
    blocks: Block[];
    total: number;
  }> {
    const response = await apiClient.get<{
      blocks: Block[];
      total: number;
    }>(`/properties/${propertyId}/blocks/search?q=${encodeURIComponent(query)}`);
    return response.data;
  }

  // Get block statistics
  async getBlockStats(propertyId: string): Promise<{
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
  }> {
    const response = await apiClient.get<{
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
    }>(`/properties/${propertyId}/blocks/stats`);
    return response.data;
  }
}

export const blockService = new BlockService(); 