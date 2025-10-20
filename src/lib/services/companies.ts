import apiClient from '../api';
import type { Company, PaginatedResponse, ApiResponse } from '../../types';

export const companiesService = {
  getAll: async (params?: { company_type?: string; search?: string; per_page?: number; include?: string }) => {
    const { data } = await apiClient.get<PaginatedResponse<Company>>('/companies', { params });
    return data;
  },

  getById: async (id: number, include?: string) => {
    const { data } = await apiClient.get<ApiResponse<Company>>(`/companies/${id}`, {
      params: include ? { include } : undefined,
    });
    return data.data;
  },

  create: async (companyData: Partial<Company>) => {
    const { data } = await apiClient.post<ApiResponse<Company>>('/companies', companyData);
    return data.data;
  },

  update: async (id: number, companyData: Partial<Company>) => {
    const { data } = await apiClient.put<ApiResponse<Company>>(`/companies/${id}`, companyData);
    return data.data;
  },

  delete: async (id: number) => {
    await apiClient.delete(`/companies/${id}`);
  },
};
