import { FiX } from 'react-icons/fi';
import EnquiryForm from './EnquiryForm';

export default function EnquiryFormModal({
  isOpen,
  onClose,
  projectId,
  projectName,
  plotId,
  plotNumber,
  source = 'Modal Enquiry',
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-[#1F2421]/65 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-[#FAF9F6] rounded-[10px] max-w-lg w-full p-6 shadow-2xl border border-[#E8DFD1] max-h-[92vh] overflow-y-auto animate-fade-up">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E8DFD1]">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9F7D38]">
              Private Land Advisory
            </span>
            <h3 className="font-serif text-2xl font-semibold text-[#1F2421] mt-0.5">
              {plotNumber ? `Enquire for Plot ${plotNumber}` : 'Schedule a Site Visit'}
            </h3>
            {projectName && (
              <p className="text-xs text-[#4A524D] mt-0.5">{projectName}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-[#66706A] hover:text-[#1F2421] p-1.5 rounded-[10px] hover:bg-[#F4EFE6]"
            aria-label="Close modal"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-5">
          <EnquiryForm
            projectId={projectId}
            projectName={projectName}
            plotId={plotId}
            plotNumber={plotNumber}
            source={source}
            compact
          />
        </div>
      </div>
    </div>
  );
}
