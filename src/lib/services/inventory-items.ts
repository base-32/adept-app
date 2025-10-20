import apiClient from '../api';
import type { InventoryItem, PaginatedResponse, ApiResponse } from '../../types';

export const inventoryItemsService = {
  getAll: async (params?: { search?: string; per_page?: number }) => {
    const { data } = await apiClient.get<PaginatedResponse<InventoryItem>>('/inventory-items', { params });
    return data;
  },

  getById: async (id: number) => {
    const { data } = await apiClient.get<ApiResponse<InventoryItem>>(`/inventory-items/${id}`);
    return data.data;
  },

  create: async (itemData: Partial<InventoryItem>) => {
    const { data } = await apiClient.post<ApiResponse<InventoryItem>>('/inventory-items', itemData);
    return data.data;
  },

  update: async (id: number, itemData: Partial<InventoryItem>) => {
    const { data } = await apiClient.put<ApiResponse<InventoryItem>>(`/inventory-items/${id}`, itemData);
    return data.data;
  },

  delete: async (id: number) => {
    await apiClient.delete(`/inventory-items/${id}`);
  },
};
