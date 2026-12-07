const PLOT_STATUS_STYLES = {
  Available: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  Booked: 'bg-amber-50 text-amber-800 border-amber-200',
  Sold: 'bg-rose-50 text-rose-800 border-rose-200',
};

const PLOT_DOT_STYLES = {
  Available: 'bg-emerald-600',
  Booked: 'bg-amber-500',
  Sold: 'bg-rose-600',
};

const LEAD_STATUS_STYLES = {
  New: 'bg-sky-50 text-sky-800 border-sky-200',
  Contacted: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  Interested: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  'Site Visit Scheduled': 'bg-amber-50 text-amber-800 border-amber-200',
  Negotiation: 'bg-purple-50 text-purple-800 border-purple-200',
  Converted: 'bg-[#1B4332] text-white border-[#1B4332]',
  Lost: 'bg-stone-100 text-stone-600 border-stone-200',
};

export function PlotStatusBadge({ status }) {
  const badgeStyle =
    PLOT_STATUS_STYLES[status] || 'bg-stone-100 text-stone-700 border-stone-200';
  const dotStyle = PLOT_DOT_STYLES[status] || 'bg-stone-500';

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[10px] text-xs font-semibold border ${badgeStyle}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dotStyle}`} />
      {status}
    </span>
  );
}

export function LeadStatusBadge({ status }) {
  const style =
    LEAD_STATUS_STYLES[status] || 'bg-stone-100 text-stone-700 border-stone-200';
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-[10px] text-xs font-semibold border whitespace-nowrap ${style}`}
    >
      {status}
    </span>
  );
}

export function CategoryBadge({ category }) {
  const styles = {
    Residential: 'bg-[#F4EFE6] text-[#1B4332] border-[#D9CEBC]',
    Commercial: 'bg-[#EFE4C8]/60 text-[#6F5520] border-[#C5A059]/40',
    Industrial: 'bg-stone-100 text-stone-800 border-stone-300',
  };
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-[10px] text-xs font-medium border ${
        styles[category] || styles.Residential
      }`}
    >
      {category}
    </span>
  );
}
