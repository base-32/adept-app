'use client';

import AppLayout from '@/components/layout/app-layout';
import { useRouter, useParams } from 'next/navigation';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { contactsService, companiesService } from '@/lib/services';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, Save } from 'lucide-react';
import Link from 'next/link';
import { useEffect } from 'react';

const contactSchema = z.object({
  company_id: z.number({ required_error: 'Company is required' }),
  name: z.string().min(1, 'Contact name is required'),
  email: z.string().email('Invalid email address').optional().or(z.literal('')),
  phone_mobile: z.string().optional(),
  phone_landline: z.string().optional(),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function EditContactPage() {
  const router = useRouter();
  const params = useParams();
  const contactId = parseInt(params.id as string);
  const queryClient = useQueryClient();

  const { data: contact, isLoading } = useQuery({
    queryKey: ['contacts', contactId],
    queryFn: () => contactsService.getById(contactId, 'company'),
  });

  const { data: companiesData } = useQuery({
    queryKey: ['companies', 'all'],
    queryFn: () => companiesService.getAll({ per_page: 100 }),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  // Reset form when contact data is loaded
  useEffect(() => {
    if (contact) {
      reset({
        company_id: contact.company_id,
        name: contact.name,
        email: contact.email || '',
        phone_mobile: contact.phone_mobile || '',
        phone_landline: contact.phone_landline || '',
      });
    }
  }, [contact, reset]);

  const updateMutation = useMutation({
    mutationFn: (data: ContactFormData) => contactsService.update(contactId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contacts'] });
      queryClient.invalidateQueries({ queryKey: ['contacts', contactId] });
      router.push('/contacts');
    },
  });

  const onSubmit = (data: ContactFormData) => {
    updateMutation.mutate(data);
  };

  if (isLoading) {
    return (
      <AppLayout>
        <div className="p-12 text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-gray-200 border-t-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading contact...</p>
        </div>
      </AppLayout>
    );
  }

  if (!contact) {
    return (
      <AppLayout>
        <div className="p-12 text-center">
          <p className="text-red-600">Contact not found</p>
          <Link
            href="/contacts"
            className="mt-4 inline-flex items-center gap-2 text-blue-600 hover:text-blue-700"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Contacts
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
            href="/contacts"
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Edit Contact</h1>
            <p className="mt-2 text-gray-600">
              Update contact information
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-lg shadow">
          <div className="p-6 space-y-6">
            {/* Company Selection */}
            <div>
              <label htmlFor="company_id" className="block text-sm font-medium text-gray-700 mb-2">
                Company <span className="text-red-500">*</span>
              </label>
              <select
                {...register('company_id', { valueAsNumber: true })}
                id="company_id"
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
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

            {/* Contact Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                Contact Name <span className="text-red-500">*</span>
              </label>
              <input
                {...register('name')}
                type="text"
                id="name"
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  errors.name ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="Enter contact name"
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                {...register('email')}
                type="email"
                id="email"
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  errors.email ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="contact@company.com"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
              )}
            </div>

            {/* Phone Numbers */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="phone_mobile" className="block text-sm font-medium text-gray-700 mb-2">
                  Mobile Phone
                </label>
                <input
                  {...register('phone_mobile')}
                  type="tel"
                  id="phone_mobile"
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.phone_mobile ? 'border-red-300' : 'border-gray-300'
                  }`}
                  placeholder="07xxx xxxxxx"
                />
                {errors.phone_mobile && (
                  <p className="mt-1 text-sm text-red-600">{errors.phone_mobile.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="phone_landline" className="block text-sm font-medium text-gray-700 mb-2">
                  Landline Phone
                </label>
                <input
                  {...register('phone_landline')}
                  type="tel"
                  id="phone_landline"
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.phone_landline ? 'border-red-300' : 'border-gray-300'
                  }`}
                  placeholder="01xxx xxxxxx"
                />
                {errors.phone_landline && (
                  <p className="mt-1 text-sm text-red-600">{errors.phone_landline.message}</p>
                )}
              </div>
            </div>

            {/* Error Message */}
            {updateMutation.isError && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-600">
                  Error updating contact: {(updateMutation.error as Error).message}
                </p>
              </div>
            )}
          </div>

          {/* Form Actions */}
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 rounded-b-lg flex items-center justify-end gap-3">
            <Link
              href="/contacts"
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
                  Update Contact
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </AppLayout>
  );
}
