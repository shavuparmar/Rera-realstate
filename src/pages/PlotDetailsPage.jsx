import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  FiArrowLeft,
  FiCheckCircle,
  FiCompass,
  FiLayers,
  FiMap,
  FiMapPin,
  FiMaximize2,
  FiNavigation,
} from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { useLandora } from '../context/useLandora';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import SafeImage from '../components/SafeImage';
import { CategoryBadge, PlotStatusBadge } from '../components/StatusBadge';
import PlotCard from '../components/PlotCard';
import EnquiryForm from '../components/EnquiryForm';
import {
  buildWhatsAppLink,
  formatArea,
  formatCurrency,
  formatFullCurrency,
} from '../utils/formatters';

export default function PlotDetailsPage() {
  const { id } = useParams();
  const { plots, projects, settings } = useLandora();

  const plot = plots.find((p) => p.id === id);
  const project = projects.find((pr) => pr.id === plot?.projectId);

  useDocumentTitle(plot ? `Plot ${plot.plotNumber} — ${plot.projectName}` : 'Plot Not Found');

  const [activeImageState, setActiveImageState] = useState({
    plotId: id,
    index: 0,
  });

  const activeImageIdx =
    activeImageState.plotId === id ? activeImageState.index : 0;
  const setActiveImageIdx = (index) => setActiveImageState({ plotId: id, index });

  const similarPlots = useMemo(() => {
    if (!plot) return [];
    return plots
      .filter((p) => p.id !== plot.id && (p.projectId === plot.projectId || p.category === plot.category))
      .slice(0, 3);
  }, [plots, plot]);

  if (!plot) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="font-serif text-3xl font-semibold text-[#1F2421]">
          Plot Record Not Found
        </h1>
        <p className="text-sm text-[#4A524D] mt-2">
          The requested land parcel may have been removed or updated in inventory.
        </p>
        <Link
          to="/plots"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#1B4332] text-white text-sm font-semibold"
        >
          <FiArrowLeft className="w-4 h-4" />
          Back to All Plots
        </Link>
      </div>
    );
  }

  const gallery = plot.images?.length ? plot.images : [project?.coverImage].filter(Boolean);
  const activeImage = gallery[activeImageIdx] || gallery[0];
  const pricePerSqFt = plot.area > 0 ? Math.round(plot.price / plot.area) : 0;
  const waMessage = `Hello Landora Estates, I am interested in Plot ${plot.plotNumber} (${plot.area} sq.ft) at ${plot.projectName}. Please share the legal dossier and payment schedule.`;

  return (
    <div className="bg-[#FAF9F6] pb-20">
      {/* Breadcrumb Strip */}
      <div className="bg-white border-b border-[#E8DFD1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#66706A]">
          <div className="flex items-center gap-2">
            <Link to="/" className="hover:text-[#1B4332]">
              Home
            </Link>
            <span>/</span>
            <Link to="/plots" className="hover:text-[#1B4332]">
              Plots
            </Link>
            <span>/</span>
            <span className="text-[#1F2421] font-semibold">Plot {plot.plotNumber}</span>
          </div>
          <Link
            to="/plot-layout"
            className="inline-flex items-center gap-1.5 text-[#1B4332] font-semibold hover:text-[#9F7D38]"
          >
            <FiMap className="w-3.5 h-3.5" />
            View on Master Layout
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Gallery & Detailed Specs */}
          <div className="lg:col-span-8 space-y-8">
            {/* Image Gallery */}
            <div className="space-y-3">
              <div className="relative h-72 sm:h-[430px] rounded-[10px] overflow-hidden border border-[#E8DFD1] bg-[#143326]">
                <SafeImage
                  src={activeImage}
                  alt={`Plot ${plot.plotNumber}`}
                  className="w-full h-full object-cover"
                  loading="eager"
                />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-3 py-1.5 rounded-[10px] bg-[#1F2421]/85 text-white text-xs font-semibold tracking-wider tabular-nums">
                    PLOT {plot.plotNumber}
                  </span>
                  <CategoryBadge category={plot.category} />
                </div>
                <div className="absolute top-4 right-4">
                  <PlotStatusBadge status={plot.status} />
                </div>
              </div>

              {gallery.length > 1 && (
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                  {gallery.map((imgUrl, idx) => (
                    <button
                      key={`${imgUrl}-${idx}`}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      className={`h-20 rounded-[10px] overflow-hidden border-2 transition-all cursor-pointer ${
                        idx === activeImageIdx
                          ? 'border-[#1B4332] ring-2 ring-[#1B4332]/20'
                          : 'border-[#E8DFD1] opacity-75 hover:opacity-100'
                      }`}
                    >
                      <SafeImage
                        src={imgUrl}
                        alt={`Plot ${plot.plotNumber} gallery ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Header Info & Key Specs */}
            <div className="bg-white border border-[#E8DFD1] rounded-[10px] p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-[#E8DFD1]">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#9F7D38]">
                    <FiMapPin className="w-3.5 h-3.5" />
                    {plot.location}
                  </div>
                  <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F2421] mt-1.5">
                    Plot {plot.plotNumber} — {plot.projectName}
                  </h1>
                  {project && (
                    <Link
                      to={`/projects/${project.id}`}
                      className="inline-block mt-2 text-xs font-semibold text-[#1B4332] underline underline-offset-4 hover:text-[#9F7D38]"
                    >
                      View Parent Project ({project.reraId})
                    </Link>
                  )}
                </div>

                <div className="sm:text-right shrink-0">
                  <span className="block text-xs uppercase tracking-wider text-[#66706A]">
                    Total Guide Price
                  </span>
                  <div className="font-serif text-3xl sm:text-4xl font-semibold text-[#1B4332] tabular-nums">
                    {formatCurrency(plot.price)}
                  </div>
                  <span className="text-xs text-[#66706A] tabular-nums">
                    {formatFullCurrency(pricePerSqFt)} / sq.ft
                  </span>
                </div>
              </div>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6 border-b border-[#E8DFD1]">
                <div className="p-3.5 rounded-[10px] bg-[#FAF9F6] border border-[#E8DFD1]">
                  <span className="text-[11px] uppercase tracking-wider text-[#66706A] flex items-center gap-1">
                    <FiMaximize2 className="w-3 h-3 text-[#2D6A4F]" />
                    Plot Area
                  </span>
                  <span className="block font-semibold text-base text-[#1F2421] mt-1 tabular-nums">
                    {formatArea(plot.area)}
                  </span>
                </div>
                <div className="p-3.5 rounded-[10px] bg-[#FAF9F6] border border-[#E8DFD1]">
                  <span className="text-[11px] uppercase tracking-wider text-[#66706A]">
                    Dimensions
                  </span>
                  <span className="block font-semibold text-base text-[#1F2421] mt-1 tabular-nums">
                    {plot.dimensions}
                  </span>
                </div>
                <div className="p-3.5 rounded-[10px] bg-[#FAF9F6] border border-[#E8DFD1]">
                  <span className="text-[11px] uppercase tracking-wider text-[#66706A] flex items-center gap-1">
                    <FiCompass className="w-3 h-3 text-[#9F7D38]" />
                    Facing
                  </span>
                  <span className="block font-semibold text-base text-[#1F2421] mt-1">
                    {plot.facing || 'East'}
                  </span>
                </div>
                <div className="p-3.5 rounded-[10px] bg-[#FAF9F6] border border-[#E8DFD1]">
                  <span className="text-[11px] uppercase tracking-wider text-[#66706A] flex items-center gap-1">
                    <FiLayers className="w-3 h-3 text-[#1B4332]" />
                    Road Width
                  </span>
                  <span className="block font-semibold text-base text-[#1F2421] mt-1">
                    {plot.roadWidth || '40 ft'}
                  </span>
                </div>
              </div>

              {/* Description */}
              <div className="py-6 border-b border-[#E8DFD1]">
                <h2 className="font-serif text-2xl font-semibold text-[#1F2421] mb-3">
                  Parcel Overview
                </h2>
                <p className="text-sm sm:text-base text-[#4A524D] leading-relaxed">
                  {plot.description}
                </p>
              </div>

              {/* Amenities & Landmarks */}
              <div className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#1F2421] mb-3">
                    Plot Amenities &amp; Infrastructure
                  </h3>
                  <ul className="space-y-2.5">
                    {(plot.amenities || []).map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm text-[#4A524D]"
                      >
                        <FiCheckCircle className="w-4 h-4 text-[#2D6A4F] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#1F2421] mb-3">
                    Nearby Landmarks
                  </h3>
                  <ul className="space-y-2.5">
                    {(plot.nearbyLandmarks || []).map((landmark) => (
                      <li
                        key={landmark}
                        className="flex items-center gap-2.5 text-sm text-[#4A524D]"
                      >
                        <FiNavigation className="w-4 h-4 text-[#9F7D38] shrink-0" />
                        <span>{landmark}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Enquiry Form & WhatsApp CTA */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24 space-y-5">
              <div className="bg-white border border-[#E8DFD1] rounded-[10px] p-6 shadow-xs">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9F7D38]">
                  Direct Advisory Desk
                </span>
                <h2 className="font-serif text-2xl font-semibold text-[#1F2421] mt-1">
                  Enquire About Plot {plot.plotNumber}
                </h2>
                <p className="text-xs text-[#66706A] mt-1 mb-5">
                  Receive the surveyed layout sheet, 7/12 title extract, and guided site tour slot.
                </p>

                <EnquiryForm
                  projectId={plot.projectId}
                  projectName={plot.projectName}
                  plotId={plot.id}
                  plotNumber={plot.plotNumber}
                  source="Plot Details Page"
                  compact
                />

                <div className="mt-4 pt-4 border-t border-[#E8DFD1]">
                  <a
                    href={buildWhatsAppLink(settings.whatsappNumber, waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-[10px] bg-[#F3F8F5] border border-[#2D6A4F]/30 text-[#1B4332] text-sm font-semibold hover:bg-[#1B4332] hover:text-white transition-colors"
                  >
                    <FaWhatsapp className="w-4 h-4" />
                    WhatsApp Plot Specialist
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Similar Properties */}
        {similarPlots.length > 0 && (
          <section className="mt-16 pt-12 border-t border-[#E8DFD1]">
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9F7D38]">
                  Comparable Parcels
                </span>
                <h2 className="font-serif text-3xl font-semibold text-[#1F2421] mt-1">
                  Similar Plots You May Consider
                </h2>
              </div>
              <Link
                to="/plots"
                className="text-sm font-semibold text-[#1B4332] hover:text-[#9F7D38]"
              >
                View All Plots
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {similarPlots.map((sp) => (
                <PlotCard key={sp.id} plot={sp} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
