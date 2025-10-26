import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Briefcase, 
  User, 
  BarChart3, 
  LogOut, 
  Plus,
  X
} from 'lucide-react';

const Sidebar = ({ isOpen, onClose, onLogout, currentPath }) => {
  const navigate = useNavigate();

  const menuItems = [
    {
      name: 'Job Posting Form',
      href: '/dashboard',
      icon: Plus,
      current: currentPath === '/dashboard'
    },
    {
      name: 'Job Posted',
      href: '/dashboard/jobs',
      icon: Briefcase,
      current: currentPath === '/dashboard/jobs'
    },
    {
      name: 'Profile',
      href: '/dashboard/profile',
      icon: User,
      current: currentPath === '/dashboard/profile'
    },
    {
      name: 'Customer Analysis',
      href: '/dashboard/analysis',
      icon: BarChart3,
      current: currentPath === '/dashboard/analysis'
    }
  ];

  const handleLogout = () => {
    onLogout();
  };

  return (
    <>
      {/* Mobile sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out lg:hidden ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Job Portal</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="mt-5 px-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                to={item.href}
                onClick={onClose}
                className={`sidebar-link ${item.current ? 'active' : ''}`}
              >
                <Icon className="h-5 w-5 mr-3" />
                {item.name}
              </Link>
            );
          })}
          <button
            onClick={handleLogout}
            className="w-full flex items-center px-4 py-3 text-gray-700 hover:bg-gray-100 hover:text-red-600 transition-colors duration-200 rounded-lg"
          >
            <LogOut className="h-5 w-5 mr-3" />
            Logout
          </button>
        </nav>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col">
        <div className="flex flex-col flex-grow bg-white shadow-lg">
          <div className="flex items-center h-16 px-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Job Portal</h2>
          </div>
          <nav className="mt-5 flex-1 px-2 pb-4 space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`sidebar-link ${item.current ? 'active' : ''}`}
                >
                  <Icon className="h-5 w-5 mr-3" />
                  {item.name}
                </Link>
              );
            })}
            <button
              onClick={handleLogout}
              className="w-full flex items-center px-4 py-3 text-gray-700 hover:bg-gray-100 hover:text-red-600 transition-colors duration-200 rounded-lg"
            >
              <LogOut className="h-5 w-5 mr-3" />
              Logout
            </button>
          </nav>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
