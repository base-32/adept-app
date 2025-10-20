import apiClient from '../api';
import type { SalesOrder, SalesOrderLine, PaginatedResponse, ApiResponse } from '../../types';

export const salesOrdersService = {
  getAll: async (params?: { status?: string; company_id?: number; search?: string; per_page?: number }) => {
    const { data } = await apiClient.get<PaginatedResponse<SalesOrder>>('/sales-orders', { params });
    return data;
  },

  getById: async (id: number) => {
    const { data } = await apiClient.get<ApiResponse<SalesOrder>>(`/sales-orders/${id}`);
    return data.data;
  },

  create: async (orderData: Partial<SalesOrder>) => {
    const { data } = await apiClient.post<ApiResponse<SalesOrder>>('/sales-orders', orderData);
    return data.data;
  },

  update: async (id: number, orderData: Partial<SalesOrder>) => {
    const { data } = await apiClient.put<ApiResponse<SalesOrder>>(`/sales-orders/${id}`, orderData);
    return data.data;
  },

  delete: async (id: number) => {
    await apiClient.delete(`/sales-orders/${id}`);
  },

  updateLineStatus: async (orderId: number, lineId: number, status: SalesOrderLine['status']) => {
    const { data } = await apiClient.patch<ApiResponse<SalesOrderLine>>(
      `/sales-orders/${orderId}/lines/${lineId}/status`,
      { status }
    );
    return data.data;
  },
};
