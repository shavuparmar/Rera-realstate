import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  FiArrowUpRight,
  FiCompass,
  FiMaximize2,
  FiMinus,
  FiPlus,
  FiRotateCcw,
  FiMapPin,
} from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { useLandora } from '../context/useLandora';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { CategoryBadge, PlotStatusBadge } from '../components/StatusBadge';
import EnquiryFormModal from '../components/EnquiryFormModal';
import { buildWhatsAppLink, formatArea, formatCurrency } from '../utils/formatters';

const STATUS_COLORS = {
  Available: {
    fill: '#DCFCE7',
    fillHover: '#BBF7D0',
    stroke: '#15803D',
    badge: '#16A34A',
    text: '#14532D',
  },
  Booked: {
    fill: '#FFEDD5',
    fillHover: '#FED7AA',
    stroke: '#EA580C',
    badge: '#F97316',
    text: '#7C2D12',
  },
  Sold: {
    fill: '#FEE2E2',
    fillHover: '#FECACA',
    stroke: '#DC2626',
    badge: '#EF4444',
    text: '#7F1D1D',
  },
};

export default function PlotLayoutPage() {
  useDocumentTitle('Interactive Master Plot Layout');
  const { projects, plots, settings } = useLandora();
  const [searchParams, setSearchParams] = useSearchParams();

  const paramProj = searchParams.get('project');
  const [selectedProjectIdState, setSelectedProjectIdState] = useState(
    paramProj || projects[0]?.id || ''
  );
  const [statusFilter, setStatusFilter] = useState('All');
  const [zoom, setZoom] = useState(1);
  const [hoveredPlotId, setHoveredPlotId] = useState(null);
  const [selectedPlotId, setSelectedPlotId] = useState(null);
  const [enquireModalOpen, setEnquireModalOpen] = useState(false);

  const selectedProject =
    projects.find((p) => p.id === (paramProj || selectedProjectIdState)) ||
    projects[0];

  const projectPlots = useMemo(() => {
    if (!selectedProject) return [];
    return plots.filter((p) => p.projectId === selectedProject.id);
  }, [plots, selectedProject]);

  const selectedPlot =
    projectPlots.find((p) => p.id === selectedPlotId) || projectPlots[0] || null;

  const counts = useMemo(() => {
    return {
      total: projectPlots.length,
      Available: projectPlots.filter((p) => p.status === 'Available').length,
      Booked: projectPlots.filter((p) => p.status === 'Booked').length,
      Sold: projectPlots.filter((p) => p.status === 'Sold').length,
    };
  }, [projectPlots]);

  // Compute SVG layout geometry dynamically for any number of plots in the project
  const layoutGeometry = useMemo(() => {
    const cols = 4;
    const plotW = 165;
    const plotH = 120;
    const gapX = 24;
    const roadH = 56;
    const marginX = 60;
    const marginY = 70;

    const topRowCount = Math.ceil(projectPlots.length / 2);
    const numCols = Math.max(cols, Math.ceil(projectPlots.length / 2));

    const svgWidth = Math.max(880, marginX * 2 + numCols * plotW + (numCols - 1) * gapX);
    const svgHeight = marginY * 2 + plotH * 2 + roadH + 95;

    const positioned = projectPlots.map((plot, idx) => {
      const isTopBank = idx < topRowCount;
      const colIdx = isTopBank ? idx : idx - topRowCount;
      const x = marginX + colIdx * (plotW + gapX);
      const y = isTopBank ? marginY : marginY + plotH + roadH;
      return { plot, x, y, w: plotW, h: plotH, isTopBank };
    });

    return {
      svgWidth,
      svgHeight,
      marginX,
      marginY,
      plotH,
      roadH,
      positioned,
    };
  }, [projectPlots]);

  const handleProjectChange = (projId) => {
    setSelectedProjectIdState(projId);
    setSearchParams({ project: projId });
    setZoom(1);
  };

  return (
    <div className="bg-[#FAF9F6] min-h-screen pb-16">
      {/* Header Bar */}
      <section className="bg-[#1B4332] text-white py-10 border-b border-[#143326]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E6D3A3]">
              Interactive Site Blueprint
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold mt-1">
              Master Plot Layout Explorer
            </h1>
            <p className="mt-1.5 text-sm text-[#D9CEBC] max-w-2xl">
              Select a development and click any numbered parcel on the blueprint to inspect live
              status, dimensions, facing, and pricing.
            </p>
          </div>

          <div className="w-full lg:w-80">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#E6D3A3] mb-1.5">
              Active Development Plan
            </label>
            <select
              value={selectedProject?.id || ''}
              onChange={(e) => handleProjectChange(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-[10px] bg-white text-[#1F2421] text-sm font-semibold focus:outline-none"
            >
              {projects.map((proj) => (
                <option key={proj.id} value={proj.id}>
                  {proj.name} ({proj.city})
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Controls & Status Legend */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
        <div className="bg-white border border-[#E8DFD1] rounded-[10px] p-4 flex flex-wrap items-center justify-between gap-4">
          {/* Status Legend & Filter */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#66706A] mr-1">
              Status Legend:
            </span>
            {[
              { key: 'All', label: `All (${counts.total})`, dot: 'bg-[#1F2421]' },
              { key: 'Available', label: `Available (${counts.Available})`, dot: 'bg-emerald-600' },
              { key: 'Booked', label: `Booked (${counts.Booked})`, dot: 'bg-orange-500' },
              { key: 'Sold', label: `Sold (${counts.Sold})`, dot: 'bg-red-600' },
            ].map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setStatusFilter(item.key)}
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-[10px] text-xs font-semibold border transition-colors cursor-pointer ${
                  statusFilter === item.key
                    ? 'bg-[#1B4332] text-white border-[#1B4332]'
                    : 'bg-[#FAF9F6] text-[#1F2421] border-[#E8DFD1] hover:bg-[#F4EFE6]'
                }`}
              >
                <span className={`w-2.5 h-2.5 rounded-full ${item.dot}`} />
                {item.label}
              </button>
            ))}
          </div>

          {/* Zoom Controls */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-[#66706A] tabular-nums mr-1">
              Zoom: {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.7, Number((z - 0.15).toFixed(2))))}
              className="p-2 rounded-[10px] border border-[#D9CEBC] bg-[#FAF9F6] text-[#1F2421] hover:bg-[#F4EFE6] cursor-pointer"
              aria-label="Zoom out"
            >
              <FiMinus className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.6, Number((z + 0.15).toFixed(2))))}
              className="p-2 rounded-[10px] border border-[#D9CEBC] bg-[#FAF9F6] text-[#1F2421] hover:bg-[#F4EFE6] cursor-pointer"
              aria-label="Zoom in"
            >
              <FiPlus className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              className="inline-flex items-center gap-1 px-2.5 py-2 rounded-[10px] border border-[#D9CEBC] bg-[#FAF9F6] text-xs font-semibold text-[#1F2421] hover:bg-[#F4EFE6] cursor-pointer"
              title="Reset zoom"
            >
              <FiRotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>

        {/* Main Split Layout: SVG Blueprint + Side Panel */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive SVG Blueprint Canvas */}
          <div className="lg:col-span-8 bg-white border border-[#E8DFD1] rounded-[10px] p-4 sm:p-5 overflow-hidden">
            <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[#F4EFE6] text-xs text-[#66706A]">
              <div className="flex items-center gap-2 font-medium text-[#1F2421]">
                <FiMapPin className="w-3.5 h-3.5 text-[#9F7D38]" />
                <span>{selectedProject?.name}</span>
                <span className="text-[#66706A]">— {selectedProject?.location}</span>
              </div>
              <span className="hidden sm:inline font-mono text-[11px]">
                RERA: {selectedProject?.reraId}
              </span>
            </div>

            {projectPlots.length === 0 ? (
              <div className="py-20 text-center text-sm text-[#66706A]">
                No plots are currently mapped to this project.
              </div>
            ) : (
              <div className="overflow-auto rounded-[10px] border border-[#E8DFD1] bg-[#F7F4ED] p-3 max-h-[560px]">
                <svg
                  viewBox={`0 0 ${layoutGeometry.svgWidth} ${layoutGeometry.svgHeight}`}
                  style={{
                    width: `${zoom * 100}%`,
                    minWidth: '640px',
                    height: 'auto',
                  }}
                  className="select-none transition-all duration-200"
                  role="img"
                  aria-label={`Interactive master layout for ${selectedProject?.name}`}
                >
                  <defs>
                    <pattern
                      id="landora-grid"
                      width="24"
                      height="24"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 24 0 L 0 0 0 24"
                        fill="none"
                        stroke="#E2DACB"
                        strokeWidth="0.7"
                      />
                    </pattern>
                  </defs>

                  {/* Blueprint background & subtle architectural grid */}
                  <rect
                    width={layoutGeometry.svgWidth}
                    height={layoutGeometry.svgHeight}
                    rx="10"
                    fill="#FAF8F3"
                  />
                  <rect
                    width={layoutGeometry.svgWidth}
                    height={layoutGeometry.svgHeight}
                    rx="10"
                    fill="url(#landora-grid)"
                  />

                  {/* Outer Compound Perimeter */}
                  <rect
                    x="22"
                    y="22"
                    width={layoutGeometry.svgWidth - 44}
                    height={layoutGeometry.svgHeight - 44}
                    rx="8"
                    fill="none"
                    stroke="#1B4332"
                    strokeWidth="2"
                    strokeDasharray="6 4"
                  />

                  {/* Top Sector Header & Compass */}
                  <text
                    x="58"
                    y="48"
                    fill="#1B4332"
                    fontSize="13"
                    fontWeight="700"
                    letterSpacing="2"
                  >
                    PHASE I — SURVEYED PARCEL BLOCK
                  </text>

                  {/* North Compass Rose */}
                  <g transform={`translate(${layoutGeometry.svgWidth - 76}, 46)`}>
                    <circle cx="0" cy="0" r="16" fill="#1B4332" />
                    <path d="M0 -10 L4 4 L0 1 L-4 4 Z" fill="#C5A059" />
                    <text
                      x="0"
                      y="12"
                      textAnchor="middle"
                      fill="#FAF9F6"
                      fontSize="7"
                      fontWeight="700"
                    >
                      N
                    </text>
                  </g>

                  {/* Main Spine Avenue Road */}
                  <g>
                    <rect
                      x="24"
                      y={layoutGeometry.marginY + layoutGeometry.plotH + 10}
                      width={layoutGeometry.svgWidth - 48}
                      height={layoutGeometry.roadH - 20}
                      fill="#2C332F"
                      rx="4"
                    />
                    <line
                      x1="44"
                      y1={
                        layoutGeometry.marginY +
                        layoutGeometry.plotH +
                        layoutGeometry.roadH / 2
                      }
                      x2={layoutGeometry.svgWidth - 44}
                      y2={
                        layoutGeometry.marginY +
                        layoutGeometry.plotH +
                        layoutGeometry.roadH / 2
                      }
                      stroke="#E6D3A3"
                      strokeWidth="1.5"
                      strokeDasharray="10 10"
                    />
                    <text
                      x={layoutGeometry.svgWidth / 2}
                      y={
                        layoutGeometry.marginY +
                        layoutGeometry.plotH +
                        layoutGeometry.roadH / 2 +
                        4
                      }
                      textAnchor="middle"
                      fill="#FAF9F6"
                      fontSize="10"
                      fontWeight="600"
                      letterSpacing="3"
                    >
                      {selectedProject?.category === 'Industrial'
                        ? '80 FT HEAVY-AXLE CONCRETE SPINE ROAD'
                        : selectedProject?.category === 'Commercial'
                        ? '60 FT ARTERIAL COMMERCIAL BOULEVARD'
                        : '40 FT TREE-LINED CENTRAL AVENUE'}
                    </text>
                  </g>

                  {/* Green Reserve / Clubhouse Strip at Bottom */}
                  <g>
                    <rect
                      x={layoutGeometry.marginX}
                      y={layoutGeometry.svgHeight - 78}
                      width={layoutGeometry.svgWidth - layoutGeometry.marginX * 2}
                      height="36"
                      rx="6"
                      fill="#E7F0EC"
                      stroke="#2D6A4F"
                      strokeWidth="1.2"
                    />
                    <text
                      x={layoutGeometry.svgWidth / 2}
                      y={layoutGeometry.svgHeight - 56}
                      textAnchor="middle"
                      fill="#1B4332"
                      fontSize="11"
                      fontWeight="600"
                      letterSpacing="1.5"
                    >
                      LANDSCAPED GREEN BUFFER &amp; UTILITY CORRIDOR
                    </text>
                  </g>

                  {/* Individual Interactive Plots */}
                  {layoutGeometry.positioned.map(({ plot, x, y, w, h }) => {
                    const palette =
                      STATUS_COLORS[plot.status] || STATUS_COLORS.Available;
                    const isSelected = selectedPlot?.id === plot.id;
                    const isHovered = hoveredPlotId === plot.id;
                    const dimmed =
                      statusFilter !== 'All' && plot.status !== statusFilter;

                    return (
                      <g
                        key={plot.id}
                        onClick={() => setSelectedPlotId(plot.id)}
                        onMouseEnter={() => setHoveredPlotId(plot.id)}
                        onMouseLeave={() => setHoveredPlotId(null)}
                        style={{
                          cursor: 'pointer',
                          opacity: dimmed ? 0.25 : 1,
                          transition: 'opacity 180ms ease',
                        }}
                      >
                        <rect
                          x={x}
                          y={y}
                          width={w}
                          height={h}
                          rx="8"
                          fill={isHovered || isSelected ? palette.fillHover : palette.fill}
                          stroke={isSelected ? '#1F2421' : palette.stroke}
                          strokeWidth={isSelected ? 3 : 1.6}
                        />

                        {/* Selection gold inner border */}
                        {isSelected && (
                          <rect
                            x={x + 4}
                            y={y + 4}
                            width={w - 8}
                            height={h - 8}
                            rx="5"
                            fill="none"
                            stroke="#C5A059"
                            strokeWidth="1.5"
                          />
                        )}

                        {/* Status Dot */}
                        <circle cx={x + w - 16} cy={y + 18} r="5" fill={palette.badge} />

                        {/* Plot Number */}
                        <text
                          x={x + 14}
                          y={y + 24}
                          fill="#1F2421"
                          fontSize="14"
                          fontWeight="700"
                        >
                          {plot.plotNumber}
                        </text>

                        {/* Dimensions & Area */}
                        <text
                          x={x + 14}
                          y={y + 48}
                          fill={palette.text}
                          fontSize="11"
                          fontWeight="600"
                        >
                          {plot.area.toLocaleString('en-IN')} sq.ft
                        </text>
                        <text x={x + 14} y={y + 65} fill="#4A524D" fontSize="10">
                          {plot.dimensions} • {plot.facing || 'East'}
                        </text>

                        {/* Price pill */}
                        <rect
                          x={x + 12}
                          y={y + h - 34}
                          width={w - 24}
                          height="22"
                          rx="5"
                          fill="#FFFFFF"
                          fillOpacity="0.88"
                        />
                        <text
                          x={x + w / 2}
                          y={y + h - 19}
                          textAnchor="middle"
                          fill="#1B4332"
                          fontSize="11"
                          fontWeight="700"
                        >
                          {formatCurrency(plot.price)}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            )}

            <p className="mt-3 text-xs text-[#66706A]">
              Tip: Click any parcel block above to inspect complete specifications or reserve a site visit.
            </p>
          </div>

          {/* Right Side Plot Inspection Panel */}
          <div className="lg:col-span-4">
            {selectedPlot ? (
              <div className="bg-white border border-[#E8DFD1] rounded-[10px] p-6 shadow-xs lg:sticky lg:top-24 animate-fade-up">
                <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#E8DFD1]">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9F7D38]">
                      Selected Parcel
                    </span>
                    <h2 className="font-serif text-3xl font-semibold text-[#1F2421] mt-0.5 tabular-nums">
                      Plot {selectedPlot.plotNumber}
                    </h2>
                    <p className="text-xs text-[#66706A] mt-0.5">
                      {selectedPlot.projectName}
                    </p>
                  </div>
                  <PlotStatusBadge status={selectedPlot.status} />
                </div>

                <div className="py-5 border-b border-[#E8DFD1] flex items-baseline justify-between">
                  <div>
                    <span className="block text-[11px] uppercase tracking-wider text-[#66706A]">
                      Guide Price
                    </span>
                    <span className="font-serif text-3xl font-semibold text-[#1B4332] tabular-nums">
                      {formatCurrency(selectedPlot.price)}
                    </span>
                  </div>
                  <CategoryBadge category={selectedPlot.category} />
                </div>

                <div className="py-5 grid grid-cols-2 gap-3 text-xs border-b border-[#E8DFD1]">
                  <div className="p-3 rounded-[10px] bg-[#FAF9F6] border border-[#E8DFD1]">
                    <span className="text-[#66706A] flex items-center gap-1">
                      <FiMaximize2 className="w-3 h-3 text-[#2D6A4F]" />
                      Total Area
                    </span>
                    <span className="block font-semibold text-sm text-[#1F2421] mt-1 tabular-nums">
                      {formatArea(selectedPlot.area)}
                    </span>
                  </div>
                  <div className="p-3 rounded-[10px] bg-[#FAF9F6] border border-[#E8DFD1]">
                    <span className="text-[#66706A]">Dimensions</span>
                    <span className="block font-semibold text-sm text-[#1F2421] mt-1 tabular-nums">
                      {selectedPlot.dimensions}
                    </span>
                  </div>
                  <div className="p-3 rounded-[10px] bg-[#FAF9F6] border border-[#E8DFD1]">
                    <span className="text-[#66706A] flex items-center gap-1">
                      <FiCompass className="w-3 h-3 text-[#9F7D38]" />
                      Facing
                    </span>
                    <span className="block font-semibold text-sm text-[#1F2421] mt-1">
                      {selectedPlot.facing || 'East'}
                    </span>
                  </div>
                  <div className="p-3 rounded-[10px] bg-[#FAF9F6] border border-[#E8DFD1]">
                    <span className="text-[#66706A]">Road Frontage</span>
                    <span className="block font-semibold text-sm text-[#1F2421] mt-1">
                      {selectedPlot.roadWidth || '40 ft'}
                    </span>
                  </div>
                </div>

                <p className="py-4 text-xs text-[#4A524D] leading-relaxed">
                  {selectedPlot.description}
                </p>

                <div className="space-y-2.5 pt-2">
                  {selectedPlot.status === 'Available' && (
                    <button
                      type="button"
                      onClick={() => setEnquireModalOpen(true)}
                      className="w-full py-3 px-4 rounded-[10px] bg-[#1B4332] text-white text-sm font-semibold hover:bg-[#143326] transition-colors cursor-pointer"
                    >
                      Enquire / Reserve Plot {selectedPlot.plotNumber}
                    </button>
                  )}

                  <Link
                    to={`/plots/${selectedPlot.id}`}
                    className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-[10px] border border-[#D9CEBC] bg-[#FAF9F6] text-xs font-semibold text-[#1F2421] hover:border-[#1B4332] transition-colors"
                  >
                    Open Full Plot Dossier
                    <FiArrowUpRight className="w-4 h-4" />
                  </Link>

                  <a
                    href={buildWhatsAppLink(
                      settings.whatsappNumber,
                      `Hello Landora Estates, I am viewing Plot ${selectedPlot.plotNumber} (${selectedPlot.area} sq.ft) on the Interactive Master Layout of ${selectedPlot.projectName}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-[10px] bg-[#F3F8F5] text-[#1B4332] text-xs font-semibold hover:bg-[#1B4332] hover:text-white transition-colors"
                  >
                    <FaWhatsapp className="w-4 h-4" />
                    WhatsApp About Plot {selectedPlot.plotNumber}
                  </a>
                </div>
              </div>
            ) : (
              <div className="bg-white border border-[#E8DFD1] rounded-[10px] p-6 text-sm text-[#66706A]">
                Select any parcel from the blueprint to inspect details.
              </div>
            )}
          </div>
        </div>
      </div>

      <EnquiryFormModal
        isOpen={enquireModalOpen}
        onClose={() => setEnquireModalOpen(false)}
        projectId={selectedPlot?.projectId}
        projectName={selectedPlot?.projectName}
        plotId={selectedPlot?.id}
        plotNumber={selectedPlot?.plotNumber}
        source="Interactive Master Layout"
      />
    </div>
  );
}
