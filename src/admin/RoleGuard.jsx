import { Link } from 'react-router-dom';
import { FiLock } from 'react-icons/fi';
import { useLandora } from '../context/useLandora';

export default function RoleGuard({ allowedRoles, children }) {
  const { currentUser } = useLandora();

  if (!currentUser || !allowedRoles.includes(currentUser.role)) {
    return (
      <div className="bg-white border border-[#E5E7EB] rounded-[10px] p-10 text-center max-w-lg mx-auto mt-10">
        <div className="w-12 h-12 rounded-[10px] bg-amber-50 text-amber-700 flex items-center justify-center mx-auto">
          <FiLock className="w-6 h-6" />
        </div>
        <h2 className="font-sans text-xl font-bold text-[#1F2421] mt-4">
          Restricted to Super Admin
        </h2>
        <p className="text-sm text-[#4A524D] mt-2">
          Your active simulated role (<strong>{currentUser?.role}</strong>) does not have
          permission to access this section. Switch to Super Admin from the profile menu to inspect
          this module.
        </p>
        <Link
          to="/admin"
          className="mt-6 inline-block px-5 py-2.5 rounded-[10px] bg-[#1B4332] text-white text-xs font-semibold"
        >
          Back to Overview
        </Link>
      </div>
    );
  }

  return children;
}
