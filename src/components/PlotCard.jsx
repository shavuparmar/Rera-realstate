import { Link } from 'react-router-dom';
import { FiArrowUpRight, FiCompass, FiMapPin, FiMaximize2 } from 'react-icons/fi';
import SafeImage from './SafeImage';
import { CategoryBadge, PlotStatusBadge } from './StatusBadge';
import { formatArea, formatCurrency } from '../utils/formatters';

export default function PlotCard({ plot, view = 'grid', onQuickEnquire }) {
  const isList = view === 'list';

  return (
    <article
      className={`group bg-white border border-[#E8DFD1] rounded-[10px] overflow-hidden transition-all duration-300 hover:border-[#1B4332]/40 hover:shadow-[0_12px_30px_-12px_rgba(27,67,50,0.18)] ${
        isList ? 'flex flex-col md:flex-row' : 'flex flex-col'
      }`}
    >
      <Link
        to={`/plots/${plot.id}`}
        className={`relative block overflow-hidden bg-[#F4EFE6] shrink-0 ${
          isList ? 'md:w-72 lg:w-80 h-56 md:h-auto' : 'h-52 w-full'
        }`}
      >
        <SafeImage
          src={plot.images?.[0]}
          alt={`Plot ${plot.plotNumber} — ${plot.projectName}`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-[10px] bg-[#1F2421]/85 text-white text-xs font-semibold tracking-wide tabular-nums backdrop-blur-xs">
            Plot {plot.plotNumber}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <PlotStatusBadge status={plot.status} />
        </div>
      </Link>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <CategoryBadge category={plot.category} />
            {plot.cornerPlot && (
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9F7D38]">
                Corner Parcel
              </span>
            )}
          </div>

          <Link to={`/plots/${plot.id}`} className="block">
            <h3 className="font-serif text-xl font-semibold text-[#1F2421] group-hover:text-[#1B4332] transition-colors">
              {plot.projectName}
            </h3>
          </Link>

          <p className="mt-1 flex items-center gap-1.5 text-xs text-[#66706A]">
            <FiMapPin className="w-3.5 h-3.5 text-[#9F7D38] shrink-0" />
            <span className="truncate">{plot.location}</span>
          </p>

          {isList && (
            <p className="mt-3 text-sm text-[#4A524D] line-clamp-2 leading-relaxed">
              {plot.description}
            </p>
          )}

          <div className="mt-4 grid grid-cols-3 gap-2 pt-3 border-t border-[#F4EFE6] text-xs">
            <div>
              <span className="block text-[#66706A] text-[11px]">Area</span>
              <span className="font-semibold text-[#1F2421] tabular-nums flex items-center gap-1 mt-0.5">
                <FiMaximize2 className="w-3 h-3 text-[#2D6A4F]" />
                {formatArea(plot.area)}
              </span>
            </div>
            <div>
              <span className="block text-[#66706A] text-[11px]">Dimensions</span>
              <span className="font-semibold text-[#1F2421] tabular-nums block mt-0.5">
                {plot.dimensions}
              </span>
            </div>
            <div>
              <span className="block text-[#66706A] text-[11px]">Facing</span>
              <span className="font-semibold text-[#1F2421] flex items-center gap-1 mt-0.5">
                <FiCompass className="w-3 h-3 text-[#9F7D38]" />
                {plot.facing || 'East'}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-[#E8DFD1] flex items-center justify-between gap-3">
          <div>
            <span className="block text-[11px] uppercase tracking-wider text-[#66706A]">
              Guide Price
            </span>
            <span className="font-serif text-2xl font-semibold text-[#1B4332] tabular-nums">
              {formatCurrency(plot.price)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {onQuickEnquire && plot.status === 'Available' && (
              <button
                type="button"
                onClick={() => onQuickEnquire(plot)}
                className="px-3 py-2 rounded-[10px] border border-[#1B4332] text-[#1B4332] text-xs font-semibold hover:bg-[#1B4332] hover:text-white transition-colors cursor-pointer"
              >
                Enquire
              </button>
            )}
            <Link
              to={`/plots/${plot.id}`}
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-[10px] bg-[#1B4332] text-white text-xs font-semibold hover:bg-[#143326] transition-colors"
            >
              Details
              <FiArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
