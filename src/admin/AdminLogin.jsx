import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiKey, FiLock, FiMail, FiShield, FiUserCheck } from 'react-icons/fi';
import { useLandora } from '../context/useLandora';
import { DEMO_ACCOUNTS } from '../data/users';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import BrandLogo from '../components/BrandLogo';

export default function AdminLogin() {
  useDocumentTitle('Admin Portal Login');
  const navigate = useNavigate();
  const { loginWithCredentials, loginAsDemoRole } = useLandora();

  const [email, setEmail] = useState('admin@landora.demo');
  const [password, setPassword] = useState('Demo@123');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const result = loginWithCredentials(email, password);
    if (result.ok) {
      navigate('/admin');
    } else {
      setError(result.error);
    }
  };

  const handleQuickRole = (acc) => {
    setEmail(acc.email);
    setPassword(acc.password);
    loginAsDemoRole(acc.role);
    navigate('/admin');
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col lg:flex-row">
      {/* Left Brand Panel */}
      <div className="lg:w-5/12 bg-[#1B4332] text-white p-8 sm:p-12 flex flex-col justify-between">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#E6D3A3] hover:text-white mb-10"
          >
            <FiArrowLeft className="w-4 h-4" />
            Return to Public Website
          </Link>
          <BrandLogo variant="light" />
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold mt-8 leading-tight">
            Landora Executive &amp; CRM Management Console
          </h1>
          <p className="mt-3 text-sm text-[#D9CEBC] leading-relaxed max-w-md">
            Manage master-planned developments, real-time plot availability, customer leads, and
            role-based advisory workflows in a unified frontend interface.
          </p>
        </div>

        <div className="mt-10 p-4 rounded-[10px] bg-white/10 border border-[#C5A059]/30 text-xs text-[#E8DFD1] space-y-1.5">
          <div className="flex items-center gap-2 font-semibold text-[#E6D3A3]">
            <FiShield className="w-4 h-4" />
            Frontend Simulation Notice
          </div>
          <p className="leading-relaxed text-white/80">
            This portal is a visual and functional role-access demonstration powered by React
            Context and static JavaScript datasets. No external backend or authentication server is
            connected.
          </p>
        </div>
      </div>

      {/* Right Login & Role Picker */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <div className="max-w-lg w-full space-y-8">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9F7D38]">
              Role-Based Demonstration
            </span>
            <h2 className="font-serif text-3xl font-semibold text-[#1F2421] mt-1">
              Sign In to Admin Dashboard
            </h2>
            <p className="text-sm text-[#4A524D] mt-1">
              Enter demo credentials below or choose a preset role for instant access.
            </p>
          </div>

          {/* One-click Role Selector */}
          <div className="space-y-2.5">
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#66706A]">
              Instant Role Switcher (Password: Demo@123)
            </span>
            <div className="grid grid-cols-1 gap-2.5">
              {DEMO_ACCOUNTS.map((acc) => (
                <button
                  key={acc.role}
                  type="button"
                  onClick={() => handleQuickRole(acc)}
                  className="text-left p-3.5 rounded-[10px] bg-white border border-[#E8DFD1] hover:border-[#1B4332] hover:bg-[#F3F8F5] transition-all flex items-start justify-between gap-3 group cursor-pointer"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <FiUserCheck className="w-4 h-4 text-[#1B4332]" />
                      <span className="font-semibold text-sm text-[#1F2421] group-hover:text-[#1B4332]">
                        {acc.role}
                      </span>
                      <span className="text-xs font-mono text-[#66706A]">({acc.email})</span>
                    </div>
                    <p className="text-xs text-[#4A524D] mt-1">{acc.description}</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-[10px] bg-[#1B4332] text-white text-[11px] font-semibold shrink-0">
                    Enter
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Standard Credential Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-white border border-[#E8DFD1] rounded-[10px] p-6 space-y-4 shadow-xs"
          >
            {error && (
              <div className="p-3 rounded-[10px] bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
                {error}
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A524D] mb-1.5">
                Demo Email
              </label>
              <div className="relative">
                <FiMail className="w-4 h-4 text-[#66706A] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 text-sm rounded-[10px] border border-[#D9CEBC] bg-[#FAF9F6] focus:outline-none focus:border-[#1B4332]"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A524D] mb-1.5">
                Password
              </label>
              <div className="relative">
                <FiLock className="w-4 h-4 text-[#66706A] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 text-sm rounded-[10px] border border-[#D9CEBC] bg-[#FAF9F6] focus:outline-none focus:border-[#1B4332]"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-[10px] bg-[#1B4332] text-white text-sm font-semibold hover:bg-[#143326] transition-colors cursor-pointer"
            >
              <FiKey className="w-4 h-4 text-[#E6D3A3]" />
              Sign In to Console
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
