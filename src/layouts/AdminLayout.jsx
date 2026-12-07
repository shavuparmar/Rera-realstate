import { useState, useRef, useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  FiBell,
  FiChevronDown,
  FiExternalLink,
  FiGrid,
  FiLayers,
  FiLogOut,
  FiMap,
  FiMenu,
  FiMessageSquare,
  FiSettings,
  FiShield,
  FiUsers,
  FiX,
  FiCheck,
} from 'react-icons/fi';
import { useLandora } from '../context/useLandora';
import { DEMO_ACCOUNTS } from '../data/users';
import BrandLogo from '../components/BrandLogo';
import AdminLogin from '../admin/AdminLogin';

const SIDEBAR_ITEMS = [
  {
    to: '/admin',
    label: 'Overview',
    icon: FiGrid,
    roles: ['Super Admin', 'Manager', 'Sales Executive'],
    end: true,
  },
  {
    to: '/admin/projects',
    label: 'Projects',
    icon: FiLayers,
    roles: ['Super Admin', 'Manager', 'Sales Executive'],
  },
  {
    to: '/admin/plots',
    label: 'Plot Inventory',
    icon: FiMap,
    roles: ['Super Admin', 'Manager', 'Sales Executive'],
  },
  {
    to: '/admin/enquiries',
    label: 'Enquiries & CRM',
    icon: FiMessageSquare,
    roles: ['Super Admin', 'Manager', 'Sales Executive'],
  },
  {
    to: '/admin/users',
    label: 'User Management',
    icon: FiUsers,
    roles: ['Super Admin'],
  },
  {
    to: '/admin/settings',
    label: 'System Settings',
    icon: FiSettings,
    roles: ['Super Admin'],
  },
];

const ROUTE_TITLES = {
  '/admin': 'Executive Overview',
  '/admin/projects': 'Project Management',
  '/admin/plots': 'Plot Inventory Management',
  '/admin/enquiries': 'Customer Enquiry & CRM',
  '/admin/users': 'Team & Role Management',
  '/admin/settings': 'Platform Settings',
};

export default function AdminLayout() {
  const {
    currentUser,
    logout,
    loginAsDemoRole,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
  } = useLandora();

  const [drawerOpenPath, setDrawerOpenPath] = useState(null);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const notifRef = useRef(null);
  const profileRef = useRef(null);

  const drawerOpen = drawerOpenPath === location.pathname;
  const setDrawerOpen = (open) =>
    setDrawerOpenPath(open ? location.pathname : null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!currentUser) {
    return <AdminLogin />;
  }

  const unreadCount = notifications.filter((n) => !n.read).length;
  const visibleNav = SIDEBAR_ITEMS.filter((item) =>
    item.roles.includes(currentUser.role)
  );
  const pageTitle = ROUTE_TITLES[location.pathname] || 'Dashboard';

  const handleRoleSwitch = (role) => {
    loginAsDemoRole(role);
    setProfileOpen(false);
    if (
      role !== 'Super Admin' &&
      (location.pathname === '/admin/users' || location.pathname === '/admin/settings')
    ) {
      navigate('/admin');
    }
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#142B21] text-[#F4EFE6]">
      <div className="px-5 py-5 border-b border-white/10 flex items-center justify-between">
        <BrandLogo variant="light" size="sm" to="/admin" />
        <button
          type="button"
          onClick={() => setDrawerOpen(false)}
          className="lg:hidden p-1.5 rounded-[10px] text-white/70 hover:text-white"
          aria-label="Close sidebar"
        >
          <FiX className="w-5 h-5" />
        </button>
      </div>

      {/* Role Badge */}
      <div className="px-5 py-4 border-b border-white/10">
        <div className="px-3 py-2 rounded-[10px] bg-white/8 border border-[#C5A059]/30">
          <div className="text-[10px] uppercase tracking-[0.2em] text-[#E6D3A3] font-semibold">
            Active Role Simulation
          </div>
          <div className="text-sm font-semibold text-white mt-0.5 flex items-center gap-1.5">
            <FiShield className="w-3.5 h-3.5 text-[#C5A059]" />
            {currentUser.role}
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {visibleNav.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-[10px] text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#C5A059] text-[#1F2421] font-semibold'
                    : 'text-[#D9CEBC] hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom Links */}
      <div className="p-4 border-t border-white/10 space-y-2">
        <Link
          to="/"
          className="flex items-center justify-between px-3.5 py-2.5 rounded-[10px] bg-white/8 hover:bg-white/15 text-xs font-semibold text-[#E6D3A3] transition-colors"
        >
          <span>View Public Website</span>
          <FiExternalLink className="w-3.5 h-3.5" />
        </Link>
        <button
          type="button"
          onClick={logout}
          className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-[10px] text-xs font-medium text-rose-300 hover:bg-rose-500/15 transition-colors cursor-pointer"
        >
          <FiLogOut className="w-3.5 h-3.5" />
          Sign Out of Console
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F3F4F2] text-[#1F2421] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-[70] lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] h-full z-10 shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Admin Header */}
        <header className="sticky top-0 z-40 bg-white border-b border-[#E5E7EB] px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden p-2 rounded-[10px] border border-[#E5E7EB] text-[#1F2421] hover:bg-[#F3F4F2]"
              aria-label="Open menu"
            >
              <FiMenu className="w-5 h-5" />
            </button>

            <div className="min-w-0">
              {/* Breadcrumb */}
              <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-[#66706A]">
                <Link to="/admin" className="hover:text-[#1B4332]">
                  Landora Admin
                </Link>
                <span>/</span>
                <span className="text-[#1F2421] font-medium truncate">{pageTitle}</span>
              </div>
              <h1 className="font-sans text-base sm:text-lg font-bold text-[#1F2421] truncate">
                {pageTitle}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Notification Dropdown */}
            <div className="relative" ref={notifRef}>
              <button
                type="button"
                onClick={() => setNotifOpen((o) => !o)}
                className="relative p-2.5 rounded-[10px] border border-[#E5E7EB] bg-[#FAF9F6] text-[#1F2421] hover:bg-[#F4EFE6] cursor-pointer"
                aria-label="Notifications"
              >
                <FiBell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-600 text-white text-[10px] font-bold flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white border border-[#E5E7EB] rounded-[10px] shadow-xl z-50 overflow-hidden animate-fade-up">
                  <div className="px-4 py-3 border-b border-[#E5E7EB] flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#1F2421]">
                      Activity Notifications
                    </span>
                    {unreadCount > 0 && (
                      <button
                        type="button"
                        onClick={markAllNotificationsRead}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B4332] hover:underline cursor-pointer"
                      >
                        <FiCheck className="w-3.5 h-3.5" />
                        Mark all read
                      </button>
                    )}
                  </div>
                  <div className="max-h-80 overflow-y-auto divide-y divide-[#F3F4F2]">
                    {notifications.length === 0 ? (
                      <div className="p-6 text-center text-xs text-[#66706A]">
                        No notifications right now.
                      </div>
                    ) : (
                      notifications.map((n) => (
                        <button
                          key={n.id}
                          type="button"
                          onClick={() => markNotificationRead(n.id)}
                          className={`w-full text-left px-4 py-3 hover:bg-[#FAF9F6] transition-colors cursor-pointer ${
                            !n.read ? 'bg-[#F3F8F5]' : 'bg-white'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-[#1F2421]">
                              {n.title}
                            </span>
                            <span className="text-[10px] text-[#66706A] shrink-0">
                              {n.time}
                            </span>
                          </div>
                          <p className="text-xs text-[#4A524D] mt-1 leading-snug">
                            {n.message}
                          </p>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Profile & Quick Role Switch Dropdown */}
            <div className="relative" ref={profileRef}>
              <button
                type="button"
                onClick={() => setProfileOpen((o) => !o)}
                className="inline-flex items-center gap-2.5 pl-2.5 pr-3 py-1.5 rounded-[10px] border border-[#E5E7EB] bg-[#FAF9F6] hover:bg-[#F4EFE6] cursor-pointer"
              >
                <div className="w-7 h-7 rounded-[8px] bg-[#1B4332] text-[#E6D3A3] text-xs font-bold flex items-center justify-center">
                  {currentUser.name
                    .split(' ')
                    .map((w) => w[0])
                    .slice(0, 2)
                    .join('')}
                </div>
                <div className="hidden sm:block text-left leading-tight">
                  <div className="text-xs font-semibold text-[#1F2421]">
                    {currentUser.name}
                  </div>
                  <div className="text-[10px] text-[#9F7D38] font-medium">
                    {currentUser.role}
                  </div>
                </div>
                <FiChevronDown className="w-3.5 h-3.5 text-[#66706A]" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white border border-[#E5E7EB] rounded-[10px] shadow-xl z-50 p-2 animate-fade-up">
                  <div className="px-3 py-2 border-b border-[#F3F4F2]">
                    <div className="text-xs font-semibold text-[#1F2421]">
                      {currentUser.name}
                    </div>
                    <div className="text-[11px] text-[#66706A] truncate">
                      {currentUser.email}
                    </div>
                  </div>

                  <div className="py-2 border-b border-[#F3F4F2]">
                    <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#66706A]">
                      Switch Demo Role
                    </div>
                    {DEMO_ACCOUNTS.map((acc) => (
                      <button
                        key={acc.role}
                        type="button"
                        onClick={() => handleRoleSwitch(acc.role)}
                        className={`w-full text-left px-3 py-1.5 rounded-[8px] text-xs flex items-center justify-between cursor-pointer ${
                          currentUser.role === acc.role
                            ? 'bg-[#F3F8F5] text-[#1B4332] font-semibold'
                            : 'text-[#4A524D] hover:bg-[#FAF9F6]'
                        }`}
                      >
                        <span>{acc.role}</span>
                        {currentUser.role === acc.role && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#1B4332]" />
                        )}
                      </button>
                    ))}
                  </div>

                  <div className="pt-1">
                    <Link
                      to="/"
                      className="block px-3 py-2 rounded-[8px] text-xs text-[#4A524D] hover:bg-[#FAF9F6]"
                    >
                      Public Website
                    </Link>
                    <button
                      type="button"
                      onClick={logout}
                      className="w-full text-left px-3 py-2 rounded-[8px] text-xs text-rose-600 font-medium hover:bg-rose-50 cursor-pointer"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
