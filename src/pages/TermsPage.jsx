import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function TermsPage() {
  useDocumentTitle('Terms & Conditions');

  return (
    <div className="bg-[#FAF9F6] py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 bg-white border border-[#E8DFD1] rounded-[10px] p-8 sm:p-12">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9F7D38]">
          Legal &amp; Compliance
        </span>
        <h1 className="font-serif text-4xl font-semibold text-[#1F2421] mt-2">
          Terms &amp; Conditions
        </h1>
        <p className="text-xs text-[#66706A] mt-2">Effective Date: December 2026</p>

        <div className="mt-8 space-y-6 text-sm text-[#4A524D] leading-relaxed">
          <section>
            <h2 className="font-serif text-2xl font-semibold text-[#1F2421] mb-2">
              1. Client Presentation Scope
            </h2>
            <p>
              Landora Estates is a demonstration brand created by Deyzora Infotech to showcase an
              end-to-end real estate &amp; plot management frontend experience. All plot pricing,
              RERA numbers, project descriptions, and lead records displayed herein are illustrative
              sample datasets.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold text-[#1F2421] mb-2">
              2. Plot Dimensions &amp; Master Layout Representations
            </h2>
            <p>
              Interactive SVG plot blueprints and dimensional figures are provided for spatial
              orientation and status visualization. Final physical boundaries, road widths, and
              allotment terms are governed exclusively by executed sale agreements and sanctioned
              survey plans.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold text-[#1F2421] mb-2">
              3. Booking &amp; Availability Status
            </h2>
            <p>
              Status indicators (Available, Booked, Sold) reflect live frontend inventory state.
              Status updates performed inside the Admin Portal immediately update public-facing
              listings and master layouts within the active session.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold text-[#1F2421] mb-2">
              4. Intellectual Property
            </h2>
            <p>
              All interface layouts, brand identity concepts, and interactive visualization modules
              within this application are crafted by Deyzora Infotech for client presentation.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
