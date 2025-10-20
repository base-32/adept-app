'use client';

import AppLayout from '@/components/layout/app-layout';
import { useRouter } from 'next/navigation';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { quotationsService, companiesService, contactsService, inventoryItemsService } from '@/lib/services';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, Save, Plus, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const quotationLineSchema = z.object({
  inventory_item_id: z.number().nullable().optional(),
  part_number: z.string().min(1, 'Part number is required'),
  description: z.string().min(1, 'Description is required'),
  quantity: z.string().min(0.01, 'Quantity must be greater than 0'),
  price_each: z.string().min(0, 'Price must be 0 or greater'),
});

const quotationSchema = z.object({
  quotation_number: z.string().min(1, 'Quotation number is required'),
  date: z.string().min(1, 'Date is required'),
  company_id: z.number({ required_error: 'Company is required' }),
  contact_id: z.number().nullable().optional(),
  status: z.enum(['draft', 'sent', 'converted', 'cancelled']),
  notes: z.string().optional(),
  quotation_lines: z.array(quotationLineSchema).min(1, 'At least one line item is required'),
});

type QuotationFormData = z.infer<typeof quotationSchema>;

export default function NewQuotationPage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [selectedCompanyId, setSelectedCompanyId] = useState<number | null>(null);

  const { data: companiesData } = useQuery({
    queryKey: ['companies', 'customers'],
    queryFn: () => companiesService.getAll({ company_type: 'customer', per_page: 100 }),
  });

  const { data: contactsData } = useQuery({
    queryKey: ['contacts', 'by-company', selectedCompanyId],
    queryFn: () => contactsService.getAll({ company_id: selectedCompanyId!, per_page: 100 }),
    enabled: !!selectedCompanyId,
  });

  const { data: inventoryData } = useQuery({
    queryKey: ['inventory-items', 'all'],
    queryFn: () => inventoryItemsService.getAll({ per_page: 500 }),
  });

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors },
  } = useForm<QuotationFormData>({
    resolver: zodResolver(quotationSchema),
    defaultValues: {
      quotation_number: `QT-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 10000)).padStart(4, '0')}`,
      date: new Date().toISOString().split('T')[0],
      status: 'draft',
      quotation_lines: [
        { part_number: '', description: '', quantity: '1', price_each: '0.00' },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'quotation_lines',
  });

  const watchCompanyId = watch('company_id');
  const watchLines = watch('quotation_lines');

  useEffect(() => {
    if (watchCompanyId) {
      setSelectedCompanyId(Number(watchCompanyId));
    }
  }, [watchCompanyId]);

  const calculateGrandTotal = () => {
    return watchLines.reduce((total, line) => {
      const qty = parseFloat(line.quantity || '0');
      const price = parseFloat(line.price_each || '0');
      return total + (qty * price);
    }, 0);
  };

  const handleInventorySelect = (index: number, itemId: string) => {
    if (!itemId) return;
    const item = inventoryData?.data.find(i => i.id === parseInt(itemId));
    if (item) {
      setValue(`quotation_lines.${index}.inventory_item_id`, item.id);
      setValue(`quotation_lines.${index}.part_number`, item.part_number);
      setValue(`quotation_lines.${index}.description`, item.description);
      setValue(`quotation_lines.${index}.price_each`, item.sales_price);
    }
  };

  const createMutation = useMutation({
    mutationFn: (data: QuotationFormData) => {
      const grandTotal = calculateGrandTotal().toFixed(2);
      return quotationsService.create({ ...data, grand_total: grandTotal });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['quotations'] });
      router.push('/quotations');
    },
  });

  const onSubmit = (data: QuotationFormData) => {
    createMutation.mutate(data);
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center gap-4">
          <Link
            href="/quotations"
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">New Quotation</h1>
            <p className="mt-2 text-gray-600">Create a new customer quotation</p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Header Information */}
          <div className="bg-white rounded-lg shadow p-6 space-y-6">
            <h2 className="text-lg font-semibold text-gray-900">Quotation Details</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label htmlFor="quotation_number" className="block text-sm font-medium text-gray-700 mb-2">
                  Quotation Number <span className="text-red-500">*</span>
                </label>
                <input
                  {...register('quotation_number')}
                  type="text"
                  id="quotation_number"
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono ${
                    errors.quotation_number ? 'border-red-300' : 'border-gray-300'
                  }`}
                />
                {errors.quotation_number && (
                  <p className="mt-1 text-sm text-red-600">{errors.quotation_number.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
                  Date <span className="text-red-500">*</span>
                </label>
                <input
                  {...register('date')}
                  type="date"
                  id="date"
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.date ? 'border-red-300' : 'border-gray-300'
                  }`}
                />
                {errors.date && (
                  <p className="mt-1 text-sm text-red-600">{errors.date.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-2">
                  Status <span className="text-red-500">*</span>
                </label>
                <select
                  {...register('status')}
                  id="status"
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.status ? 'border-red-300' : 'border-gray-300'
                  }`}
                >
                  <option value="draft">Draft</option>
                  <option value="sent">Sent</option>
                  <option value="converted">Converted</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="company_id" className="block text-sm font-medium text-gray-700 mb-2">
                  Company <span className="text-red-500">*</span>
                </label>
                <select
                  {...register('company_id', { valueAsNumber: true })}
                  id="company_id"
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.company_id ? 'border-red-300' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select a company</option>
                  {companiesData?.data.map((company) => (
                    <option key={company.id} value={company.id}>
                      {company.name}
                    </option>
                  ))}
                </select>
                {errors.company_id && (
                  <p className="mt-1 text-sm text-red-600">{errors.company_id.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="contact_id" className="block text-sm font-medium text-gray-700 mb-2">
                  Contact
                </label>
                <select
                  {...register('contact_id', {
                    setValueAs: (v) => v === '' ? null : parseInt(v)
                  })}
                  id="contact_id"
                  disabled={!selectedCompanyId}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                >
                  <option value="">Select a contact (optional)</option>
                  {contactsData?.data.map((contact) => (
                    <option key={contact.id} value={contact.id}>
                      {contact.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-2">
                Notes
              </label>
              <textarea
                {...register('notes')}
                id="notes"
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Add any additional notes..."
              />
            </div>
          </div>

          {/* Line Items */}
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Line Items</h2>
              <button
                type="button"
                onClick={() => append({ part_number: '', description: '', quantity: '1', price_each: '0.00' })}
                className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                <Plus className="w-4 h-4" />
                Add Line
              </button>
            </div>

            <div className="p-6">
              <div className="space-y-4">
                {fields.map((field, index) => {
                  const lineQty = parseFloat(watchLines[index]?.quantity || '0');
                  const linePrice = parseFloat(watchLines[index]?.price_each || '0');
                  const lineTotal = lineQty * linePrice;

                  return (
                    <div key={field.id} className="p-4 border border-gray-200 rounded-lg space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-medium text-gray-700">Line {index + 1}</h3>
                        {fields.length > 1 && (
                          <button
                            type="button"
                            onClick={() => remove(index)}
                            className="text-red-600 hover:text-red-900 p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                        <div className="md:col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Select from Inventory
                          </label>
                          <select
                            onChange={(e) => handleInventorySelect(index, e.target.value)}
                            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <option value="">Manual entry</option>
                            {inventoryData?.data.map((item) => (
                              <option key={item.id} value={item.id}>
                                {item.part_number} - {item.description}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Part Number *
                          </label>
                          <input
                            {...register(`quotation_lines.${index}.part_number`)}
                            type="text"
                            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg font-mono"
                          />
                        </div>

                        <div className="md:col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Description *
                          </label>
                          <input
                            {...register(`quotation_lines.${index}.description`)}
                            type="text"
                            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Quantity *
                          </label>
                          <input
                            {...register(`quotation_lines.${index}.quantity`)}
                            type="number"
                            step="0.01"
                            min="0"
                            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Price Each (£) *
                          </label>
                          <input
                            {...register(`quotation_lines.${index}.price_each`)}
                            type="number"
                            step="0.01"
                            min="0"
                            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg"
                          />
                        </div>

                        <div className="md:col-span-4"></div>

                        <div className="text-right">
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Line Total
                          </label>
                          <div className="text-lg font-semibold text-gray-900">
                            £{lineTotal.toFixed(2)}
                          </div>
                        </div>
                      </div>

                      {errors.quotation_lines?.[index] && (
                        <div className="text-sm text-red-600">
                          Please fill in all required fields for this line item
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {errors.quotation_lines && !Array.isArray(errors.quotation_lines) && (
                <p className="mt-4 text-sm text-red-600">{errors.quotation_lines.message}</p>
              )}

              {/* Grand Total */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex items-center justify-end">
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Grand Total</p>
                    <p className="text-2xl font-bold text-gray-900">
                      £{calculateGrandTotal().toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Error Message */}
          {createMutation.isError && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-sm text-red-600">
                Error creating quotation: {(createMutation.error as Error).message}
              </p>
            </div>
          )}

          {/* Form Actions */}
          <div className="bg-white rounded-lg shadow px-6 py-4 flex items-center justify-end gap-3">
            <Link
              href="/quotations"
              className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={createMutation.isPending}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              {createMutation.isPending ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                  Creating...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  Create Quotation
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </AppLayout>
  );
}
