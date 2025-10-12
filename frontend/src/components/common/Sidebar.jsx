import {
  Bell,
  CloudRain,
  LayoutDashboard,
  Package,
  Receipt,
  ScanSearch,
  Sprout,
  Store,
  TrendingUp,
  Truck,
  Users
} from 'lucide-react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  const navigation = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Crop Recommendations', href: '/crop-recommendations', icon: Sprout },
    { name: 'Disease Detection', href: '/disease-detection', icon: ScanSearch },
    { name: 'Price Predictions', href: '/price-predictions', icon: TrendingUp },
    { name: 'Weather Alerts', href: '/weather-alerts', icon: CloudRain },
    { name: 'Marketplace', href: '/marketplace', icon: Store },
    { name: 'Farmers', href: '/farmers', icon: Users },
    { name: 'Vendors', href: '/vendors', icon: Truck },
    { name: 'Crops', href: '/crops', icon: Package },
    { name: 'Transactions', href: '/transactions', icon: Receipt },
    { name: 'Notifications', href: '/notifications', icon: Bell },
  ];

  return (
    <div className="w-64 bg-white shadow-sm border-r border-gray-200 flex flex-col">
      {/* Logo */}
      <div className="flex items-center justify-center h-16 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <Sprout className="h-8 w-8 text-green-600" />
          <span className="text-xl font-bold text-gray-900">Gram</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.href}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-green-50 text-green-700 border-r-2 border-green-600'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`
              }
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;