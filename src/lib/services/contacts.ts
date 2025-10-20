import apiClient from '../api';
import type { Contact, PaginatedResponse, ApiResponse } from '../../types';

export const contactsService = {
  getAll: async (params?: { company_id?: number; search?: string; per_page?: number }) => {
    const { data } = await apiClient.get<PaginatedResponse<Contact>>('/contacts', { params });
    return data;
  },

  getById: async (id: number) => {
    const { data } = await apiClient.get<ApiResponse<Contact>>(`/contacts/${id}`);
    return data.data;
  },

  create: async (contactData: Partial<Contact>) => {
    const { data } = await apiClient.post<ApiResponse<Contact>>('/contacts', contactData);
    return data.data;
  },

  update: async (id: number, contactData: Partial<Contact>) => {
    const { data } = await apiClient.put<ApiResponse<Contact>>(`/contacts/${id}`, contactData);
    return data.data;
  },

  delete: async (id: number) => {
    await apiClient.delete(`/contacts/${id}`);
  },
};
