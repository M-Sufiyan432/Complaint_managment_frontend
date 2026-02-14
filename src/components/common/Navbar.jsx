import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, FileText, User, Settings, Menu, X,LogOut } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { userData,logout } = useAuth();

  const navigationItems = [
    {
      name: 'Admin',
      path: '/Admindashboard',
      icon: Home,
      role : ['admin']
    },
    {
      name: 'Complaints',
      path: '/complaints',
      icon: FileText,
      role : ['user','admin']

    },
    {
      name: 'Profile',
      path: '/profile',
      icon: User,
      role : ['user','admin']

    },
    {
      name: 'Settings',
      path: '/settings',
      icon: Settings,
      role : ['user','admin']

    },{
      name : "logout",
      icon :LogOut,
      role : ['user','admin'],
      action : logout
    }
  ];
  // console.log("test User",user);
  
  const isActivePath = (path) => {
    return location.pathname === path;
  };
  const filteredNavigationItems = navigationItems.filter(item =>
  item.role.includes(userData?.role)
);
  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/dashboard" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">CMS</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
{filteredNavigationItems.map((item) => {
  const Icon = item.icon;

  // LOGOUT BUTTON
  if (item.action) {
    return (
      <button
        key="logout"
        onClick={item.action}
        className="flex items-center gap-2 px-4 py-2 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
      >
        <Icon className="w-5 h-5" />
        <span className="font-medium">Logout</span>
      </button>
    );
  }

  // NORMAL LINKS
  const isActive = isActivePath(item.path);

  return (
    <Link
      key={item.path}
      to={item.path}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
        isActive
          ? 'bg-blue-50 text-blue-600'
          : 'text-gray-600 hover:bg-gray-100'
      }`}
    >
      <Icon className="w-5 h-5" />
      <span className="font-medium">{item.name}</span>
    </Link>
  );
})}


          </div>

          {/* User Info (Desktop) */}
          <div className="hidden md:flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-medium text-gray-900">{userData?.name}</p>
              <p className="text-xs text-gray-500">{userData?.email}</p>
            </div>
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
              <span className="text-white font-semibold">
                {userData?.name?.charAt(0).toUpperCase()}
              </span>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-gray-600 hover:text-gray-900"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="space-y-1">
             {navigationItems.map((item) => {
  const Icon = item.icon;

  if (item.action) {
    return (
      <button
        key="logout"
        onClick={() => {
          setIsMobileMenuOpen(false);
          item.action();
        }}
        className="flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 w-full"
      >
        <Icon className="w-5 h-5" />
        <span className="font-medium">Logout</span>
      </button>
    );
  }

  return (
    <Link
      key={item.path}
      to={item.path}
      onClick={() => setIsMobileMenuOpen(false)}
      className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-100"
    >
      <Icon className="w-5 h-5" />
      <span className="font-medium">{item.name}</span>
    </Link>
  );
})}

            </div>

            {/* Mobile User Info */}
            <div className="mt-4 pt-4 border-t border-gray-200 px-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold">
                    {userData?.name?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{userData?.name}</p>
                  <p className="text-xs text-gray-500">{userData?.email}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};