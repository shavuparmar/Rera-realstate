import { useState } from 'react';
import { FiCheckCircle, FiSend } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { useLandora } from '../context/useLandora';
import { buildWhatsAppLink } from '../utils/formatters';

export default function EnquiryForm({
  projectId = '',
  projectName = '',
  plotId = '',
  plotNumber = '',
  source = 'Public Website',
  compact = false,
  onSuccess,
}) {
  const { projects, addEnquiry, settings } = useLandora();

  const [form, setForm] = useState({
    customerName: '',
    phone: '',
    email: '',
    interestedProjectId: projectId || '',
    message: plotNumber
      ? `I would like to request pricing details, legal documents, and a site visit for Plot ${plotNumber}.`
      : projectName
      ? `I am interested in available land parcels in ${projectName}.`
      : '',
  });
  const [errors, setErrors] = useState({});
  const [submittedEnquiry, setSubmittedEnquiry] = useState(null);

  const selectedProject = projects.find(
    (p) => p.id === (form.interestedProjectId || projectId)
  );

  const validate = () => {
    const next = {};
    if (!form.customerName.trim()) next.customerName = 'Please enter your full name';
    if (!form.phone.trim() || form.phone.replace(/[^0-9]/g, '').length < 8) {
      next.phone = 'Please enter a valid contact number';
    }
    if (!form.email.trim() || !form.email.includes('@')) {
      next.email = 'Please enter a valid email address';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const created = addEnquiry({
      customerName: form.customerName.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      interestedProjectId: selectedProject?.id || projectId || '',
      interestedProject: selectedProject?.name || projectName || 'General Portfolio',
      interestedPlotId: plotId || '',
      interestedPlot: plotNumber || 'General Enquiry',
      message: form.message.trim(),
      source,
    });

    setSubmittedEnquiry(created);
    if (onSuccess) onSuccess(created);
  };

  if (submittedEnquiry) {
    const waText = `Hello Landora Estates, I just submitted an enquiry (Ref: ${submittedEnquiry.id}) for ${submittedEnquiry.interestedPlot} in ${submittedEnquiry.interestedProject}. Name: ${submittedEnquiry.customerName}`;
    return (
      <div className="bg-[#F3F8F5] border border-[#2D6A4F]/25 rounded-[10px] p-6 text-center animate-fade-up">
        <div className="w-12 h-12 rounded-full bg-[#1B4332] text-white flex items-center justify-center mx-auto">
          <FiCheckCircle className="w-6 h-6" />
        </div>
        <h4 className="font-serif text-2xl font-semibold text-[#1F2421] mt-3">
          Enquiry Registered
        </h4>
        <p className="text-sm text-[#4A524D] mt-2 leading-relaxed">
          Thank you, <span className="font-semibold text-[#1F2421]">{submittedEnquiry.customerName}</span>.
          Our advisor <span className="font-semibold text-[#1B4332]">{submittedEnquiry.assignedTo}</span> has
          been assigned to assist you.
        </p>
        <div className="mt-3 inline-block px-3 py-1 bg-white border border-[#E8DFD1] rounded-[10px] text-xs font-mono text-[#4A524D]">
          Ref ID: {submittedEnquiry.id.toUpperCase()}
        </div>
        <div className="mt-5 flex flex-col sm:flex-row gap-2.5 justify-center">
          <a
            href={buildWhatsAppLink(settings.whatsappNumber, waText)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[10px] bg-[#1B4332] text-white text-sm font-semibold hover:bg-[#143326] transition-colors"
          >
            <FaWhatsapp className="w-4 h-4" />
            Chat on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedEnquiry(null);
              setForm((prev) => ({ ...prev, customerName: '', phone: '', email: '' }));
            }}
            className="px-4 py-2.5 rounded-[10px] border border-[#D9CEBC] bg-white text-sm font-medium text-[#1F2421] hover:bg-[#F4EFE6] transition-colors"
          >
            Submit Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A524D] mb-1.5">
          Full Name *
        </label>
        <input
          type="text"
          value={form.customerName}
          onChange={(e) => setForm({ ...form, customerName: e.target.value })}
          placeholder="e.g. Rajesh Kulkarni"
          className="w-full px-3.5 py-2.5 text-sm rounded-[10px] border border-[#D9CEBC] bg-white text-[#1F2421] focus:outline-none focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/15"
        />
        {errors.customerName && (
          <p className="mt-1 text-xs text-rose-600">{errors.customerName}</p>
        )}
      </div>

      <div className={`grid grid-cols-1 ${compact ? '' : 'sm:grid-cols-2'} gap-4`}>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A524D] mb-1.5">
            Phone Number *
          </label>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91 98204 00000"
            className="w-full px-3.5 py-2.5 text-sm rounded-[10px] border border-[#D9CEBC] bg-white text-[#1F2421] focus:outline-none focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/15"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-rose-600">{errors.phone}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A524D] mb-1.5">
            Email Address *
          </label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="name@company.com"
            className="w-full px-3.5 py-2.5 text-sm rounded-[10px] border border-[#D9CEBC] bg-white text-[#1F2421] focus:outline-none focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/15"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-rose-600">{errors.email}</p>
          )}
        </div>
      </div>

      {!projectId && (
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A524D] mb-1.5">
            Project of Interest
          </label>
          <select
            value={form.interestedProjectId}
            onChange={(e) =>
              setForm({ ...form, interestedProjectId: e.target.value })
            }
            className="w-full px-3.5 py-2.5 text-sm rounded-[10px] border border-[#D9CEBC] bg-white text-[#1F2421] focus:outline-none focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/15"
          >
            <option value="">General Land Advisory</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} — {p.city}
              </option>
            ))}
          </select>
        </div>
      )}

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A524D] mb-1.5">
          Message / Site Visit Preference
        </label>
        <textarea
          rows={compact ? 3 : 4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Share preferred plot dimensions, investment horizon, or site visit date..."
          className="w-full px-3.5 py-2.5 text-sm rounded-[10px] border border-[#D9CEBC] bg-white text-[#1F2421] focus:outline-none focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/15 resize-none"
        />
      </div>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[10px] bg-[#1B4332] text-white text-sm font-semibold hover:bg-[#143326] transition-colors cursor-pointer"
      >
        <FiSend className="w-4 h-4" />
        Request Callback & Brochure
      </button>
    </form>
  );
}
