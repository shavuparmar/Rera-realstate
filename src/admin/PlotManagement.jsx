import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiEdit2,
  FiExternalLink,
  FiEye,
  FiPlus,
  FiSearch,
  FiTrash2,
  FiX,
} from 'react-icons/fi';
import { useLandora } from '../context/useLandora';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { CategoryBadge, PlotStatusBadge } from '../components/StatusBadge';
import ConfirmModal from '../components/ConfirmModal';
import SafeImage from '../components/SafeImage';
import { formatArea, formatCurrency } from '../utils/formatters';

const EMPTY_PLOT_FORM = {
  plotNumber: '',
  projectId: '',
  category: 'Residential',
  area: 2400,
  dimensions: '40 x 60 ft',
  facing: 'East',
  roadWidth: '40 ft',
  price: 5500000,
  status: 'Available',
  cornerPlot: false,
  description: '',
  amenities: '40ft Concrete Road, Underground Power, Water Line, 24/7 Security',
  nearbyLandmarks: 'Main Highway — 3.5 km, International School — 4.0 km',
  imageUrl:
    'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
};

export default function PlotManagement() {
  useDocumentTitle('Plot Inventory Management');
  const {
    currentUser,
    plots,
    projects,
    addPlot,
    updatePlot,
    updatePlotStatus,
    deletePlot,
  } = useLandora();

  const canManage =
    currentUser?.role === 'Super Admin' || currentUser?.role === 'Manager';

  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const [formModalOpen, setFormModalOpen] = useState(false);
  const [editingPlot, setEditingPlot] = useState(null);
  const [formState, setFormState] = useState(EMPTY_PLOT_FORM);
  const [formError, setFormError] = useState('');

  const [viewingPlot, setViewingPlot] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filteredPlots = useMemo(() => {
    const q = query.trim().toLowerCase();
    return plots.filter((plot) => {
      if (q) {
        const hay = `${plot.plotNumber} ${plot.projectName} ${plot.location} ${plot.dimensions}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (categoryFilter !== 'All' && plot.category !== categoryFilter) return false;
      if (statusFilter !== 'All' && plot.status !== statusFilter) return false;
      return true;
    });
  }, [plots, query, categoryFilter, statusFilter]);

  const openAddModal = () => {
    const defaultProject = projects[0];
    setEditingPlot(null);
    setFormError('');
    setFormState({
      ...EMPTY_PLOT_FORM,
      projectId: defaultProject?.id || '',
      category: defaultProject?.category || 'Residential',
    });
    setFormModalOpen(true);
  };

  const openEditModal = (plot) => {
    setEditingPlot(plot);
    setFormError('');
    setFormState({
      plotNumber: plot.plotNumber,
      projectId: plot.projectId,
      category: plot.category,
      area: plot.area,
      dimensions: plot.dimensions,
      facing: plot.facing || 'East',
      roadWidth: plot.roadWidth || '40 ft',
      price: plot.price,
      status: plot.status,
      cornerPlot: Boolean(plot.cornerPlot),
      description: plot.description || '',
      amenities: (plot.amenities || []).join(', '),
      nearbyLandmarks: (plot.nearbyLandmarks || []).join(', '),
      imageUrl: plot.images?.[0] || EMPTY_PLOT_FORM.imageUrl,
    });
    setFormModalOpen(true);
  };

  const handleProjectSelect = (projectId) => {
    const proj = projects.find((p) => p.id === projectId);
    setFormState((prev) => ({
      ...prev,
      projectId,
      category: proj ? proj.category : prev.category,
    }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formState.plotNumber.trim() || !formState.projectId) {
      setFormError('Plot number and project selection are required.');
      return;
    }

    const payload = {
      plotNumber: formState.plotNumber.trim().toUpperCase(),
      projectId: formState.projectId,
      category: formState.category,
      area: Number(formState.area),
      dimensions: formState.dimensions.trim(),
      facing: formState.facing,
      roadWidth: formState.roadWidth,
      price: Number(formState.price),
      status: formState.status,
      cornerPlot: formState.cornerPlot,
      description:
        formState.description.trim() ||
        `Master-planned ${formState.category.toLowerCase()} parcel with surveyed boundaries and ready utility access.`,
      amenities: formState.amenities
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      nearbyLandmarks: formState.nearbyLandmarks
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      images: [formState.imageUrl.trim() || EMPTY_PLOT_FORM.imageUrl],
    };

    if (editingPlot) {
      updatePlot(editingPlot.id, payload);
    } else {
      addPlot(payload);
    }
    setFormModalOpen(false);
  };

  return (
    <div className="space-y-5">
      {/* Top Action & Filters Bar */}
      <div className="bg-white border border-[#E5E7EB] rounded-[10px] p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row gap-3 flex-1">
          <div className="relative flex-1 max-w-md">
            <FiSearch className="w-4 h-4 text-[#66706A] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search plot #, project, location..."
              className="w-full pl-10 pr-3.5 py-2 text-xs sm:text-sm rounded-[10px] border border-[#D9CEBC] bg-[#FAF9F6] focus:outline-none focus:border-[#1B4332]"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 text-xs font-medium rounded-[10px] border border-[#D9CEBC] bg-[#FAF9F6] focus:outline-none"
          >
            <option value="All">All Categories</option>
            <option value="Residential">Residential</option>
            <option value="Commercial">Commercial</option>
            <option value="Industrial">Industrial</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 text-xs font-medium rounded-[10px] border border-[#D9CEBC] bg-[#FAF9F6] focus:outline-none"
          >
            <option value="All">All Statuses</option>
            <option value="Available">Available</option>
            <option value="Booked">Booked</option>
            <option value="Sold">Sold</option>
          </select>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3">
          <span className="text-xs text-[#66706A] tabular-nums">
            {filteredPlots.length} plots shown
          </span>
          {canManage && (
            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] bg-[#1B4332] text-white text-xs font-semibold hover:bg-[#143326] transition-colors cursor-pointer"
            >
              <FiPlus className="w-4 h-4" />
              Add New Plot
            </button>
          )}
        </div>
      </div>

      {/* Plots Table */}
      <div className="bg-white border border-[#E5E7EB] rounded-[10px] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-[#FAF9F6] border-b border-[#E5E7EB] text-[#66706A] uppercase tracking-wider text-[10px]">
                <th className="py-3.5 px-4 font-semibold">Plot #</th>
                <th className="py-3.5 px-4 font-semibold">Project &amp; Location</th>
                <th className="py-3.5 px-4 font-semibold">Category</th>
                <th className="py-3.5 px-4 font-semibold">Area &amp; Size</th>
                <th className="py-3.5 px-4 font-semibold">Guide Price</th>
                <th className="py-3.5 px-4 font-semibold">Availability</th>
                <th className="py-3.5 px-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F4F2]">
              {filteredPlots.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-sm text-[#66706A]">
                    No plots match the selected filters.
                  </td>
                </tr>
              ) : (
                filteredPlots.map((plot) => (
                  <tr key={plot.id} className="hover:bg-[#FAF9F6]/70">
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-[#1F2421] tabular-nums">
                        {plot.plotNumber}
                      </div>
                      <div className="text-[11px] text-[#66706A]">{plot.facing} Facing</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-[#1F2421]">{plot.projectName}</div>
                      <div className="text-[11px] text-[#66706A]">{plot.location}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <CategoryBadge category={plot.category} />
                    </td>
                    <td className="py-3.5 px-4 tabular-nums">
                      <div className="font-semibold text-[#1F2421]">
                        {formatArea(plot.area)}
                      </div>
                      <div className="text-[11px] text-[#66706A]">{plot.dimensions}</div>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-[#1B4332] tabular-nums">
                      {formatCurrency(plot.price)}
                    </td>
                    <td className="py-3.5 px-4">
                      {canManage ? (
                        <select
                          value={plot.status}
                          onChange={(e) => updatePlotStatus(plot.id, e.target.value)}
                          aria-label={`Change status for plot ${plot.plotNumber}`}
                          className={`px-2.5 py-1 rounded-[10px] text-xs font-semibold border cursor-pointer focus:outline-none ${
                            plot.status === 'Available'
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                              : plot.status === 'Booked'
                              ? 'bg-amber-50 text-amber-800 border-amber-200'
                              : 'bg-rose-50 text-rose-800 border-rose-200'
                          }`}
                        >
                          <option value="Available">Available</option>
                          <option value="Booked">Booked</option>
                          <option value="Sold">Sold</option>
                        </select>
                      ) : (
                        <PlotStatusBadge status={plot.status} />
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => setViewingPlot(plot)}
                          className="p-2 rounded-[8px] border border-[#E5E7EB] text-[#4A524D] hover:text-[#1B4332] hover:bg-[#F3F8F5] cursor-pointer"
                          title="Inspect Plot"
                        >
                          <FiEye className="w-3.5 h-3.5" />
                        </button>
                        {canManage && (
                          <>
                            <button
                              type="button"
                              onClick={() => openEditModal(plot)}
                              className="p-2 rounded-[8px] border border-[#E5E7EB] text-[#4A524D] hover:text-[#1B4332] hover:bg-[#F3F8F5] cursor-pointer"
                              title="Edit Plot"
                            >
                              <FiEdit2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteTarget(plot)}
                              className="p-2 rounded-[8px] border border-[#E5E7EB] text-rose-600 hover:bg-rose-50 cursor-pointer"
                              title="Delete Plot"
                            >
                              <FiTrash2 className="w-3.5 h-3.5" />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Plot Modal */}
      {formModalOpen && (
        <div
          className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-black/60 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-[10px] max-w-2xl w-full p-6 shadow-2xl border border-[#E5E7EB] max-h-[92vh] overflow-y-auto animate-fade-up">
            <div className="flex items-center justify-between pb-4 border-b border-[#E5E7EB]">
              <h2 className="font-sans text-lg font-bold text-[#1F2421]">
                {editingPlot ? `Edit Plot ${editingPlot.plotNumber}` : 'Add New Land Parcel'}
              </h2>
              <button
                type="button"
                onClick={() => setFormModalOpen(false)}
                className="p-1.5 text-[#66706A] hover:text-[#1F2421]"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="mt-5 space-y-4">
              {formError && (
                <div className="p-3 rounded-[10px] bg-rose-50 text-rose-700 text-xs font-medium">
                  {formError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#4A524D] mb-1">
                    Plot Number *
                  </label>
                  <input
                    type="text"
                    value={formState.plotNumber}
                    onChange={(e) =>
                      setFormState({ ...formState, plotNumber: e.target.value })
                    }
                    placeholder="e.g. EG-109"
                    className="w-full px-3 py-2 text-sm rounded-[10px] border border-[#D9CEBC] focus:outline-none focus:border-[#1B4332]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4A524D] mb-1">
                    Project *
                  </label>
                  <select
                    value={formState.projectId}
                    onChange={(e) => handleProjectSelect(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-[10px] border border-[#D9CEBC] focus:outline-none focus:border-[#1B4332]"
                    required
                  >
                    {projects.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4A524D] mb-1">
                    Category
                  </label>
                  <select
                    value={formState.category}
                    onChange={(e) =>
                      setFormState({ ...formState, category: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm rounded-[10px] border border-[#D9CEBC] focus:outline-none focus:border-[#1B4332]"
                  >
                    <option value="Residential">Residential</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Industrial">Industrial</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4A524D] mb-1">
                    Availability Status
                  </label>
                  <select
                    value={formState.status}
                    onChange={(e) =>
                      setFormState({ ...formState, status: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm rounded-[10px] border border-[#D9CEBC] focus:outline-none focus:border-[#1B4332]"
                  >
                    <option value="Available">Available</option>
                    <option value="Booked">Booked</option>
                    <option value="Sold">Sold</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4A524D] mb-1">
                    Area (sq.ft) *
                  </label>
                  <input
                    type="number"
                    min="300"
                    value={formState.area}
                    onChange={(e) =>
                      setFormState({ ...formState, area: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm rounded-[10px] border border-[#D9CEBC] focus:outline-none focus:border-[#1B4332]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4A524D] mb-1">
                    Dimensions *
                  </label>
                  <input
                    type="text"
                    value={formState.dimensions}
                    onChange={(e) =>
                      setFormState({ ...formState, dimensions: e.target.value })
                    }
                    placeholder="40 x 60 ft"
                    className="w-full px-3 py-2 text-sm rounded-[10px] border border-[#D9CEBC] focus:outline-none focus:border-[#1B4332]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4A524D] mb-1">
                    Price (INR) *
                  </label>
                  <input
                    type="number"
                    min="100000"
                    step="50000"
                    value={formState.price}
                    onChange={(e) =>
                      setFormState({ ...formState, price: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm rounded-[10px] border border-[#D9CEBC] focus:outline-none focus:border-[#1B4332]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4A524D] mb-1">
                    Facing &amp; Road Width
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={formState.facing}
                      onChange={(e) =>
                        setFormState({ ...formState, facing: e.target.value })
                      }
                      className="px-2.5 py-2 text-sm rounded-[10px] border border-[#D9CEBC]"
                    >
                      <option value="East">East</option>
                      <option value="North">North</option>
                      <option value="North-East">North-East</option>
                      <option value="West">West</option>
                    </select>
                    <input
                      type="text"
                      value={formState.roadWidth}
                      onChange={(e) =>
                        setFormState({ ...formState, roadWidth: e.target.value })
                      }
                      placeholder="40 ft"
                      className="px-2.5 py-2 text-sm rounded-[10px] border border-[#D9CEBC]"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A524D] mb-1">
                  Property Image URL
                </label>
                <input
                  type="url"
                  value={formState.imageUrl}
                  onChange={(e) =>
                    setFormState({ ...formState, imageUrl: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm rounded-[10px] border border-[#D9CEBC] focus:outline-none focus:border-[#1B4332]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A524D] mb-1">
                  Amenities (comma-separated)
                </label>
                <input
                  type="text"
                  value={formState.amenities}
                  onChange={(e) =>
                    setFormState({ ...formState, amenities: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm rounded-[10px] border border-[#D9CEBC] focus:outline-none focus:border-[#1B4332]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A524D] mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={formState.description}
                  onChange={(e) =>
                    setFormState({ ...formState, description: e.target.value })
                  }
                  placeholder="Describe parcel orientation, corner frontage, and nearby infrastructure..."
                  className="w-full px-3 py-2 text-sm rounded-[10px] border border-[#D9CEBC] focus:outline-none focus:border-[#1B4332]"
                />
              </div>

              <label className="inline-flex items-center gap-2 text-xs font-medium text-[#1F2421]">
                <input
                  type="checkbox"
                  checked={formState.cornerPlot}
                  onChange={(e) =>
                    setFormState({ ...formState, cornerPlot: e.target.checked })
                  }
                  className="rounded border-[#D9CEBC] text-[#1B4332]"
                />
                Mark as Corner Plot
              </label>

              <div className="pt-4 border-t border-[#E5E7EB] flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setFormModalOpen(false)}
                  className="px-4 py-2 rounded-[10px] border border-[#D9CEBC] text-xs font-semibold text-[#1F2421] hover:bg-[#F4EFE6]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-[10px] bg-[#1B4332] text-white text-xs font-semibold hover:bg-[#143326] cursor-pointer"
                >
                  {editingPlot ? 'Save Changes' : 'Create Plot'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Plot Detail Modal */}
      {viewingPlot && (
        <div
          className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-black/60 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-[10px] max-w-lg w-full overflow-hidden shadow-2xl border border-[#E5E7EB] animate-fade-up">
            <div className="relative h-48 bg-[#143326]">
              <SafeImage
                src={viewingPlot.images?.[0]}
                alt={viewingPlot.plotNumber}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setViewingPlot(null)}
                className="absolute top-3 right-3 p-1.5 rounded-[10px] bg-black/50 text-white hover:bg-black/75"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#9F7D38]">
                    Plot {viewingPlot.plotNumber}
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-[#1F2421]">
                    {viewingPlot.projectName}
                  </h3>
                  <p className="text-xs text-[#66706A]">{viewingPlot.location}</p>
                </div>
                <PlotStatusBadge status={viewingPlot.status} />
              </div>

              <div className="grid grid-cols-3 gap-3 p-3 rounded-[10px] bg-[#FAF9F6] border border-[#E8DFD1] text-xs">
                <div>
                  <span className="text-[#66706A]">Area</span>
                  <strong className="block text-[#1F2421] mt-0.5 tabular-nums">
                    {formatArea(viewingPlot.area)}
                  </strong>
                </div>
                <div>
                  <span className="text-[#66706A]">Dimensions</span>
                  <strong className="block text-[#1F2421] mt-0.5 tabular-nums">
                    {viewingPlot.dimensions}
                  </strong>
                </div>
                <div>
                  <span className="text-[#66706A]">Guide Price</span>
                  <strong className="block text-[#1B4332] mt-0.5 tabular-nums">
                    {formatCurrency(viewingPlot.price)}
                  </strong>
                </div>
              </div>

              <p className="text-xs text-[#4A524D] leading-relaxed">
                {viewingPlot.description}
              </p>

              <div className="pt-3 border-t border-[#E5E7EB] flex items-center justify-between">
                <Link
                  to={`/plots/${viewingPlot.id}`}
                  target="_blank"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B4332] hover:underline"
                >
                  Open Public Plot Page
                  <FiExternalLink className="w-3.5 h-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => setViewingPlot(null)}
                  className="px-4 py-2 rounded-[10px] bg-[#1F2421] text-white text-xs font-semibold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title="Delete Plot Record"
        message={`Are you sure you want to permanently remove Plot ${deleteTarget?.plotNumber} from ${deleteTarget?.projectName}? This will also remove it from the public website and master layout.`}
        confirmLabel="Delete Plot"
        onConfirm={() => {
          deletePlot(deleteTarget.id);
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
