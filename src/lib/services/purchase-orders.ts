import apiClient from '../api';
import type { PurchaseOrder, PaginatedResponse, ApiResponse } from '../../types';

export const purchaseOrdersService = {
  getAll: async (params?: { status?: string; supplier_id?: number; search?: string; per_page?: number }) => {
    const { data } = await apiClient.get<PaginatedResponse<PurchaseOrder>>('/purchase-orders', { params });
    return data;
  },

  getById: async (id: number) => {
    const { data } = await apiClient.get<ApiResponse<PurchaseOrder>>(`/purchase-orders/${id}`);
    return data.data;
  },

  create: async (orderData: Partial<PurchaseOrder>) => {
    const { data } = await apiClient.post<ApiResponse<PurchaseOrder>>('/purchase-orders', orderData);
    return data.data;
  },

  update: async (id: number, orderData: Partial<PurchaseOrder>) => {
    const { data } = await apiClient.put<ApiResponse<PurchaseOrder>>(`/purchase-orders/${id}`, orderData);
    return data.data;
  },

  delete: async (id: number) => {
    await apiClient.delete(`/purchase-orders/${id}`);
  },
};
