'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Building2,
  Users,
  Package,
  FileText,
  ShoppingCart,
  Truck,
  ShoppingBag,
  Home
} from 'lucide-react';

const navigationItems = [
  { name: 'Dashboard', href: '/', icon: Home },
  { name: 'Companies', href: '/companies', icon: Building2 },
  { name: 'Contacts', href: '/contacts', icon: Users },
  { name: 'Inventory', href: '/inventory', icon: Package },
  { name: 'Quotations', href: '/quotations', icon: FileText },
  { name: 'Sales Orders', href: '/sales-orders', icon: ShoppingCart },
  { name: 'Delivery Notes', href: '/delivery-notes', icon: Truck },
  { name: 'Purchase Orders', href: '/purchase-orders', icon: ShoppingBag },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen flex flex-col">
      {/* Company Logo/Name */}
      <div className="p-6 border-b border-gray-800">
        <h1 className="text-xl font-bold">Adept Industrial</h1>
        <p className="text-sm text-gray-400 mt-1">Sales Management</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-1">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-800">
        <p className="text-xs text-gray-500">
          Adept Industrial Supplies
          <br />
          Stapeley House, London Road
          <br />
          Nantwich, CW5 7JW
        </p>
      </div>
    </aside>
  );
}
