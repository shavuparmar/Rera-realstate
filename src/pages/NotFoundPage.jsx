import { Link } from 'react-router-dom';
import { FiArrowLeft, FiMap } from 'react-icons/fi';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function NotFoundPage() {
  useDocumentTitle('Page Not Found');

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-20 bg-[#FAF9F6]">
      <div className="max-w-lg w-full text-center bg-white border border-[#E8DFD1] rounded-[10px] p-10 shadow-xs">
        <span className="inline-block px-3 py-1 rounded-[10px] bg-[#F4EFE6] text-[#9F7D38] text-xs font-semibold uppercase tracking-[0.2em]">
          Error 404
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1F2421] mt-4">
          Parcel Not Found
        </h1>
        <p className="text-sm text-[#4A524D] mt-3 leading-relaxed">
          The page or land parcel link you followed does not exist or has been relocated within our
          master directory.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#1B4332] text-white text-sm font-semibold hover:bg-[#143326]"
          >
            <FiArrowLeft className="w-4 h-4" />
            Return Home
          </Link>
          <Link
            to="/plot-layout"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] border border-[#D9CEBC] text-sm font-semibold text-[#1F2421] hover:bg-[#F4EFE6]"
          >
            <FiMap className="w-4 h-4 text-[#9F7D38]" />
            Master Layout
          </Link>
        </div>
      </div>
    </div>
  );
}
