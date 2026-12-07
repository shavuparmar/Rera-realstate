import { Link } from 'react-router-dom';

export default function BrandLogo({ variant = 'dark', size = 'md', to = '/' }) {
  const isLight = variant === 'light';
  const iconSize = size === 'sm' ? 'w-8 h-8' : 'w-10 h-10';

  const content = (
    <div className="inline-flex items-center gap-3 select-none group">
      <div
        className={`${iconSize} rounded-[10px] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-[1.03] ${
          isLight ? 'bg-[#F4EFE6]/15 border border-[#C5A059]/40' : 'bg-[#1B4332]'
        }`}
      >
        <svg viewBox="0 0 40 40" className="w-6 h-6" fill="none" aria-hidden="true">
          <path
            d="M9 29V13.5L20 7.5L31 13.5V29"
            stroke="#C5A059"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M14 29V18L20 14.5L26 18V29"
            stroke="#FAF9F6"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M7 29H33" stroke="#C5A059" strokeWidth="2" strokeLinecap="round" />
          <rect x="18" y="21.5" width="4" height="7.5" fill="#C5A059" />
        </svg>
      </div>
      <div className="leading-none">
        <span
          className={`block font-serif font-semibold tracking-[0.14em] uppercase ${
            size === 'sm' ? 'text-base' : 'text-lg'
          } ${isLight ? 'text-white' : 'text-[#1F2421]'}`}
        >
          Landora
        </span>
        <span
          className={`block text-[10px] tracking-[0.26em] uppercase mt-0.5 font-medium ${
            isLight ? 'text-[#E6D3A3]' : 'text-[#9F7D38]'
          }`}
        >
          Estates
        </span>
      </div>
    </div>
  );

  if (!to) return content;
  return (
    <Link to={to} aria-label="Landora Estates Home">
      {content}
    </Link>
  );
}
