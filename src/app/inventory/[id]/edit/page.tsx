'use client';

import AppLayout from '@/components/layout/app-layout';
import { useRouter, useParams } from 'next/navigation';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { inventoryItemsService } from '@/lib/services';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, Save } from 'lucide-react';
import Link from 'next/link';
import { useEffect } from 'react';

const inventoryItemSchema = z.object({
  part_number: z.string().min(1, 'Part number is required'),
  description: z.string().min(1, 'Description is required'),
  sales_price: z.string().min(0, 'Sales price must be 0 or greater'),
});

type InventoryItemFormData = z.infer<typeof inventoryItemSchema>;

export default function EditInventoryItemPage() {
  const router = useRouter();
  const params = useParams();
  const itemId = parseInt(params.id as string);
  const queryClient = useQueryClient();

  const { data: item, isLoading } = useQuery({
    queryKey: ['inventory-items', itemId],
    queryFn: () => inventoryItemsService.getById(itemId),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<InventoryItemFormData>({
    resolver: zodResolver(inventoryItemSchema),
  });

  // Reset form when item data is loaded
  useEffect(() => {
    if (item) {
      reset({
        part_number: item.part_number,
        description: item.description,
        sales_price: item.sales_price,
      });
    }
  }, [item, reset]);

  const updateMutation = useMutation({
    mutationFn: (data: InventoryItemFormData) => inventoryItemsService.update(itemId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inventory-items'] });
      queryClient.invalidateQueries({ queryKey: ['inventory-items', itemId] });
      router.push('/inventory');
    },
  });

  const onSubmit = (data: InventoryItemFormData) => {
    updateMutation.mutate(data);
  };

  if (isLoading) {
    return (
      <AppLayout>
        <div className="p-12 text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-gray-200 border-t-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading inventory item...</p>
        </div>
      </AppLayout>
    );
  }

  if (!item) {
    return (
      <AppLayout>
        <div className="p-12 text-center">
          <p className="text-red-600">Inventory item not found</p>
          <Link
            href="/inventory"
            className="mt-4 inline-flex items-center gap-2 text-blue-600 hover:text-blue-700"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Inventory
          </Link>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="space-y-6 max-w-3xl">
        {/* Page Header */}
        <div className="flex items-center gap-4">
          <Link
            href="/inventory"
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Edit Inventory Item</h1>
            <p className="mt-2 text-gray-600">
              Update product information
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-lg shadow">
          <div className="p-6 space-y-6">
            {/* Part Number */}
            <div>
              <label htmlFor="part_number" className="block text-sm font-medium text-gray-700 mb-2">
                Part Number <span className="text-red-500">*</span>
              </label>
              <input
                {...register('part_number')}
                type="text"
                id="part_number"
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono ${
                  errors.part_number ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="e.g., PN-12345"
              />
              {errors.part_number && (
                <p className="mt-1 text-sm text-red-600">{errors.part_number.message}</p>
              )}
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                Description <span className="text-red-500">*</span>
              </label>
              <textarea
                {...register('description')}
                id="description"
                rows={3}
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  errors.description ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="Enter detailed description of the item"
              />
              {errors.description && (
                <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
              )}
            </div>

            {/* Sales Price */}
            <div>
              <label htmlFor="sales_price" className="block text-sm font-medium text-gray-700 mb-2">
                Sales Price (£) <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                  £
                </span>
                <input
                  {...register('sales_price')}
                  type="number"
                  step="0.01"
                  min="0"
                  id="sales_price"
                  className={`w-full pl-8 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.sales_price ? 'border-red-300' : 'border-gray-300'
                  }`}
                  placeholder="0.00"
                />
              </div>
              {errors.sales_price && (
                <p className="mt-1 text-sm text-red-600">{errors.sales_price.message}</p>
              )}
            </div>

            {/* Error Message */}
            {updateMutation.isError && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-600">
                  Error updating inventory item: {(updateMutation.error as Error).message}
                </p>
              </div>
            )}
          </div>

          {/* Form Actions */}
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 rounded-b-lg flex items-center justify-end gap-3">
            <Link
              href="/inventory"
              className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={updateMutation.isPending}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {updateMutation.isPending ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                  Updating...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  Update Item
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </AppLayout>
  );
}
