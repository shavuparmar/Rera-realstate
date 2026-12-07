import { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCheckCircle,
  FiChevronDown,
  FiCompass,
  FiLayers,
  FiMap,
  FiMapPin,
  FiSearch,
  FiShield,
  FiTrendingUp,
} from 'react-icons/fi';
import { FaWhatsapp, FaQuoteLeft } from 'react-icons/fa';
import { useLandora } from '../context/useLandora';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import SafeImage from '../components/SafeImage';
import PlotCard from '../components/PlotCard';
import EnquiryFormModal from '../components/EnquiryFormModal';
import {
  COMPANY_ACHIEVEMENTS,
  CORRIDOR_LOCATIONS,
  FAQS,
  TESTIMONIALS,
} from '../data/testimonials';
import { buildWhatsAppLink, formatCurrency } from '../utils/formatters';

export default function HomePage() {
  useDocumentTitle('Discover Your Land. Build Your Future.');
  const navigate = useNavigate();
  const { projects, plots, stats, settings } = useLandora();

  // Hero property search bar state
  const [searchQuery, setSearchQuery] = useState('');
  const [searchCategory, setSearchCategory] = useState('All');
  const [searchLocation, setSearchLocation] = useState('All');
  const [searchBudget, setSearchBudget] = useState('All');

  // FAQ Accordion state
  const [openFaq, setOpenFaq] = useState(FAQS[0].id);

  // Quick Enquire modal state
  const [enquirePlot, setEnquirePlot] = useState(null);

  // Mini interactive layout preview selection
  const previewPlots = useMemo(() => plots.slice(0, 8), [plots]);
  const [activePreviewPlot, setActivePreviewPlot] = useState(
    () => plots[0] || null
  );

  const locations = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.city)));
    return unique;
  }, [projects]);

  const featuredProjects = useMemo(() => {
    const flagged = projects.filter((p) => p.featured);
    return (flagged.length >= 3 ? flagged : projects).slice(0, 3);
  }, [projects]);

  const availableShowcasePlots = useMemo(
    () => plots.filter((p) => p.status === 'Available').slice(0, 3),
    [plots]
  );

  const categoryCounts = useMemo(() => {
    const cats = ['Residential', 'Commercial', 'Industrial'];
    return cats.map((cat) => {
      const catPlots = plots.filter((p) => p.category === cat);
      const openPlots = catPlots.filter((p) => p.status === 'Available').length;
      return {
        category: cat,
        total: catPlots.length,
        available: openPlots,
      };
    });
  }, [plots]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    if (searchCategory !== 'All') params.set('category', searchCategory);
    if (searchLocation !== 'All') params.set('location', searchLocation);
    if (searchBudget !== 'All') params.set('budget', searchBudget);
    navigate(`/plots?${params.toString()}`);
  };

  const primaryProject = featuredProjects[0];
  const secondaryProjects = featuredProjects.slice(1, 3);

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[620px] lg:min-h-[680px] flex items-center bg-[#143326] overflow-hidden">
        <SafeImage
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1920&q=85"
          alt="Landora Estates Master-Planned Green Corridor"
          className="absolute inset-0 w-full h-full object-cover opacity-50"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F291E]/95 via-[#143326]/80 to-[#143326]/35" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24 w-full">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[10px] bg-white/10 border border-[#C5A059]/40 text-[#E6D3A3] text-xs font-medium tracking-[0.14em] uppercase mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />
              RERA-Verified Land Developments
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.08] tracking-tight">
              Discover Your Land.{' '}
              <span className="text-[#E6D3A3] italic font-normal">
                Build Your Future.
              </span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#E8DFD1] leading-relaxed max-w-xl">
              Landora Estates curates title-clear residential villa plots, Grade-A commercial
              boulevards, and industrial logistics corridors engineered for enduring generational value.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/plots"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[10px] bg-[#C5A059] text-[#1F2421] text-sm font-semibold hover:bg-[#D4B472] transition-colors"
              >
                Explore Available Plots
                <FiArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/plot-layout"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[10px] bg-white/10 border border-white/25 text-white text-sm font-semibold hover:bg-white/20 transition-colors"
              >
                <FiMap className="w-4 h-4 text-[#E6D3A3]" />
                Interactive Master Layout
              </Link>
            </div>

            {/* Subtle live inventory strip */}
            <div className="mt-10 pt-6 border-t border-white/15 grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <span className="block font-serif text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                  {stats.availablePlots}
                </span>
                <span className="text-xs text-[#D9CEBC]">Plots Available Now</span>
              </div>
              <div>
                <span className="block font-serif text-2xl sm:text-3xl font-semibold text-[#E6D3A3] tabular-nums">
                  {stats.totalProjects}
                </span>
                <span className="text-xs text-[#D9CEBC]">Active Townships</span>
              </div>
              <div>
                <span className="block font-serif text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                  100%
                </span>
                <span className="text-xs text-[#D9CEBC]">Clear Legal Titles</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PROPERTY SEARCH COMPONENT */}
      <section className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 -mt-10">
        <form
          onSubmit={handleSearchSubmit}
          className="bg-white border border-[#E8DFD1] rounded-[10px] p-4 sm:p-6 shadow-[0_18px_40px_-15px_rgba(31,36,33,0.14)]"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-end">
            <div className="lg:col-span-4">
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#66706A] mb-1.5">
                Search Plot or Project
              </label>
              <div className="relative">
                <FiSearch className="w-4 h-4 text-[#66706A] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Plot EG-101, Emerald Grove, Pune..."
                  className="w-full pl-10 pr-3.5 py-2.5 text-sm rounded-[10px] border border-[#D9CEBC] bg-[#FAF9F6] text-[#1F2421] focus:outline-none focus:border-[#1B4332]"
                />
              </div>
            </div>

            <div className="lg:col-span-2">
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#66706A] mb-1.5">
                Category
              </label>
              <select
                value={searchCategory}
                onChange={(e) => setSearchCategory(e.target.value)}
                className="w-full px-3 py-2.5 text-sm rounded-[10px] border border-[#D9CEBC] bg-[#FAF9F6] text-[#1F2421] focus:outline-none focus:border-[#1B4332]"
              >
                <option value="All">All Categories</option>
                <option value="Residential">Residential</option>
                <option value="Commercial">Commercial</option>
                <option value="Industrial">Industrial</option>
              </select>
            </div>

            <div className="lg:col-span-2">
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#66706A] mb-1.5">
                Corridor / City
              </label>
              <select
                value={searchLocation}
                onChange={(e) => setSearchLocation(e.target.value)}
                className="w-full px-3 py-2.5 text-sm rounded-[10px] border border-[#D9CEBC] bg-[#FAF9F6] text-[#1F2421] focus:outline-none focus:border-[#1B4332]"
              >
                <option value="All">All Locations</option>
                {locations.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#66706A] mb-1.5">
                Budget Range
              </label>
              <select
                value={searchBudget}
                onChange={(e) => setSearchBudget(e.target.value)}
                className="w-full px-3 py-2.5 text-sm rounded-[10px] border border-[#D9CEBC] bg-[#FAF9F6] text-[#1F2421] focus:outline-none focus:border-[#1B4332]"
              >
                <option value="All">Any Budget</option>
                <option value="under-60l">Under ₹60 L</option>
                <option value="60l-1.5cr">₹60 L – ₹1.5 Cr</option>
                <option value="above-1.5cr">Above ₹1.5 Cr</option>
              </select>
            </div>

            <div className="lg:col-span-2">
              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-[10px] bg-[#1B4332] text-white text-sm font-semibold hover:bg-[#143326] transition-colors cursor-pointer"
              >
                Find Plots
              </button>
            </div>
          </div>
        </form>
      </section>

      {/* 3. FEATURED PROJECTS (Bento Editorial Layout) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9F7D38]">
              Signature Developments
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F2421] mt-1.5">
              Master-Planned Land Estates
            </h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4332] hover:text-[#9F7D38] transition-colors"
          >
            View All {projects.length} Developments
            <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {primaryProject && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Primary Flagship Bento Card */}
            <Link
              to={`/projects/${primaryProject.id}`}
              className="lg:col-span-7 group relative rounded-[10px] overflow-hidden min-h-[400px] lg:min-h-[480px] border border-[#E8DFD1] bg-[#143326] flex flex-col justify-end"
            >
              <SafeImage
                src={primaryProject.coverImage}
                alt={primaryProject.name}
                fallbackType="project"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1F2421]/95 via-[#1F2421]/40 to-transparent" />
              <div className="relative z-10 p-6 sm:p-8 text-white">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-[10px] bg-[#C5A059] text-[#1F2421] text-xs font-semibold">
                    Flagship {primaryProject.category}
                  </span>
                  <span className="px-2.5 py-1 rounded-[10px] bg-white/15 text-white text-xs">
                    {primaryProject.totalAcres} Acres
                  </span>
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl font-semibold">
                  {primaryProject.name}
                </h3>
                <p className="mt-2 text-sm text-[#E8DFD1] max-w-lg line-clamp-2">
                  {primaryProject.description}
                </p>
                <div className="mt-5 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs text-[#E6D3A3]">
                    <FiMapPin className="w-3.5 h-3.5" />
                    {primaryProject.location}
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-white group-hover:text-[#E6D3A3] transition-colors">
                    Starting {formatCurrency(primaryProject.startingPrice)}
                    <FiArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </Link>

            {/* Two Stacked Secondary Bento Cards */}
            <div className="lg:col-span-5 grid grid-cols-1 gap-6">
              {secondaryProjects.map((proj) => (
                <Link
                  key={proj.id}
                  to={`/projects/${proj.id}`}
                  className="group bg-white border border-[#E8DFD1] rounded-[10px] overflow-hidden flex flex-col sm:flex-row hover:border-[#1B4332]/40 transition-all"
                >
                  <div className="sm:w-44 h-48 sm:h-auto shrink-0 relative overflow-hidden bg-[#F4EFE6]">
                    <SafeImage
                      src={proj.coverImage}
                      alt={proj.name}
                      fallbackType="project"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9F7D38]">
                          {proj.category}
                        </span>
                        <span className="text-xs text-[#66706A]">{proj.totalAcres} Acres</span>
                      </div>
                      <h3 className="font-serif text-2xl font-semibold text-[#1F2421] mt-1 group-hover:text-[#1B4332] transition-colors">
                        {proj.name}
                      </h3>
                      <p className="mt-1.5 text-xs text-[#66706A] flex items-center gap-1">
                        <FiMapPin className="w-3 h-3 text-[#9F7D38]" />
                        {proj.location}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#F4EFE6] flex items-center justify-between">
                      <span className="text-sm font-semibold text-[#1B4332] tabular-nums">
                        From {formatCurrency(proj.startingPrice)}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1F2421] group-hover:text-[#1B4332]">
                        Explore <FiArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 4. AVAILABLE PLOTS SHOWCASE */}
      <section className="bg-[#F4EFE6]/70 border-y border-[#E8DFD1] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9F7D38]">
                Live Inventory
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F2421] mt-1.5">
                Ready-for-Registration Plots
              </h2>
            </div>
            <Link
              to="/plots"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] bg-white border border-[#D9CEBC] text-xs font-semibold text-[#1F2421] hover:border-[#1B4332] hover:text-[#1B4332] transition-colors"
            >
              Browse All {plots.length} Plots
              <FiArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {availableShowcasePlots.map((plot) => (
              <PlotCard
                key={plot.id}
                plot={plot}
                onQuickEnquire={(selected) => setEnquirePlot(selected)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. RESIDENTIAL, COMMERCIAL & INDUSTRIAL CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9F7D38]">
            Asset Classes
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F2421] mt-1.5">
            Land Solutions Across Three Core Verticals
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              cat: 'Residential',
              title: 'Residential Villa Plots',
              desc: 'Gated communities with tree-lined 40ft roads, clubhouses, underground power, and Vaastu-aligned orientations.',
              image:
                'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
            },
            {
              cat: 'Commercial',
              title: 'Commercial Boulevards',
              desc: 'High-FSI arterial corner plots tailored for flagship retail, corporate offices, clinics, and hospitality hubs.',
              image:
                'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80',
            },
            {
              cat: 'Industrial',
              title: 'Industrial & Logistics Parks',
              desc: 'Heavy-axle 80ft concrete corridors with HT power feeders and weighbridge infrastructure for warehousing & manufacturing.',
              image:
                'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80',
            },
          ].map((item) => {
            const countObj = categoryCounts.find((c) => c.category === item.cat);
            return (
              <Link
                key={item.cat}
                to={`/plots?category=${item.cat}`}
                className="group relative rounded-[10px] overflow-hidden border border-[#E8DFD1] bg-white flex flex-col"
              >
                <div className="h-48 overflow-hidden relative bg-[#F4EFE6]">
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-[10px] bg-[#1F2421]/85 text-white text-xs font-medium tabular-nums">
                    {countObj?.available ?? 0} Available / {countObj?.total ?? 0} Total
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#1F2421] group-hover:text-[#1B4332] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#4A524D] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B4332] group-hover:text-[#9F7D38]">
                    Filter {item.cat} Plots
                    <FiArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 6. WHY CHOOSE US (Architectural Split Layout) */}
      <section className="bg-white border-y border-[#E8DFD1] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9F7D38]">
              The Landora Standard
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F2421] mt-2 leading-tight">
              Institutional Diligence Applied to Private Land Ownership
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#4A524D] leading-relaxed">
              Acquiring land demands clarity before commitment. Every Landora parcel undergoes
              a 30-year title audit, complete infrastructure delivery, and transparent digital demarcation.
            </p>
            <div className="mt-7">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] bg-[#1B4332] text-white text-sm font-semibold hover:bg-[#143326] transition-colors"
              >
                Our Governance &amp; Heritage
                <FiArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              {
                icon: FiShield,
                title: '30-Year Clear Title Audit',
                text: 'Verified RERA registration, non-agricultural conversion orders, and bank-approved legal dossiers upfront.',
              },
              {
                icon: FiLayers,
                title: 'Pre-Delivered Infrastructure',
                text: 'Concrete avenues, underground electrical ducts, and water lines completed before plot registration.',
              },
              {
                icon: FiCompass,
                title: 'Digital Plot Demarcation',
                text: 'Surveyed boundary pillars matched 1:1 with our interactive master layout and CAD site plans.',
              },
              {
                icon: FiTrendingUp,
                title: 'Growth-Corridor Selection',
                text: 'Sites chosen strictly adjacent to ring roads, expressways, and upcoming employment hubs.',
              },
            ].map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="p-6 rounded-[10px] bg-[#FAF9F6] border border-[#E8DFD1]"
                >
                  <div className="w-10 h-10 rounded-[10px] bg-[#1B4332] text-[#E6D3A3] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#1F2421] mt-4">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4A524D] leading-relaxed">
                    {pillar.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. INTERACTIVE PLOT LAYOUT PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="bg-[#1F2421] text-white rounded-[10px] p-6 sm:p-10 lg:p-12 border border-[#2C332F] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-5">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
              Interactive Master Plan
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight">
              Inspect Every Plot Status Before You Visit
            </h2>
            <p className="text-sm text-[#D9CEBC] leading-relaxed">
              Click any parcel in the live master plan preview below to check real-time availability,
              dimensions, and guide pricing—or launch the full interactive blueprint.
            </p>

            {/* Status Legend */}
            <div className="flex flex-wrap gap-4 text-xs pt-1">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                Available ({stats.availablePlots})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                Booked ({stats.bookedPlots})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                Sold ({stats.soldPlots})
              </span>
            </div>

            {activePreviewPlot && (
              <div className="p-4 rounded-[10px] bg-white/8 border border-white/15 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[#E6D3A3] text-sm tabular-nums">
                    Plot {activePreviewPlot.plotNumber}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded-[10px] bg-white/10">
                    {activePreviewPlot.status}
                  </span>
                </div>
                <p className="text-xs text-[#D9CEBC]">{activePreviewPlot.projectName}</p>
                <div className="flex items-center justify-between text-xs pt-1 border-t border-white/10">
                  <span className="tabular-nums">
                    {activePreviewPlot.area} sq.ft ({activePreviewPlot.dimensions})
                  </span>
                  <span className="font-semibold text-white tabular-nums">
                    {formatCurrency(activePreviewPlot.price)}
                  </span>
                </div>
              </div>
            )}

            <Link
              to="/plot-layout"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] bg-[#C5A059] text-[#1F2421] text-sm font-semibold hover:bg-[#D4B472] transition-colors"
            >
              Launch Full Interactive Plot Layout
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Interactive SVG Blueprint Preview */}
          <div className="lg:col-span-7 bg-[#143326] rounded-[10px] p-5 border border-white/10">
            <div className="flex items-center justify-between text-xs text-[#E6D3A3] mb-3">
              <span>Sector A — Emerald Grove Blueprint Preview</span>
              <span className="font-mono text-[11px] text-white/60">Click parcel to inspect</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {previewPlots.map((p) => {
                const isSelected = activePreviewPlot?.id === p.id;
                const statusColor =
                  p.status === 'Available'
                    ? 'bg-emerald-600/25 border-emerald-400/60 hover:bg-emerald-600/40'
                    : p.status === 'Booked'
                    ? 'bg-amber-500/25 border-amber-400/60 hover:bg-amber-500/40'
                    : 'bg-rose-600/25 border-rose-400/60 hover:bg-rose-600/40';
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActivePreviewPlot(p)}
                    className={`p-3 rounded-[10px] border text-left transition-all cursor-pointer ${statusColor} ${
                      isSelected ? 'ring-2 ring-[#C5A059] scale-[1.02]' : ''
                    }`}
                  >
                    <span className="block text-xs font-bold text-white tabular-nums">
                      {p.plotNumber}
                    </span>
                    <span className="block text-[11px] text-white/75 mt-1 tabular-nums">
                      {p.area} sq.ft
                    </span>
                    <span className="block text-[10px] uppercase tracking-wider text-[#E6D3A3] mt-1.5">
                      {p.status}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="mt-4 h-7 rounded-[10px] bg-[#2C332F] border border-white/10 flex items-center justify-center text-[11px] tracking-[0.2em] uppercase text-white/60">
              40 FT Central Avenue Spine Road
            </div>
          </div>
        </div>
      </section>

      {/* 8. COMPANY ACHIEVEMENTS & STATISTICS */}
      <section className="bg-[#1B4332] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {COMPANY_ACHIEVEMENTS.map((item) => (
            <div key={item.label} className="border-l border-[#C5A059]/40 pl-5">
              <div className="font-serif text-4xl sm:text-5xl font-semibold text-[#E6D3A3] tabular-nums">
                {item.value}
              </div>
              <div className="text-sm font-semibold text-white mt-2">{item.label}</div>
              <div className="text-xs text-[#D9CEBC] mt-1">{item.detail}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. PROJECT LOCATIONS & CONNECTIVITY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9F7D38]">
              Strategic Footprint
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F2421] mt-1.5">
              High-Growth Development Corridors
            </h2>
          </div>
          <Link
            to="/projects"
            className="text-sm font-semibold text-[#1B4332] hover:text-[#9F7D38] inline-flex items-center gap-1.5"
          >
            Inspect Regional Projects
            <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {CORRIDOR_LOCATIONS.map((corridor) => (
            <div
              key={corridor.city}
              className="p-6 rounded-[10px] bg-white border border-[#E8DFD1] flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#1B4332]/40 transition-colors"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9F7D38]">
                  <FiMapPin className="w-3.5 h-3.5" />
                  {corridor.city}
                </span>
                <h3 className="font-serif text-xl font-semibold text-[#1F2421] mt-1">
                  {corridor.projects}
                </h3>
                <p className="text-xs text-[#4A524D] mt-1.5">{corridor.growthNote}</p>
              </div>
              <div className="sm:text-right shrink-0">
                <span className="inline-block px-3 py-1.5 rounded-[10px] bg-[#F4EFE6] text-[#1B4332] text-xs font-semibold">
                  {corridor.connectivity}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 10. CUSTOMER TESTIMONIALS */}
      <section className="bg-[#F4EFE6]/75 border-y border-[#E8DFD1] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9F7D38]">
              Client Perspectives
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F2421] mt-1.5">
              Trusted by Homeowners &amp; Institutional Buyers
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.id}
                className="bg-white border border-[#E8DFD1] rounded-[10px] p-6 flex flex-col justify-between"
              >
                <div>
                  <FaQuoteLeft className="w-5 h-5 text-[#C5A059] mb-4" />
                  <p className="text-sm text-[#4A524D] leading-relaxed italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <footer className="mt-6 pt-4 border-t border-[#F4EFE6]">
                  <div className="font-semibold text-sm text-[#1F2421]">{t.name}</div>
                  <div className="text-xs text-[#66706A] mt-0.5">{t.role}</div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FAQ SECTION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center mb-10">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9F7D38]">
            Buyer Advisory
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F2421] mt-1.5">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq) => {
            const isOpen = openFaq === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white border border-[#E8DFD1] rounded-[10px] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#FAF9F6] transition-colors cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-sm sm:text-base text-[#1F2421]">
                    {faq.question}
                  </span>
                  <FiChevronDown
                    className={`w-4 h-4 text-[#1B4332] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-sm text-[#4A524D] leading-relaxed border-t border-[#F4EFE6] pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 12. CONTACT CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="bg-[#1B4332] text-white rounded-[10px] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#E6D3A3] mb-2">
              <FiCheckCircle className="w-3.5 h-3.5" />
              Private Site Inspection
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold">
              Ready to Walk Your Preferred Plot?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#D9CEBC]">
              Schedule a guided site tour with our legal &amp; land advisory team, or request a
              customized master-plan dossier.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/contact"
              className="px-6 py-3.5 rounded-[10px] bg-[#C5A059] text-[#1F2421] text-sm font-semibold hover:bg-[#D4B472] transition-colors"
            >
              Book Consultation
            </Link>
            <a
              href={buildWhatsAppLink(
                settings.whatsappNumber,
                'Hello Landora Estates, I would like to schedule a site tour.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[10px] bg-white/10 border border-white/25 text-white text-sm font-semibold hover:bg-white/20 transition-colors"
            >
              <FaWhatsapp className="w-4 h-4 text-[#E6D3A3]" />
              WhatsApp Desk
            </a>
          </div>
        </div>
      </section>

      {/* Quick Enquire Modal */}
      <EnquiryFormModal
        isOpen={Boolean(enquirePlot)}
        onClose={() => setEnquirePlot(null)}
        projectId={enquirePlot?.projectId}
        projectName={enquirePlot?.projectName}
        plotId={enquirePlot?.id}
        plotNumber={enquirePlot?.plotNumber}
        source="Homepage Showcase"
      />
    </div>
  );
}
