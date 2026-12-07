import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  FiFilter,
  FiGrid,
  FiList,
  FiRotateCcw,
  FiSearch,
  FiChevronLeft,
  FiChevronRight,
} from 'react-icons/fi';
import { useLandora } from '../context/useLandora';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useDebounce } from '../hooks/useDebounce';
import PlotCard from '../components/PlotCard';
import EnquiryFormModal from '../components/EnquiryFormModal';

const ITEMS_PER_PAGE = 9;

export default function PlotsPage() {
  useDocumentTitle('All Plots & Land Inventory');
  const { plots, projects } = useLandora();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [location, setLocation] = useState(searchParams.get('location') || 'All');
  const [budget, setBudget] = useState(searchParams.get('budget') || 'All');
  const [areaRange, setAreaRange] = useState('All');
  const [status, setStatus] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState('grid');
  const [pageState, setPageState] = useState({ key: '', num: 1 });
  const [enquirePlot, setEnquirePlot] = useState(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const debouncedQuery = useDebounce(query, 200);

  const uniqueLocations = useMemo(() => {
    const cities = Array.from(new Set(projects.map((p) => p.city)));
    return cities;
  }, [projects]);

  const filteredPlots = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();

    const filtered = plots.filter((plot) => {
      if (q) {
        const hay = `${plot.plotNumber} ${plot.projectName} ${plot.location} ${plot.category} ${plot.dimensions}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (category !== 'All' && plot.category !== category) return false;
      if (
        location !== 'All' &&
        !plot.location.toLowerCase().includes(location.toLowerCase())
      ) {
        return false;
      }
      if (status !== 'All' && plot.status !== status) return false;

      if (budget === 'under-60l' && plot.price >= 6000000) return false;
      if (budget === '60l-1.5cr' && (plot.price < 6000000 || plot.price > 15000000)) {
        return false;
      }
      if (budget === 'above-1.5cr' && plot.price <= 15000000) return false;

      if (areaRange === 'under-2200' && plot.area >= 2200) return false;
      if (areaRange === '2200-4000' && (plot.area < 2200 || plot.area > 4000)) {
        return false;
      }
      if (areaRange === 'above-4000' && plot.area <= 4000) return false;

      return true;
    });

    const sorted = [...filtered];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'area-asc') sorted.sort((a, b) => a.area - b.area);
    else if (sortBy === 'area-desc') sorted.sort((a, b) => b.area - a.area);

    return sorted;
  }, [plots, debouncedQuery, category, location, status, budget, areaRange, sortBy]);

  const filterKey = `${debouncedQuery}|${category}|${location}|${status}|${budget}|${areaRange}|${sortBy}`;
  const totalPages = Math.max(1, Math.ceil(filteredPlots.length / ITEMS_PER_PAGE));
  const rawPage = pageState.key === filterKey ? pageState.num : 1;
  const safePage = Math.min(rawPage, totalPages);
  const setPage = (updater) => {
    const nextNum = typeof updater === 'function' ? updater(safePage) : updater;
    setPageState({ key: filterKey, num: nextNum });
  };

  const paginatedPlots = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredPlots.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredPlots, safePage]);

  const resetFilters = () => {
    setQuery('');
    setCategory('All');
    setLocation('All');
    setBudget('All');
    setAreaRange('All');
    setStatus('All');
    setSortBy('featured');
    setPage(1);
    setSearchParams({});
  };

  const hasActiveFilters =
    query ||
    category !== 'All' ||
    location !== 'All' ||
    budget !== 'All' ||
    areaRange !== 'All' ||
    status !== 'All';

  return (
    <div className="bg-[#FAF9F6] min-h-screen">
      {/* Page Header */}
      <section className="bg-[#1B4332] text-white py-12 border-b border-[#143326]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E6D3A3]">
              Verified Land Inventory
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold mt-1.5">
              Available &amp; Curated Plots
            </h1>
            <p className="mt-2 text-sm text-[#D9CEBC] max-w-xl">
              Explore residential villa parcels, commercial boulevard plots, and industrial
              logistics sites with real-time availability status.
            </p>
          </div>
          <div className="text-sm text-[#E6D3A3] tabular-nums font-medium">
            Showing {filteredPlots.length} of {plots.length} total parcels
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {/* Search & Toolbar */}
        <div className="bg-white border border-[#E8DFD1] rounded-[10px] p-4 sm:p-5 mb-6 space-y-4">
          <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
            <div className="relative flex-1">
              <FiSearch className="w-4 h-4 text-[#66706A] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by plot number (EG-101), project name, city, or dimensions..."
                className="w-full pl-10 pr-4 py-2.5 text-sm rounded-[10px] border border-[#D9CEBC] bg-[#FAF9F6] focus:outline-none focus:border-[#1B4332]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen((v) => !v)}
                className="lg:hidden inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-[10px] border border-[#D9CEBC] text-xs font-semibold text-[#1F2421]"
              >
                <FiFilter className="w-3.5 h-3.5" />
                Filters
              </button>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort plots"
                className="px-3.5 py-2.5 text-xs font-semibold rounded-[10px] border border-[#D9CEBC] bg-[#FAF9F6] text-[#1F2421] focus:outline-none focus:border-[#1B4332]"
              >
                <option value="featured">Sort: Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="area-asc">Area: Smallest First</option>
                <option value="area-desc">Area: Largest First</option>
              </select>

              <div className="inline-flex rounded-[10px] border border-[#D9CEBC] p-0.5 bg-[#FAF9F6]">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-[8px] transition-colors cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-[#1B4332] text-white'
                      : 'text-[#66706A] hover:text-[#1F2421]'
                  }`}
                  aria-label="Grid view"
                >
                  <FiGrid className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-[8px] transition-colors cursor-pointer ${
                    viewMode === 'list'
                      ? 'bg-[#1B4332] text-white'
                      : 'text-[#66706A] hover:text-[#1F2421]'
                  }`}
                  aria-label="List view"
                >
                  <FiList className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Filter Dropdowns */}
          <div
            className={`${
              mobileFiltersOpen ? 'grid' : 'hidden lg:grid'
            } grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 pt-3 border-t border-[#F4EFE6]`}
          >
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#66706A] mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-[10px] border border-[#D9CEBC] bg-white focus:outline-none focus:border-[#1B4332]"
              >
                <option value="All">All Categories</option>
                <option value="Residential">Residential</option>
                <option value="Commercial">Commercial</option>
                <option value="Industrial">Industrial</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#66706A] mb-1">
                Location
              </label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-[10px] border border-[#D9CEBC] bg-white focus:outline-none focus:border-[#1B4332]"
              >
                <option value="All">All Cities</option>
                {uniqueLocations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#66706A] mb-1">
                Budget
              </label>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-[10px] border border-[#D9CEBC] bg-white focus:outline-none focus:border-[#1B4332]"
              >
                <option value="All">Any Price</option>
                <option value="under-60l">Under ₹60 L</option>
                <option value="60l-1.5cr">₹60 L – ₹1.5 Cr</option>
                <option value="above-1.5cr">Above ₹1.5 Cr</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#66706A] mb-1">
                Plot Area
              </label>
              <select
                value={areaRange}
                onChange={(e) => setAreaRange(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-[10px] border border-[#D9CEBC] bg-white focus:outline-none focus:border-[#1B4332]"
              >
                <option value="All">Any Area</option>
                <option value="under-2200">Under 2,200 sq.ft</option>
                <option value="2200-4000">2,200 – 4,000 sq.ft</option>
                <option value="above-4000">Above 4,000 sq.ft</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#66706A] mb-1">
                Availability
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-[10px] border border-[#D9CEBC] bg-white focus:outline-none focus:border-[#1B4332]"
              >
                <option value="All">All Statuses</option>
                <option value="Available">Available</option>
                <option value="Booked">Booked</option>
                <option value="Sold">Sold</option>
              </select>
            </div>

            <div className="flex items-end">
              <button
                type="button"
                onClick={resetFilters}
                disabled={!hasActiveFilters}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-[10px] border border-[#D9CEBC] text-xs font-semibold text-[#1F2421] hover:bg-[#F4EFE6] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <FiRotateCcw className="w-3.5 h-3.5" />
                Reset Filters
              </button>
            </div>
          </div>
        </div>

        {/* Listings */}
        {paginatedPlots.length === 0 ? (
          <div className="bg-white border border-[#E8DFD1] rounded-[10px] p-12 text-center">
            <h3 className="font-serif text-2xl font-semibold text-[#1F2421]">
              No matching land parcels found
            </h3>
            <p className="text-sm text-[#4A524D] mt-2">
              Try broadening your budget, area, or availability filters to view more plots.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#1B4332] text-white text-sm font-semibold hover:bg-[#143326]"
            >
              <FiRotateCcw className="w-4 h-4" />
              Reset All Filters
            </button>
          </div>
        ) : (
          <div
            className={
              viewMode === 'grid'
                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                : 'space-y-5'
            }
          >
            {paginatedPlots.map((plot) => (
              <PlotCard
                key={plot.id}
                plot={plot}
                view={viewMode}
                onQuickEnquire={(selected) => setEnquirePlot(selected)}
              />
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#E8DFD1] pt-6">
            <p className="text-xs text-[#66706A] tabular-nums">
              Page {safePage} of {totalPages} ({filteredPlots.length} matching plots)
            </p>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={safePage === 1}
                className="p-2 rounded-[10px] border border-[#D9CEBC] bg-white text-[#1F2421] hover:bg-[#F4EFE6] disabled:opacity-40 cursor-pointer"
                aria-label="Previous page"
              >
                <FiChevronLeft className="w-4 h-4" />
              </button>
              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => setPage(pageNum)}
                  className={`w-9 h-9 rounded-[10px] text-xs font-semibold transition-colors cursor-pointer ${
                    pageNum === safePage
                      ? 'bg-[#1B4332] text-white'
                      : 'bg-white border border-[#D9CEBC] text-[#1F2421] hover:bg-[#F4EFE6]'
                  }`}
                >
                  {pageNum}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={safePage === totalPages}
                className="p-2 rounded-[10px] border border-[#D9CEBC] bg-white text-[#1F2421] hover:bg-[#F4EFE6] disabled:opacity-40 cursor-pointer"
                aria-label="Next page"
              >
                <FiChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      <EnquiryFormModal
        isOpen={Boolean(enquirePlot)}
        onClose={() => setEnquirePlot(null)}
        projectId={enquirePlot?.projectId}
        projectName={enquirePlot?.projectName}
        plotId={enquirePlot?.id}
        plotNumber={enquirePlot?.plotNumber}
        source="Plot Inventory Listing"
      />
    </div>
  );
}
