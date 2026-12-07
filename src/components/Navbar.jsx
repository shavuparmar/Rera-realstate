import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FiMenu, FiX, FiMap, FiShield, FiPhone } from 'react-icons/fi';
import BrandLogo from './BrandLogo';
import { useLandora } from '../context/useLandora';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/plots', label: 'All Plots' },
  { to: '/plot-layout', label: 'Master Layout' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [mobileOpenPath, setMobileOpenPath] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const { settings, currentUser } = useLandora();

  const mobileOpen = mobileOpenPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#E8DFD1] shadow-xs'
          : 'bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#E8DFD1]/70'
      }`}
    >
      {/* Top utility strip */}
      <div className="hidden lg:block bg-[#1B4332] text-[#F4EFE6] text-xs">
        <div className="max-w-7xl mx-auto px-6 py-1.5 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="tracking-wide text-[#E6D3A3] font-medium">
              RERA-Approved Land Parcels &amp; Master-Planned Corridors
            </span>
            <span className="text-white/40">|</span>
            <a
              href={`tel:${settings.primaryPhone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 hover:text-[#E6D3A3] transition-colors"
            >
              <FiPhone className="w-3 h-3 text-[#C5A059]" />
              {settings.primaryPhone}
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-white/75">Advisory Hours: Mon – Sun, 9:30 AM – 7:00 PM</span>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between gap-4">
        <BrandLogo variant="dark" />

        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-[10px] text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#1B4332]/8 text-[#1B4332] font-semibold'
                    : 'text-[#4A524D] hover:text-[#1F2421] hover:bg-[#F4EFE6]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5">
          <Link
            to="/plot-layout"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] border border-[#D9CEBC] bg-white text-[#1F2421] text-xs font-semibold hover:border-[#1B4332] hover:text-[#1B4332] transition-colors"
          >
            <FiMap className="w-3.5 h-3.5 text-[#9F7D38]" />
            Interactive Map
          </Link>
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#1B4332] text-white text-xs font-semibold hover:bg-[#143326] transition-colors"
          >
            <FiShield className="w-3.5 h-3.5 text-[#E6D3A3]" />
            {currentUser ? 'Dashboard' : 'Admin Portal'}
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() =>
            setMobileOpenPath((prev) => (prev === pathname ? null : pathname))
          }
          className="lg:hidden p-2 rounded-[10px] border border-[#E8DFD1] bg-white text-[#1F2421] hover:bg-[#F4EFE6]"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#E8DFD1] px-4 py-4 space-y-2 shadow-lg animate-fade-up">
          <nav className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-3.5 py-2.5 rounded-[10px] text-sm font-medium ${
                    isActive
                      ? 'bg-[#1B4332] text-white font-semibold'
                      : 'text-[#1F2421] hover:bg-[#F4EFE6]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="pt-3 border-t border-[#E8DFD1] grid grid-cols-2 gap-2.5">
            <Link
              to="/plot-layout"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-[10px] border border-[#D9CEBC] text-xs font-semibold text-[#1F2421]"
            >
              <FiMap className="w-3.5 h-3.5 text-[#9F7D38]" />
              Master Map
            </Link>
            <Link
              to="/admin"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-[10px] bg-[#1B4332] text-white text-xs font-semibold"
            >
              <FiShield className="w-3.5 h-3.5 text-[#E6D3A3]" />
              {currentUser ? 'Dashboard' : 'Admin Portal'}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
