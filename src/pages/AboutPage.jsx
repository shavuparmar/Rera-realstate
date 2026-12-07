import { Link } from 'react-router-dom';
import { FiAward, FiCheckCircle, FiCompass, FiLayers, FiShield, FiUsers } from 'react-icons/fi';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import SafeImage from '../components/SafeImage';
import { COMPANY_ACHIEVEMENTS } from '../data/testimonials';

export default function AboutPage() {
  useDocumentTitle('About Landora Estates');

  return (
    <div className="bg-[#FAF9F6] pb-20">
      {/* Header */}
      <section className="bg-[#1B4332] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E6D3A3]">
              About Landora Estates
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold mt-2 leading-tight">
              Crafting Enduring Land Assets With Architectural &amp; Legal Clarity
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#D9CEBC] leading-relaxed max-w-2xl">
              Landora Estates specializes in master-planned residential communities, commercial
              boulevard parcels, and heavy-duty industrial estates. We replace land-acquisition
              ambiguity with verified titles, delivered infrastructure, and transparent digital demarcation.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-[10px] overflow-hidden border border-white/15 h-64 sm:h-80">
              <SafeImage
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
                alt="Landora Estates Architectural Development"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-8 relative z-10">
        <div className="bg-white border border-[#E8DFD1] rounded-[10px] p-6 sm:p-8 shadow-sm grid grid-cols-2 lg:grid-cols-4 gap-6">
          {COMPANY_ACHIEVEMENTS.map((item) => (
            <div key={item.label}>
              <div className="font-serif text-3xl sm:text-4xl font-semibold text-[#1B4332] tabular-nums">
                {item.value}
              </div>
              <div className="text-sm font-semibold text-[#1F2421] mt-1">{item.label}</div>
              <div className="text-xs text-[#66706A] mt-0.5">{item.detail}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Philosophy & Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9F7D38]">
              Our Principles
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F2421] mt-1.5">
              Built Around Four Non-Negotiable Commitments
            </h2>
            <p className="mt-3 text-sm text-[#4A524D] leading-relaxed">
              Whether a family is purchasing a 2,400 sq.ft villa parcel or a logistics enterprise is
              acquiring a 12,000 sq.ft warehouse site, our governance standard remains identical.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              {
                icon: FiShield,
                title: 'Legal Transparency',
                desc: '30-year title verification, clear NA orders, and RERA compliance prior to launch.',
              },
              {
                icon: FiLayers,
                title: 'Infrastructure First',
                desc: 'Paved spine avenues, underground cabling, and water lines delivered upfront.',
              },
              {
                icon: FiCompass,
                title: 'Surveyed Precision',
                desc: 'Every parcel is physically demarcated and mapped 1:1 on our interactive layout.',
              },
              {
                icon: FiUsers,
                title: 'Lifecycle Advisory',
                desc: 'Dedicated sales and legal specialists guiding buyers from visit to registration.',
              },
            ].map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="bg-white border border-[#E8DFD1] rounded-[10px] p-6"
                >
                  <Icon className="w-6 h-6 text-[#1B4332]" />
                  <h3 className="font-serif text-xl font-semibold text-[#1F2421] mt-3">
                    {p.title}
                  </h3>
                  <p className="text-sm text-[#4A524D] mt-1.5 leading-relaxed">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Client Presentation Note */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-[#F4EFE6] border border-[#D9CEBC] rounded-[10px] p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#9F7D38]">
              <FiAward className="w-4 h-4" />
              Platform Showcase — Deyzora Infotech
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1F2421] mt-1.5">
              Experience Both the Buyer Portal &amp; Internal Management Suite
            </h2>
            <p className="text-sm text-[#4A524D] mt-2 leading-relaxed">
              This presentation platform demonstrates the complete digital ecosystem of a modern
              real estate &amp; land development firm—connecting public inventory, interactive
              master blueprints, and an executive CRM dashboard in real time.
            </p>
            <div className="mt-4 flex flex-wrap gap-3 text-xs text-[#1B4332] font-medium">
              <span className="inline-flex items-center gap-1">
                <FiCheckCircle className="w-3.5 h-3.5" /> Interactive Plot Layout
              </span>
              <span className="inline-flex items-center gap-1">
                <FiCheckCircle className="w-3.5 h-3.5" /> Role-Based Admin Suite
              </span>
              <span className="inline-flex items-center gap-1">
                <FiCheckCircle className="w-3.5 h-3.5" /> Live Inventory Sync
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/plot-layout"
              className="px-5 py-3 rounded-[10px] bg-white border border-[#D9CEBC] text-sm font-semibold text-[#1F2421] hover:border-[#1B4332]"
            >
              View Master Layout
            </Link>
            <Link
              to="/admin"
              className="px-5 py-3 rounded-[10px] bg-[#1B4332] text-white text-sm font-semibold hover:bg-[#143326]"
            >
              Open Admin Demo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
