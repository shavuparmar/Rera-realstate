import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function PrivacyPage() {
  useDocumentTitle('Privacy Policy');

  return (
    <div className="bg-[#FAF9F6] py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 bg-white border border-[#E8DFD1] rounded-[10px] p-8 sm:p-12">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9F7D38]">
          Legal &amp; Compliance
        </span>
        <h1 className="font-serif text-4xl font-semibold text-[#1F2421] mt-2">
          Privacy Policy
        </h1>
        <p className="text-xs text-[#66706A] mt-2">Last Updated: December 2026</p>

        <div className="mt-8 space-y-6 text-sm text-[#4A524D] leading-relaxed">
          <section>
            <h2 className="font-serif text-2xl font-semibold text-[#1F2421] mb-2">
              1. Information Collected During Presentation
            </h2>
            <p>
              Landora Estates operates as a client presentation application developed by Deyzora
              Infotech. Any enquiry details entered on public forms—including name, phone number,
              email address, and preferred land parcel—are stored strictly in temporary client-side
              browser state for interactive CRM demonstration and are never transmitted to an
              external server or third-party database.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold text-[#1F2421] mb-2">
              2. Use of Browser Storage
            </h2>
            <p>
              Temporary browser localStorage may be used solely to preserve demo edits (such as
              newly created plots, project updates, or submitted enquiries) across page reloads during
              your presentation session. You may clear or reset all demo records at any time from
              the Admin Settings panel.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold text-[#1F2421] mb-2">
              3. Communication &amp; Advisory Inquiries
            </h2>
            <p>
              In a live production deployment, contact details submitted via property inquiry forms
              are utilized solely by authorized Landora Estates property advisors to share RERA
              registration dossiers, master-plan layouts, and schedule accompanied site tours.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold text-[#1F2421] mb-2">
              4. Contact Regarding Privacy
            </h2>
            <p>
              For questions regarding this privacy notice or the Landora Estates digital platform,
              reach our advisory desk at advisory@landoraestates.com.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
