import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiEdit2,
  FiExternalLink,
  FiLayers,
  FiMapPin,
  FiPlus,
  FiTrash2,
  FiX,
} from 'react-icons/fi';
import { useLandora } from '../context/useLandora';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { CategoryBadge, PlotStatusBadge } from '../components/StatusBadge';
import SafeImage from '../components/SafeImage';
import ConfirmModal from '../components/ConfirmModal';
import { formatArea, formatCurrency } from '../utils/formatters';

const EMPTY_PROJECT_FORM = {
  name: '',
  tagline: '',
  category: 'Residential',
  location: '',
  city: '',
  totalAcres: 25,
  startingPrice: 5000000,
  status: 'Ongoing',
  reraId: '',
  completionDate: 'Q4 2027',
  coverImage:
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
  description: '',
  amenities: 'Gated Security, 40ft Roads, Landscaped Park, Underground Utilities',
  featured: false,
};

export default function ProjectManagement() {
  useDocumentTitle('Project Management');
  const { currentUser, projects, plots, addProject, updateProject, deleteProject } =
    useLandora();

  const canManage =
    currentUser?.role === 'Super Admin' || currentUser?.role === 'Manager';

  const [modalOpen, setModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [formState, setFormState] = useState(EMPTY_PROJECT_FORM);
  const [inspectProject, setInspectProject] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const openAdd = () => {
    setEditingProject(null);
    setFormState(EMPTY_PROJECT_FORM);
    setModalOpen(true);
  };

  const openEdit = (proj) => {
    setEditingProject(proj);
    setFormState({
      name: proj.name,
      tagline: proj.tagline || '',
      category: proj.category,
      location: proj.location,
      city: proj.city || '',
      totalAcres: proj.totalAcres,
      startingPrice: proj.startingPrice,
      status: proj.status,
      reraId: proj.reraId || '',
      completionDate: proj.completionDate || '',
      coverImage: proj.coverImage,
      description: proj.description,
      amenities: (proj.amenities || []).join(', '),
      featured: Boolean(proj.featured),
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      ...formState,
      totalAcres: Number(formState.totalAcres),
      startingPrice: Number(formState.startingPrice),
      amenities: formState.amenities
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    };
    if (editingProject) {
      updateProject(editingProject.id, payload);
    } else {
      addProject(payload);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#E5E7EB] rounded-[10px] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-sans text-base font-bold text-[#1F2421]">
            Master-Planned Developments ({projects.length})
          </h2>
          <p className="text-xs text-[#66706A]">
            Changes synchronize live across public project showcases and plot filters.
          </p>
        </div>
        {canManage && (
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] bg-[#1B4332] text-white text-xs font-semibold hover:bg-[#143326] cursor-pointer"
          >
            <FiPlus className="w-4 h-4" />
            Add Development Project
          </button>
        )}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {projects.map((proj) => {
          const projPlots = plots.filter((pl) => pl.projectId === proj.id);
          const avail = projPlots.filter((pl) => pl.status === 'Available').length;
          const booked = projPlots.filter((pl) => pl.status === 'Booked').length;
          const sold = projPlots.filter((pl) => pl.status === 'Sold').length;

          return (
            <div
              key={proj.id}
              className="bg-white border border-[#E5E7EB] rounded-[10px] overflow-hidden flex flex-col"
            >
              <div className="relative h-44 bg-[#143326]">
                <SafeImage
                  src={proj.coverImage}
                  alt={proj.name}
                  fallbackType="project"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 flex gap-2">
                  <CategoryBadge category={proj.category} />
                  <span className="px-2.5 py-1 rounded-[10px] bg-white/95 text-[#1F2421] text-xs font-semibold">
                    {proj.status}
                  </span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-[#9F7D38] font-medium flex items-center gap-1">
                    <FiMapPin className="w-3.5 h-3.5" />
                    {proj.location}
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-[#1F2421] mt-1">
                    {proj.name}
                  </h3>
                  <p className="text-xs text-[#4A524D] mt-2 line-clamp-2">
                    {proj.description}
                  </p>

                  {/* Project Statistics */}
                  <div className="mt-4 grid grid-cols-4 gap-2 p-2.5 rounded-[10px] bg-[#FAF9F6] border border-[#E8DFD1] text-center text-[11px]">
                    <div>
                      <span className="text-[#66706A] block">Total</span>
                      <strong className="text-[#1F2421] tabular-nums">{projPlots.length}</strong>
                    </div>
                    <div>
                      <span className="text-emerald-700 block">Open</span>
                      <strong className="text-emerald-700 tabular-nums">{avail}</strong>
                    </div>
                    <div>
                      <span className="text-amber-700 block">Booked</span>
                      <strong className="text-amber-700 tabular-nums">{booked}</strong>
                    </div>
                    <div>
                      <span className="text-rose-700 block">Sold</span>
                      <strong className="text-rose-700 tabular-nums">{sold}</strong>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-[#E5E7EB] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setInspectProject(proj)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B4332] hover:underline cursor-pointer"
                  >
                    <FiLayers className="w-3.5 h-3.5" />
                    Plots ({projPlots.length})
                  </button>

                  <div className="flex items-center gap-1.5">
                    <Link
                      to={`/projects/${proj.id}`}
                      target="_blank"
                      className="p-2 rounded-[8px] border border-[#E5E7EB] text-[#4A524D] hover:text-[#1B4332]"
                      title="View Public Page"
                    >
                      <FiExternalLink className="w-3.5 h-3.5" />
                    </Link>
                    {canManage && (
                      <>
                        <button
                          type="button"
                          onClick={() => openEdit(proj)}
                          className="p-2 rounded-[8px] border border-[#E5E7EB] text-[#4A524D] hover:text-[#1B4332] cursor-pointer"
                          title="Edit Project"
                        >
                          <FiEdit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(proj)}
                          className="p-2 rounded-[8px] border border-[#E5E7EB] text-rose-600 hover:bg-rose-50 cursor-pointer"
                          title="Delete Project"
                        >
                          <FiTrash2 className="w-3.5 h-3.5" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add / Edit Project Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-black/60 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-[10px] max-w-2xl w-full p-6 shadow-2xl border border-[#E5E7EB] max-h-[92vh] overflow-y-auto animate-fade-up">
            <div className="flex items-center justify-between pb-4 border-b border-[#E5E7EB]">
              <h2 className="font-sans text-lg font-bold text-[#1F2421]">
                {editingProject ? `Edit ${editingProject.name}` : 'Launch New Project'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 text-[#66706A] hover:text-[#1F2421]"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#4A524D] mb-1">
                    Project Name *
                  </label>
                  <input
                    type="text"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Landora Oakridge Enclave"
                    className="w-full px-3 py-2 text-sm rounded-[10px] border border-[#D9CEBC]"
                    required
                  />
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
                    className="w-full px-3 py-2 text-sm rounded-[10px] border border-[#D9CEBC]"
                  >
                    <option value="Residential">Residential</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Industrial">Industrial</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A524D] mb-1">
                    Location *
                  </label>
                  <input
                    type="text"
                    value={formState.location}
                    onChange={(e) =>
                      setFormState({ ...formState, location: e.target.value })
                    }
                    placeholder="West Corridor, Pune"
                    className="w-full px-3 py-2 text-sm rounded-[10px] border border-[#D9CEBC]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A524D] mb-1">
                    City *
                  </label>
                  <input
                    type="text"
                    value={formState.city}
                    onChange={(e) => setFormState({ ...formState, city: e.target.value })}
                    placeholder="Pune"
                    className="w-full px-3 py-2 text-sm rounded-[10px] border border-[#D9CEBC]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A524D] mb-1">
                    Total Acres
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={formState.totalAcres}
                    onChange={(e) =>
                      setFormState({ ...formState, totalAcres: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm rounded-[10px] border border-[#D9CEBC]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A524D] mb-1">
                    Starting Price (INR)
                  </label>
                  <input
                    type="number"
                    min="100000"
                    step="50000"
                    value={formState.startingPrice}
                    onChange={(e) =>
                      setFormState({ ...formState, startingPrice: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm rounded-[10px] border border-[#D9CEBC]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A524D] mb-1">
                    RERA ID
                  </label>
                  <input
                    type="text"
                    value={formState.reraId}
                    onChange={(e) => setFormState({ ...formState, reraId: e.target.value })}
                    placeholder="P52100051200"
                    className="w-full px-3 py-2 text-sm rounded-[10px] border border-[#D9CEBC]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A524D] mb-1">
                    Status
                  </label>
                  <select
                    value={formState.status}
                    onChange={(e) => setFormState({ ...formState, status: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-[10px] border border-[#D9CEBC]"
                  >
                    <option value="Ongoing">Ongoing</option>
                    <option value="Ready to Build">Ready to Build</option>
                    <option value="Phase II Open">Phase II Open</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A524D] mb-1">
                  Cover Image URL
                </label>
                <input
                  type="url"
                  value={formState.coverImage}
                  onChange={(e) =>
                    setFormState({ ...formState, coverImage: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm rounded-[10px] border border-[#D9CEBC]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A524D] mb-1">
                  Description *
                </label>
                <textarea
                  rows={3}
                  value={formState.description}
                  onChange={(e) =>
                    setFormState({ ...formState, description: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm rounded-[10px] border border-[#D9CEBC]"
                  required
                />
              </div>

              <label className="inline-flex items-center gap-2 text-xs font-medium text-[#1F2421]">
                <input
                  type="checkbox"
                  checked={formState.featured}
                  onChange={(e) =>
                    setFormState({ ...formState, featured: e.target.checked })
                  }
                />
                Feature on Public Homepage
              </label>

              <div className="pt-4 border-t border-[#E5E7EB] flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-[10px] border border-[#D9CEBC] text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-[10px] bg-[#1B4332] text-white text-xs font-semibold hover:bg-[#143326] cursor-pointer"
                >
                  {editingProject ? 'Update Project' : 'Create Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Associated Plots Inspector Modal */}
      {inspectProject && (
        <div
          className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-black/60 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-[10px] max-w-2xl w-full p-6 shadow-2xl border border-[#E5E7EB] max-h-[85vh] overflow-y-auto animate-fade-up">
            <div className="flex items-center justify-between pb-4 border-b border-[#E5E7EB]">
              <div>
                <h3 className="font-sans text-lg font-bold text-[#1F2421]">
                  Associated Plots — {inspectProject.name}
                </h3>
                <p className="text-xs text-[#66706A]">{inspectProject.location}</p>
              </div>
              <button
                type="button"
                onClick={() => setInspectProject(null)}
                className="p-1.5 text-[#66706A] hover:text-[#1F2421]"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 divide-y divide-[#F3F4F2]">
              {plots.filter((p) => p.projectId === inspectProject.id).length === 0 ? (
                <p className="py-8 text-center text-xs text-[#66706A]">
                  No plots currently associated with this project.
                </p>
              ) : (
                plots
                  .filter((p) => p.projectId === inspectProject.id)
                  .map((pl) => (
                    <div
                      key={pl.id}
                      className="py-3 flex flex-wrap items-center justify-between gap-3 text-xs"
                    >
                      <div>
                        <span className="font-bold text-[#1F2421] tabular-nums">
                          Plot {pl.plotNumber}
                        </span>
                        <span className="text-[#66706A] ml-2">
                          {formatArea(pl.area)} ({pl.dimensions})
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-semibold text-[#1B4332] tabular-nums">
                          {formatCurrency(pl.price)}
                        </span>
                        <PlotStatusBadge status={pl.status} />
                      </div>
                    </div>
                  ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Delete Project Confirmation */}
      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title="Delete Project"
        message={`Deleting "${deleteTarget?.name}" will also remove all associated plots in this presentation session. Are you sure?`}
        confirmLabel="Delete Project"
        onConfirm={() => {
          deleteProject(deleteTarget.id);
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
