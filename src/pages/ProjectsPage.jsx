import { useMemo, useState } from 'react';
import { useLandora } from '../context/useLandora';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import ProjectCard from '../components/ProjectCard';

export default function ProjectsPage() {
  useDocumentTitle('Master-Planned Projects');
  const { projects, plots } = useLandora();
  const [categoryFilter, setCategoryFilter] = useState('All');

  const filteredProjects = useMemo(() => {
    if (categoryFilter === 'All') return projects;
    return projects.filter((p) => p.category === categoryFilter);
  }, [projects, categoryFilter]);

  const getPlotStats = (projectId) => {
    const projectPlots = plots.filter((pl) => pl.projectId === projectId);
    return {
      total: projectPlots.length,
      available: projectPlots.filter((pl) => pl.status === 'Available').length,
    };
  };

  return (
    <div className="bg-[#FAF9F6] min-h-screen pb-20">
      <section className="bg-[#1B4332] text-white py-14 border-b border-[#143326]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E6D3A3]">
              Development Portfolio
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold mt-1.5">
              Master-Planned Townships &amp; Estates
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-[#D9CEBC] max-w-2xl">
              Explore our portfolio of gated residential enclaves, commercial business boulevards,
              and heavy-duty industrial parks across India’s prime infrastructure corridors.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {['All', 'Residential', 'Commercial', 'Industrial'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-4 py-2 rounded-[10px] text-xs font-semibold transition-colors cursor-pointer ${
                  categoryFilter === cat
                    ? 'bg-[#C5A059] text-[#1F2421]'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              plotStats={getPlotStats(project.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
