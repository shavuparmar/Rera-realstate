import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  FiArrowLeft,
  FiCheckCircle,
  FiCompass,
  FiMap,
  FiMapPin,
  FiShield,
} from 'react-icons/fi';
import { useLandora } from '../context/useLandora';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import SafeImage from '../components/SafeImage';
import { CategoryBadge } from '../components/StatusBadge';
import PlotCard from '../components/PlotCard';
import EnquiryForm from '../components/EnquiryForm';
import EnquiryFormModal from '../components/EnquiryFormModal';
import { formatCurrency } from '../utils/formatters';

export default function ProjectDetailsPage() {
  const { id } = useParams();
  const { projects, plots } = useLandora();
  const [enquirePlot, setEnquirePlot] = useState(null);

  const project = projects.find((p) => p.id === id);
  useDocumentTitle(project ? project.name : 'Project Not Found');

  const associatedPlots = useMemo(
    () => plots.filter((pl) => pl.projectId === id),
    [plots, id]
  );

  const plotStats = useMemo(() => {
    const available = associatedPlots.filter((p) => p.status === 'Available').length;
    const booked = associatedPlots.filter((p) => p.status === 'Booked').length;
    const sold = associatedPlots.filter((p) => p.status === 'Sold').length;
    return { total: associatedPlots.length, available, booked, sold };
  }, [associatedPlots]);

  if (!project) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="font-serif text-3xl font-semibold text-[#1F2421]">
          Project Not Found
        </h1>
        <p className="text-sm text-[#4A524D] mt-2">
          The requested development could not be located in the current portfolio.
        </p>
        <Link
          to="/projects"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#1B4332] text-white text-sm font-semibold"
        >
          <FiArrowLeft className="w-4 h-4" />
          Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF9F6] pb-20">
      {/* Hero Banner */}
      <section className="relative bg-[#143326] text-white py-16 sm:py-24 overflow-hidden">
        <SafeImage
          src={project.coverImage}
          alt={project.name}
          fallbackType="project"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F291E] via-[#143326]/75 to-[#143326]/50" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E6D3A3] hover:text-white mb-6"
          >
            <FiArrowLeft className="w-3.5 h-3.5" />
            All Developments
          </Link>

          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <CategoryBadge category={project.category} />
            <span className="px-2.5 py-1 rounded-[10px] bg-white/15 text-white text-xs font-semibold">
              {project.status}
            </span>
            <span className="px-2.5 py-1 rounded-[10px] bg-[#C5A059]/20 border border-[#C5A059]/40 text-[#E6D3A3] text-xs font-mono">
              RERA: {project.reraId}
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-semibold max-w-3xl">
            {project.name}
          </h1>
          <p className="mt-2 text-base sm:text-lg text-[#E8DFD1] max-w-2xl">
            {project.tagline}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-6 text-xs sm:text-sm text-[#D9CEBC]">
            <span className="inline-flex items-center gap-1.5">
              <FiMapPin className="w-4 h-4 text-[#C5A059]" />
              {project.location}
            </span>
            {project.distanceSummary && (
              <span className="inline-flex items-center gap-1.5">
                <FiCompass className="w-4 h-4 text-[#C5A059]" />
                {project.distanceSummary}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-8 relative z-20">
        <div className="bg-white border border-[#E8DFD1] rounded-[10px] p-5 sm:p-6 shadow-md grid grid-cols-2 lg:grid-cols-5 gap-6">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-[#66706A]">
              Total Extent
            </span>
            <span className="block font-serif text-2xl font-semibold text-[#1F2421] mt-0.5 tabular-nums">
              {project.totalAcres} Acres
            </span>
          </div>
          <div>
            <span className="text-[11px] uppercase tracking-wider text-[#66706A]">
              Starting From
            </span>
            <span className="block font-serif text-2xl font-semibold text-[#1B4332] mt-0.5 tabular-nums">
              {formatCurrency(project.startingPrice)}
            </span>
          </div>
          <div>
            <span className="text-[11px] uppercase tracking-wider text-[#66706A]">
              Available Plots
            </span>
            <span className="block font-serif text-2xl font-semibold text-emerald-700 mt-0.5 tabular-nums">
              {plotStats.available} / {plotStats.total}
            </span>
          </div>
          <div>
            <span className="text-[11px] uppercase tracking-wider text-[#66706A]">
              Possession
            </span>
            <span className="block font-semibold text-sm text-[#1F2421] mt-1.5">
              {project.completionDate || 'Ready for Registration'}
            </span>
          </div>
          <div className="col-span-2 lg:col-span-1 flex items-center lg:justify-end">
            <Link
              to={`/plot-layout?project=${project.id}`}
              className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[10px] bg-[#1B4332] text-white text-xs font-semibold hover:bg-[#143326] transition-colors"
            >
              <FiMap className="w-4 h-4 text-[#E6D3A3]" />
              Interactive Layout
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-white border border-[#E8DFD1] rounded-[10px] p-6 sm:p-8">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1F2421]">
              Township Vision &amp; Master Planning
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4A524D] leading-relaxed">
              {project.description}
            </p>

            {project.highlights?.length > 0 && (
              <div className="mt-7 pt-6 border-t border-[#E8DFD1]">
                <h3 className="font-serif text-xl font-semibold text-[#1F2421] mb-4">
                  Key Planning &amp; Legal Highlights
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.highlights.map((h) => (
                    <div
                      key={h}
                      className="flex items-start gap-2.5 p-3 rounded-[10px] bg-[#FAF9F6] border border-[#E8DFD1] text-sm text-[#4A524D]"
                    >
                      <FiShield className="w-4 h-4 text-[#1B4332] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {project.amenities?.length > 0 && (
              <div className="mt-7 pt-6 border-t border-[#E8DFD1]">
                <h3 className="font-serif text-xl font-semibold text-[#1F2421] mb-4">
                  Estate Infrastructure &amp; Amenities
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {project.amenities.map((a) => (
                    <span
                      key={a}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] bg-[#F3F8F5] border border-[#2D6A4F]/20 text-xs font-medium text-[#1B4332]"
                    >
                      <FiCheckCircle className="w-3.5 h-3.5" />
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Gallery */}
          {project.gallery?.length > 1 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {project.gallery.map((img, i) => (
                <div
                  key={`${img}-${i}`}
                  className="h-48 rounded-[10px] overflow-hidden border border-[#E8DFD1]"
                >
                  <SafeImage
                    src={img}
                    alt={`${project.name} view ${i + 1}`}
                    fallbackType="project"
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-24 bg-white border border-[#E8DFD1] rounded-[10px] p-6">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9F7D38]">
              Project Brochure &amp; Site Visit
            </span>
            <h2 className="font-serif text-2xl font-semibold text-[#1F2421] mt-1 mb-4">
              Enquire About {project.name}
            </h2>
            <EnquiryForm
              projectId={project.id}
              projectName={project.name}
              source="Project Details Page"
              compact
            />
          </div>
        </div>
      </div>

      {/* Associated Plots */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-16 pt-12 border-t border-[#E8DFD1]">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9F7D38]">
              Parcel Inventory
            </span>
            <h2 className="font-serif text-3xl font-semibold text-[#1F2421] mt-1">
              Plots in {project.name} ({associatedPlots.length})
            </h2>
          </div>
          <Link
            to={`/plot-layout?project=${project.id}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4332] hover:text-[#9F7D38]"
          >
            Open Master Plan Layout
          </Link>
        </div>

        {associatedPlots.length === 0 ? (
          <div className="bg-white border border-[#E8DFD1] rounded-[10px] p-8 text-center text-sm text-[#66706A]">
            No plots are currently listed under this project. Add plots from the Admin Dashboard to view them here.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {associatedPlots.map((pl) => (
              <PlotCard
                key={pl.id}
                plot={pl}
                onQuickEnquire={(selected) => setEnquirePlot(selected)}
              />
            ))}
          </div>
        )}
      </section>

      <EnquiryFormModal
        isOpen={Boolean(enquirePlot)}
        onClose={() => setEnquirePlot(null)}
        projectId={enquirePlot?.projectId}
        projectName={enquirePlot?.projectName}
        plotId={enquirePlot?.id}
        plotNumber={enquirePlot?.plotNumber}
        source="Project Plots Grid"
      />
    </div>
  );
}
