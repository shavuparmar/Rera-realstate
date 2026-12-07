import { useMemo, useState } from 'react';
import {
  FiEye,
  FiMail,
  FiMessageSquare,
  FiPhone,
  FiSearch,
  FiSend,
  FiX,
} from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { useLandora } from '../context/useLandora';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { LEAD_STATUSES } from '../data/enquiries';
import { LeadStatusBadge } from '../components/StatusBadge';
import { buildWhatsAppLink, formatDate } from '../utils/formatters';

export default function EnquiryCRM() {
  useDocumentTitle('Customer Enquiry & CRM');
  const {
    currentUser,
    enquiries,
    users,
    updateEnquiryStatus,
    assignEnquiry,
    addEnquiryNote,
  } = useLandora();

  const isSalesExec = currentUser?.role === 'Sales Executive';
  const canAssign =
    currentUser?.role === 'Super Admin' || currentUser?.role === 'Manager';

  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [assigneeFilter, setAssigneeFilter] = useState('All');
  const [selectedEnquiryId, setSelectedEnquiryId] = useState(null);
  const [noteInput, setNoteInput] = useState('');

  const salesTeam = useMemo(
    () => users.filter((u) => u.role === 'Sales Executive' || u.role === 'Manager'),
    [users]
  );

  const filteredEnquiries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return enquiries.filter((enq) => {
      if (isSalesExec && enq.assignedTo !== currentUser.name) return false;
      if (q) {
        const hay = `${enq.customerName} ${enq.phone} ${enq.email} ${enq.interestedPlot} ${enq.interestedProject}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (statusFilter !== 'All' && enq.leadStatus !== statusFilter) return false;
      if (assigneeFilter !== 'All' && enq.assignedTo !== assigneeFilter) return false;
      return true;
    });
  }, [enquiries, isSalesExec, currentUser, query, statusFilter, assigneeFilter]);

  const activeEnquiry = useMemo(
    () => enquiries.find((e) => e.id === selectedEnquiryId) || null,
    [enquiries, selectedEnquiryId]
  );

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!noteInput.trim() || !activeEnquiry) return;
    addEnquiryNote(activeEnquiry.id, noteInput, currentUser?.name);
    setNoteInput('');
  };

  return (
    <div className="space-y-5">
      {/* Role Scope Banner for Sales Exec */}
      {isSalesExec && (
        <div className="bg-[#F3F8F5] border border-[#2D6A4F]/25 rounded-[10px] px-4 py-3 text-xs text-[#1B4332] font-medium">
          Sales Executive View: Displaying leads assigned to <strong>{currentUser.name}</strong>.
          You can update lead statuses, log follow-up notes, and contact buyers directly.
        </div>
      )}

      {/* Search & Filters */}
      <div className="bg-white border border-[#E5E7EB] rounded-[10px] p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row gap-3 flex-1">
          <div className="relative flex-1 max-w-md">
            <FiSearch className="w-4 h-4 text-[#66706A] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search client, phone, plot #, project..."
              className="w-full pl-10 pr-3.5 py-2 text-xs sm:text-sm rounded-[10px] border border-[#D9CEBC] bg-[#FAF9F6] focus:outline-none focus:border-[#1B4332]"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 text-xs font-medium rounded-[10px] border border-[#D9CEBC] bg-[#FAF9F6]"
          >
            <option value="All">All Lead Statuses</option>
            {LEAD_STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>

          {!isSalesExec && (
            <select
              value={assigneeFilter}
              onChange={(e) => setAssigneeFilter(e.target.value)}
              className="px-3 py-2 text-xs font-medium rounded-[10px] border border-[#D9CEBC] bg-[#FAF9F6]"
            >
              <option value="All">All Sales Executives</option>
              {salesTeam.map((u) => (
                <option key={u.id} value={u.name}>
                  {u.name}
                </option>
              ))}
            </select>
          )}
        </div>

        <div className="text-xs text-[#66706A] tabular-nums">
          {filteredEnquiries.length} leads in view
        </div>
      </div>

      {/* CRM Table */}
      <div className="bg-white border border-[#E5E7EB] rounded-[10px] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-[#FAF9F6] border-b border-[#E5E7EB] text-[#66706A] uppercase tracking-wider text-[10px]">
                <th className="py-3.5 px-4 font-semibold">Customer</th>
                <th className="py-3.5 px-4 font-semibold">Interested Plot</th>
                <th className="py-3.5 px-4 font-semibold">Enquiry Date</th>
                <th className="py-3.5 px-4 font-semibold">Assigned Executive</th>
                <th className="py-3.5 px-4 font-semibold">Lead Status</th>
                <th className="py-3.5 px-4 font-semibold text-right">Contact &amp; CRM</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F4F2]">
              {filteredEnquiries.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-sm text-[#66706A]">
                    No customer enquiries match the current filter.
                  </td>
                </tr>
              ) : (
                filteredEnquiries.map((enq) => (
                  <tr key={enq.id} className="hover:bg-[#FAF9F6]/75">
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-[#1F2421]">{enq.customerName}</div>
                      <div className="text-[11px] text-[#66706A]">{enq.phone}</div>
                      <div className="text-[11px] text-[#66706A]">{enq.email}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-mono font-bold text-[#1B4332]">
                        {enq.interestedPlot}
                      </span>
                      <div className="text-[11px] text-[#66706A]">{enq.interestedProject}</div>
                    </td>
                    <td className="py-3.5 px-4 text-[#4A524D] whitespace-nowrap tabular-nums">
                      {formatDate(enq.enquiryDate)}
                    </td>
                    <td className="py-3.5 px-4">
                      {canAssign ? (
                        <select
                          value={enq.assignedTo}
                          onChange={(e) => assignEnquiry(enq.id, e.target.value)}
                          aria-label={`Assign lead ${enq.customerName}`}
                          className="px-2.5 py-1.5 rounded-[8px] border border-[#D9CEBC] bg-white text-xs text-[#1F2421] focus:outline-none focus:border-[#1B4332]"
                        >
                          {salesTeam.map((u) => (
                            <option key={u.id} value={u.name}>
                              {u.name}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <span className="font-medium text-[#1F2421]">{enq.assignedTo}</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      <select
                        value={enq.leadStatus}
                        onChange={(e) => updateEnquiryStatus(enq.id, e.target.value)}
                        aria-label={`Update status for ${enq.customerName}`}
                        className="px-2.5 py-1.5 rounded-[8px] border border-[#D9CEBC] bg-[#FAF9F6] text-xs font-semibold text-[#1F2421] focus:outline-none focus:border-[#1B4332] cursor-pointer"
                      >
                        {LEAD_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center justify-end gap-1.5">
                        <a
                          href={`tel:${enq.phone.replace(/\s+/g, '')}`}
                          className="p-2 rounded-[8px] border border-[#E5E7EB] text-[#1B4332] hover:bg-[#F3F8F5]"
                          title="Click to Call"
                        >
                          <FiPhone className="w-3.5 h-3.5" />
                        </a>
                        <a
                          href={buildWhatsAppLink(
                            enq.phone,
                            `Hello ${enq.customerName}, reaching out from Landora Estates regarding your enquiry for ${enq.interestedPlot} (${enq.interestedProject}).`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-[8px] border border-[#E5E7EB] text-emerald-700 hover:bg-emerald-50"
                          title="WhatsApp Client"
                        >
                          <FaWhatsapp className="w-3.5 h-3.5" />
                        </a>
                        <button
                          type="button"
                          onClick={() => setSelectedEnquiryId(enq.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[8px] bg-[#1B4332] text-white text-[11px] font-semibold hover:bg-[#143326] cursor-pointer"
                        >
                          <FiEye className="w-3 h-3" />
                          Notes ({enq.notes?.length || 0})
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Enquiry Detail & Follow-up Notes Modal */}
      {activeEnquiry && (
        <div
          className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-black/60 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-[10px] max-w-xl w-full p-6 shadow-2xl border border-[#E5E7EB] max-h-[90vh] overflow-y-auto animate-fade-up">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E5E7EB]">
              <div>
                <div className="flex items-center gap-2.5">
                  <h3 className="font-sans text-lg font-bold text-[#1F2421]">
                    {activeEnquiry.customerName}
                  </h3>
                  <LeadStatusBadge status={activeEnquiry.leadStatus} />
                </div>
                <p className="text-xs text-[#66706A] mt-1">
                  Enquired on {formatDate(activeEnquiry.enquiryDate)} • Source:{' '}
                  {activeEnquiry.source || 'Website'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEnquiryId(null)}
                className="p-1.5 text-[#66706A] hover:text-[#1F2421]"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            {/* Contact & Plot Summary */}
            <div className="py-4 grid grid-cols-1 sm:grid-cols-2 gap-3 border-b border-[#E5E7EB] text-xs">
              <div className="p-3 rounded-[10px] bg-[#FAF9F6] border border-[#E8DFD1] space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#66706A]">
                  Client Contact
                </span>
                <div className="flex items-center gap-1.5 text-[#1F2421] font-medium">
                  <FiPhone className="w-3.5 h-3.5 text-[#1B4332]" />
                  <a href={`tel:${activeEnquiry.phone.replace(/\s+/g, '')}`}>
                    {activeEnquiry.phone}
                  </a>
                </div>
                <div className="flex items-center gap-1.5 text-[#4A524D] break-all">
                  <FiMail className="w-3.5 h-3.5 text-[#9F7D38]" />
                  <a href={`mailto:${activeEnquiry.email}`}>{activeEnquiry.email}</a>
                </div>
              </div>

              <div className="p-3 rounded-[10px] bg-[#FAF9F6] border border-[#E8DFD1] space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#66706A]">
                  Property Interest
                </span>
                <div className="font-bold text-[#1B4332]">{activeEnquiry.interestedPlot}</div>
                <div className="text-[#4A524D]">{activeEnquiry.interestedProject}</div>
              </div>
            </div>

            {/* Quick Status & Contact Actions */}
            <div className="py-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB]">
              <div className="flex items-center gap-2">
                <label className="text-xs font-semibold text-[#4A524D]">Status:</label>
                <select
                  value={activeEnquiry.leadStatus}
                  onChange={(e) =>
                    updateEnquiryStatus(activeEnquiry.id, e.target.value)
                  }
                  className="px-3 py-1.5 rounded-[8px] border border-[#D9CEBC] text-xs font-semibold bg-white"
                >
                  {LEAD_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={`tel:${activeEnquiry.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] border border-[#D9CEBC] text-xs font-semibold text-[#1F2421] hover:bg-[#FAF9F6]"
                >
                  <FiPhone className="w-3.5 h-3.5 text-[#1B4332]" />
                  Call Now
                </a>
                <a
                  href={buildWhatsAppLink(
                    activeEnquiry.phone,
                    `Hello ${activeEnquiry.customerName}, following up from Landora Estates regarding ${activeEnquiry.interestedPlot}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-[#1B4332] text-white text-xs font-semibold hover:bg-[#143326]"
                >
                  <FaWhatsapp className="w-3.5 h-3.5" />
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Add Follow-up Note Form */}
            <form onSubmit={handleAddNote} className="mt-4 space-y-2.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#4A524D]">
                Add Follow-Up Note
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  placeholder="Log call summary, site visit feedback, or next action..."
                  className="flex-1 px-3.5 py-2 text-xs rounded-[10px] border border-[#D9CEBC] focus:outline-none focus:border-[#1B4332]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#1B4332] text-white text-xs font-semibold hover:bg-[#143326] cursor-pointer"
                >
                  <FiSend className="w-3.5 h-3.5" />
                  Save
                </button>
              </div>
            </form>

            {/* Notes Timeline */}
            <div className="mt-5 space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#66706A]">
                <FiMessageSquare className="w-3.5 h-3.5" />
                Activity &amp; Follow-Up History
              </div>
              {(!activeEnquiry.notes || activeEnquiry.notes.length === 0) ? (
                <p className="text-xs text-[#66706A] py-3">
                  No follow-up notes recorded yet.
                </p>
              ) : (
                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {activeEnquiry.notes.map((n) => (
                    <div
                      key={n.id}
                      className="p-3 rounded-[10px] bg-[#FAF9F6] border border-[#E8DFD1] text-xs"
                    >
                      <div className="flex items-center justify-between text-[11px] text-[#66706A] mb-1">
                        <span className="font-semibold text-[#1B4332]">{n.author}</span>
                        <span>{formatDate(n.date)}</span>
                      </div>
                      <p className="text-[#1F2421] leading-relaxed">{n.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
