import apiClient from '../api';
import type { Quotation, SalesOrder, PaginatedResponse, ApiResponse } from '../../types';

export const quotationsService = {
  getAll: async (params?: { status?: string; company_id?: number; search?: string; per_page?: number }) => {
    const { data } = await apiClient.get<PaginatedResponse<Quotation>>('/quotations', { params });
    return data;
  },

  getById: async (id: number) => {
    const { data } = await apiClient.get<ApiResponse<Quotation>>(`/quotations/${id}`);
    return data.data;
  },

  create: async (quotationData: Partial<Quotation>) => {
    const { data } = await apiClient.post<ApiResponse<Quotation>>('/quotations', quotationData);
    return data.data;
  },

  update: async (id: number, quotationData: Partial<Quotation>) => {
    const { data } = await apiClient.put<ApiResponse<Quotation>>(`/quotations/${id}`, quotationData);
    return data.data;
  },

  delete: async (id: number) => {
    await apiClient.delete(`/quotations/${id}`);
  },

  convertToSalesOrder: async (id: number) => {
    const { data } = await apiClient.post<ApiResponse<SalesOrder>>(`/quotations/${id}/convert`);
    return data.data;
  },
};
