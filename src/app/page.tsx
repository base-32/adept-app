import AppLayout from '@/components/layout/app-layout';
import {
  Building2,
  Users,
  Package,
  FileText,
  ShoppingCart,
  TrendingUp,
  Clock,
  CheckCircle
} from 'lucide-react';

export default function Home() {
  const stats = [
    {
      name: 'Active Sales Orders',
      value: '12',
      icon: ShoppingCart,
      change: '+2 from last month',
      changeType: 'positive',
    },
    {
      name: 'Pending Quotations',
      value: '8',
      icon: FileText,
      change: '+3 from last week',
      changeType: 'positive',
    },
    {
      name: 'Companies',
      value: '45',
      icon: Building2,
      change: '+5 this month',
      changeType: 'positive',
    },
    {
      name: 'Inventory Items',
      value: '234',
      icon: Package,
      change: '+12 this month',
      changeType: 'positive',
    },
  ];

  const recentActivity = [
    {
      id: 1,
      type: 'order',
      title: 'New Sales Order #SO-2025-001',
      description: 'Created for ABC Manufacturing',
      time: '2 hours ago',
      icon: ShoppingCart,
    },
    {
      id: 2,
      type: 'quotation',
      title: 'Quotation #QT-2025-045 Sent',
      description: 'Sent to XYZ Industries',
      time: '4 hours ago',
      icon: FileText,
    },
    {
      id: 3,
      type: 'company',
      title: 'New Company Added',
      description: 'Tech Solutions Ltd',
      time: '1 day ago',
      icon: Building2,
    },
    {
      id: 4,
      type: 'delivery',
      title: 'Delivery Note #DN-2025-012 Created',
      description: 'For Sales Order #SO-2025-001',
      time: '2 days ago',
      icon: CheckCircle,
    },
  ];

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-2 text-gray-600">
            Welcome to Adept Industrial Supplies Sales Management System
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.name}
                className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                    <p className="mt-2 text-3xl font-bold text-gray-900">{stat.value}</p>
                    <p className="mt-2 text-sm text-gray-500">{stat.change}</p>
                  </div>
                  <div className="ml-4">
                    <div className="p-3 bg-blue-100 rounded-lg">
                      <Icon className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Recent Activity and Quick Actions */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Recent Activity */}
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {recentActivity.map((activity) => {
                  const Icon = activity.icon;
                  return (
                    <div key={activity.id} className="flex items-start gap-4">
                      <div className="p-2 bg-gray-100 rounded-lg">
                        <Icon className="w-5 h-5 text-gray-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900">
                          {activity.title}
                        </p>
                        <p className="text-sm text-gray-500">{activity.description}</p>
                        <p className="mt-1 text-xs text-gray-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {activity.time}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-2 gap-4">
                <button className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors group">
                  <FileText className="w-8 h-8 text-gray-400 group-hover:text-blue-600" />
                  <span className="mt-2 text-sm font-medium text-gray-900">
                    New Quotation
                  </span>
                </button>
                <button className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors group">
                  <ShoppingCart className="w-8 h-8 text-gray-400 group-hover:text-blue-600" />
                  <span className="mt-2 text-sm font-medium text-gray-900">
                    New Sales Order
                  </span>
                </button>
                <button className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors group">
                  <Building2 className="w-8 h-8 text-gray-400 group-hover:text-blue-600" />
                  <span className="mt-2 text-sm font-medium text-gray-900">
                    Add Company
                  </span>
                </button>
                <button className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors group">
                  <Package className="w-8 h-8 text-gray-400 group-hover:text-blue-600" />
                  <span className="mt-2 text-sm font-medium text-gray-900">
                    Add Inventory Item
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Performance Overview */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">This Month Overview</h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-green-100 rounded-lg">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Sales</p>
                  <p className="text-xl font-bold text-gray-900">£124,500</p>
                  <p className="text-sm text-green-600">+15% from last month</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <FileText className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Quotations Sent</p>
                  <p className="text-xl font-bold text-gray-900">24</p>
                  <p className="text-sm text-blue-600">8 converted to orders</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Orders Completed</p>
                  <p className="text-xl font-bold text-gray-900">18</p>
                  <p className="text-sm text-purple-600">94% on-time delivery</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
