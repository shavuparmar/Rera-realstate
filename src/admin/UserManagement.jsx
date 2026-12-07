import { useState } from 'react';
import { FiEdit2, FiPlus, FiTrash2, FiUserCheck, FiX } from 'react-icons/fi';
import { useLandora } from '../context/useLandora';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import ConfirmModal from '../components/ConfirmModal';

const EMPTY_USER = {
  name: '',
  email: '',
  phone: '',
  role: 'Sales Executive',
  department: 'Residential Advisory',
  status: 'Active',
};

export default function UserManagement() {
  useDocumentTitle('User & Role Management');
  const { currentUser, users, addUser, updateUser, toggleUserStatus, deleteUser } =
    useLandora();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formState, setFormState] = useState(EMPTY_USER);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const openAdd = () => {
    setEditingUser(null);
    setFormState(EMPTY_USER);
    setModalOpen(true);
  };

  const openEdit = (user) => {
    setEditingUser(user);
    setFormState({
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      department: user.department || '',
      status: user.status,
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingUser) {
      updateUser(editingUser.id, formState);
    } else {
      addUser(formState);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-5">
      <div className="bg-white border border-[#E5E7EB] rounded-[10px] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-sans text-base font-bold text-[#1F2421]">
            Team Members &amp; Role Access ({users.length})
          </h2>
          <p className="text-xs text-[#66706A]">
            Super Admin controls: add team members, assign roles, or activate/deactivate accounts.
          </p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] bg-[#1B4332] text-white text-xs font-semibold hover:bg-[#143326] cursor-pointer"
        >
          <FiPlus className="w-4 h-4" />
          Add Team User
        </button>
      </div>

      <div className="bg-white border border-[#E5E7EB] rounded-[10px] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-[#FAF9F6] border-b border-[#E5E7EB] text-[#66706A] uppercase tracking-wider text-[10px]">
                <th className="py-3.5 px-4 font-semibold">Team Member</th>
                <th className="py-3.5 px-4 font-semibold">Contact</th>
                <th className="py-3.5 px-4 font-semibold">Role</th>
                <th className="py-3.5 px-4 font-semibold">Status</th>
                <th className="py-3.5 px-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F4F2]">
              {users.map((u) => {
                const isSelf = currentUser?.id === u.id;
                return (
                  <tr key={u.id} className="hover:bg-[#FAF9F6]/70">
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-[#1F2421] flex items-center gap-2">
                        {u.name}
                        {isSelf && (
                          <span className="px-2 py-0.5 rounded-[6px] bg-[#E7F0EC] text-[#1B4332] text-[10px] font-bold">
                            You
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-[#66706A]">{u.department}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="text-[#1F2421]">{u.email}</div>
                      <div className="text-[11px] text-[#66706A]">{u.phone}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <select
                        value={u.role}
                        onChange={(e) => updateUser(u.id, { role: e.target.value })}
                        disabled={isSelf}
                        className="px-2.5 py-1.5 rounded-[8px] border border-[#D9CEBC] bg-white text-xs font-medium disabled:opacity-60"
                      >
                        <option value="Super Admin">Super Admin</option>
                        <option value="Manager">Manager</option>
                        <option value="Sales Executive">Sales Executive</option>
                      </select>
                    </td>
                    <td className="py-3.5 px-4">
                      <button
                        type="button"
                        onClick={() => !isSelf && toggleUserStatus(u.id)}
                        disabled={isSelf}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[10px] text-xs font-semibold border cursor-pointer disabled:cursor-not-allowed ${
                          u.status === 'Active'
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                            : 'bg-stone-100 text-stone-600 border-stone-300'
                        }`}
                      >
                        <FiUserCheck className="w-3 h-3" />
                        {u.status}
                      </button>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEdit(u)}
                          className="p-2 rounded-[8px] border border-[#E5E7EB] text-[#4A524D] hover:text-[#1B4332] cursor-pointer"
                          title="Edit User"
                        >
                          <FiEdit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(u)}
                          disabled={isSelf}
                          className="p-2 rounded-[8px] border border-[#E5E7EB] text-rose-600 hover:bg-rose-50 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                          title="Delete User"
                        >
                          <FiTrash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit User Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-black/60 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-[10px] max-w-md w-full p-6 shadow-2xl border border-[#E5E7EB] animate-fade-up">
            <div className="flex items-center justify-between pb-4 border-b border-[#E5E7EB]">
              <h3 className="font-sans text-lg font-bold text-[#1F2421]">
                {editingUser ? `Edit ${editingUser.name}` : 'Add Team Member'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 text-[#66706A] hover:text-[#1F2421]"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#4A524D] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-[10px] border border-[#D9CEBC]"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A524D] mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-[10px] border border-[#D9CEBC]"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A524D] mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  value={formState.phone}
                  onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-[10px] border border-[#D9CEBC]"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#4A524D] mb-1">
                    Role
                  </label>
                  <select
                    value={formState.role}
                    onChange={(e) => setFormState({ ...formState, role: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-[10px] border border-[#D9CEBC]"
                  >
                    <option value="Super Admin">Super Admin</option>
                    <option value="Manager">Manager</option>
                    <option value="Sales Executive">Sales Executive</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A524D] mb-1">
                    Status
                  </label>
                  <select
                    value={formState.status}
                    onChange={(e) => setFormState({ ...formState, status: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-[10px] border border-[#D9CEBC]"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A524D] mb-1">
                  Department
                </label>
                <input
                  type="text"
                  value={formState.department}
                  onChange={(e) =>
                    setFormState({ ...formState, department: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm rounded-[10px] border border-[#D9CEBC]"
                />
              </div>

              <div className="pt-4 border-t border-[#E5E7EB] flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-[10px] border border-[#D9CEBC] text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-[10px] bg-[#1B4332] text-white text-xs font-semibold hover:bg-[#143326] cursor-pointer"
                >
                  {editingUser ? 'Save User' : 'Add User'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title="Remove Team Member"
        message={`Are you sure you want to remove ${deleteTarget?.name} (${deleteTarget?.role}) from the team directory?`}
        confirmLabel="Remove User"
        onConfirm={() => {
          deleteUser(deleteTarget.id);
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
