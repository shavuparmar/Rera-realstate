import { useState } from 'react';
import { FiRotateCcw, FiSave, FiShield } from 'react-icons/fi';
import { useLandora } from '../context/useLandora';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import ConfirmModal from '../components/ConfirmModal';

export default function AdminSettings() {
  useDocumentTitle('Platform Settings');
  const { settings, updateSettings, resetDemoData } = useLandora();
  const [form, setForm] = useState(settings);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    updateSettings(form);
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div className="bg-white border border-[#E5E7EB] rounded-[10px] p-6">
        <div className="pb-4 border-b border-[#E5E7EB]">
          <h2 className="font-sans text-lg font-bold text-[#1F2421]">
            Brand &amp; Advisory Contact Settings
          </h2>
          <p className="text-xs text-[#66706A] mt-0.5">
            Updates reflect across the public website header, footer, and WhatsApp links in real time.
          </p>
        </div>

        <form onSubmit={handleSave} className="mt-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#4A524D] mb-1">
                Primary Phone
              </label>
              <input
                type="text"
                value={form.primaryPhone}
                onChange={(e) => setForm({ ...form, primaryPhone: e.target.value })}
                className="w-full px-3.5 py-2 text-sm rounded-[10px] border border-[#D9CEBC]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#4A524D] mb-1">
                WhatsApp Number (digits with country code)
              </label>
              <input
                type="text"
                value={form.whatsappNumber}
                onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
                className="w-full px-3.5 py-2 text-sm rounded-[10px] border border-[#D9CEBC]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#4A524D] mb-1">
                Advisory Email
              </label>
              <input
                type="email"
                value={form.supportEmail}
                onChange={(e) => setForm({ ...form, supportEmail: e.target.value })}
                className="w-full px-3.5 py-2 text-sm rounded-[10px] border border-[#D9CEBC]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#4A524D] mb-1">
                Brand Tagline
              </label>
              <input
                type="text"
                value={form.tagline}
                onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                className="w-full px-3.5 py-2 text-sm rounded-[10px] border border-[#D9CEBC]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#4A524D] mb-1">
              Corporate Headquarters Address
            </label>
            <input
              type="text"
              value={form.headquarters}
              onChange={(e) => setForm({ ...form, headquarters: e.target.value })}
              className="w-full px-3.5 py-2 text-sm rounded-[10px] border border-[#D9CEBC]"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#1B4332] text-white text-xs font-semibold hover:bg-[#143326] cursor-pointer"
            >
              <FiSave className="w-4 h-4" />
              Save Presentation Settings
            </button>
          </div>
        </form>
      </div>

      {/* Demo State Reset Card */}
      <div className="bg-[#FAF9F6] border border-[#D9CEBC] rounded-[10px] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#9F7D38]">
            <FiShield className="w-3.5 h-3.5" />
            Frontend State Management
          </div>
          <h3 className="font-sans text-base font-bold text-[#1F2421] mt-1">
            Reset Presentation Data
          </h3>
          <p className="text-xs text-[#4A524D] mt-1 max-w-lg">
            Restore all plots, projects, CRM enquiries, users, and notifications back to the
            initial Landora Estates baseline catalog.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setConfirmReset(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] border border-rose-300 bg-white text-rose-700 text-xs font-semibold hover:bg-rose-50 shrink-0 cursor-pointer"
        >
          <FiRotateCcw className="w-4 h-4" />
          Reset All Demo Data
        </button>
      </div>

      <ConfirmModal
        isOpen={confirmReset}
        title="Reset Demo Data"
        message="This will clear any temporary edits saved in browser state and restore the initial 5 projects, 24 plots, 12 enquiries, and team records."
        confirmLabel="Reset to Default"
        onConfirm={() => {
          resetDemoData();
          setConfirmReset(false);
        }}
        onCancel={() => setConfirmReset(false)}
      />
    </div>
  );
}
