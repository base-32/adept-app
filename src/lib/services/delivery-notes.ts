import apiClient from '../api';
import type { DeliveryNote, PaginatedResponse, ApiResponse } from '../../types';

export const deliveryNotesService = {
  getAll: async (params?: { sales_order_id?: number; search?: string; per_page?: number }) => {
    const { data } = await apiClient.get<PaginatedResponse<DeliveryNote>>('/delivery-notes', { params });
    return data;
  },

  getById: async (id: number) => {
    const { data } = await apiClient.get<ApiResponse<DeliveryNote>>(`/delivery-notes/${id}`);
    return data.data;
  },

  create: async (deliveryNoteData: Partial<DeliveryNote>) => {
    const { data } = await apiClient.post<ApiResponse<DeliveryNote>>('/delivery-notes', deliveryNoteData);
    return data.data;
  },

  update: async (id: number, deliveryNoteData: Partial<DeliveryNote>) => {
    const { data } = await apiClient.put<ApiResponse<DeliveryNote>>(`/delivery-notes/${id}`, deliveryNoteData);
    return data.data;
  },

  delete: async (id: number) => {
    await apiClient.delete(`/delivery-notes/${id}`);
  },
};
