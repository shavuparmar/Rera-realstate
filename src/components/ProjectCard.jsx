import { Link } from 'react-router-dom';
import { FiArrowRight, FiMapPin, FiLayers } from 'react-icons/fi';
import SafeImage from './SafeImage';
import { CategoryBadge } from './StatusBadge';
import { formatCurrency } from '../utils/formatters';

export default function ProjectCard({ project, plotStats }) {
  const availableCount = plotStats?.available ?? 0;
  const totalCount = plotStats?.total ?? project.totalPlotsPlanned ?? 0;

  return (
    <article className="group bg-white border border-[#E8DFD1] rounded-[10px] overflow-hidden flex flex-col transition-all duration-300 hover:border-[#1B4332]/40 hover:shadow-[0_14px_34px_-14px_rgba(27,67,50,0.2)]">
      <Link
        to={`/projects/${project.id}`}
        className="relative block h-60 overflow-hidden bg-[#F4EFE6]"
      >
        <SafeImage
          src={project.coverImage}
          alt={project.name}
          fallbackType="project"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1F2421]/65 via-transparent to-transparent" />
        <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
          <CategoryBadge category={project.category} />
          <span className="px-2.5 py-1 rounded-[10px] bg-white/95 text-[#1F2421] text-xs font-semibold">
            {project.status}
          </span>
        </div>
        <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between text-white">
          <span className="text-xs font-medium tracking-wide bg-[#1B4332]/90 px-2.5 py-1 rounded-[10px]">
            {project.totalAcres} Acres Masterplan
          </span>
          <span className="text-xs font-mono text-[#E6D3A3]">
            RERA: {project.reraId}
          </span>
        </div>
      </Link>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <p className="flex items-center gap-1.5 text-xs text-[#9F7D38] font-medium">
            <FiMapPin className="w-3.5 h-3.5 shrink-0" />
            {project.location}
          </p>
          <Link to={`/projects/${project.id}`}>
            <h3 className="font-serif text-2xl font-semibold text-[#1F2421] mt-1.5 group-hover:text-[#1B4332] transition-colors">
              {project.name}
            </h3>
          </Link>
          <p className="mt-2 text-sm text-[#4A524D] line-clamp-2 leading-relaxed">
            {project.description}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-[#E8DFD1] flex items-center justify-between gap-4">
          <div>
            <span className="block text-[11px] uppercase tracking-wider text-[#66706A]">
              Starting From
            </span>
            <span className="font-serif text-xl font-semibold text-[#1B4332] tabular-nums">
              {formatCurrency(project.startingPrice)}
            </span>
          </div>

          <div className="text-right">
            <span className="inline-flex items-center gap-1 text-xs text-[#4A524D]">
              <FiLayers className="w-3.5 h-3.5 text-[#2D6A4F]" />
              <strong className="text-[#1F2421] tabular-nums">{availableCount}</strong> of{' '}
              <span className="tabular-nums">{totalCount}</span> plots open
            </span>
            <div className="mt-1.5">
              <Link
                to={`/projects/${project.id}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B4332] hover:text-[#9F7D38] transition-colors"
              >
                Explore Township
                <FiArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
