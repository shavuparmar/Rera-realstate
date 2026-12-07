import { Link } from 'react-router-dom';
import { FiMail, FiMapPin, FiPhone, FiArrowUpRight } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import BrandLogo from './BrandLogo';
import { useLandora } from '../context/useLandora';
import { buildWhatsAppLink } from '../utils/formatters';

export default function Footer() {
  const { projects, settings } = useLandora();

  return (
    <footer className="bg-[#1F2421] text-[#F4EFE6] border-t border-[#2C332F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo variant="light" />
            <p className="text-sm text-[#D9CEBC] leading-relaxed max-w-sm">
              {settings.tagline} Master-planned residential villa plots, Grade-A commercial
              boulevards, and heavy-duty industrial estates built on clear legal titles.
            </p>
            <div className="pt-2 flex flex-wrap gap-2.5">
              <a
                href={buildWhatsAppLink(
                  settings.whatsappNumber,
                  'Hello Landora Estates, I would like to connect with a land advisor.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[10px] bg-[#1B4332] text-white text-xs font-semibold hover:bg-[#2D6A4F] transition-colors"
              >
                <FaWhatsapp className="w-4 h-4 text-[#E6D3A3]" />
                WhatsApp Advisory
              </a>
              <Link
                to="/admin"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] border border-white/15 text-xs font-medium text-[#E6D3A3] hover:bg-white/5 transition-colors"
              >
                Admin Console
                <FiArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Developments */}
          <div className="lg:col-span-3">
            <h4 className="font-serif text-lg font-semibold text-white mb-4">
              Developments
            </h4>
            <ul className="space-y-2.5 text-sm text-[#D9CEBC]">
              {projects.slice(0, 5).map((proj) => (
                <li key={proj.id}>
                  <Link
                    to={`/projects/${proj.id}`}
                    className="hover:text-[#E6D3A3] transition-colors line-clamp-1"
                  >
                    {proj.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h4 className="font-serif text-lg font-semibold text-white mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-[#D9CEBC]">
              <li>
                <Link to="/plots" className="hover:text-[#E6D3A3] transition-colors">
                  All Plots Inventory
                </Link>
              </li>
              <li>
                <Link to="/plot-layout" className="hover:text-[#E6D3A3] transition-colors">
                  Interactive Plot Layout
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-[#E6D3A3] transition-colors">
                  All Projects
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#E6D3A3] transition-colors">
                  About Landora
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#E6D3A3] transition-colors">
                  Schedule Site Visit
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="font-serif text-lg font-semibold text-white mb-4">
              Corporate Office
            </h4>
            <ul className="space-y-3 text-sm text-[#D9CEBC]">
              <li className="flex items-start gap-2.5">
                <FiMapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                <span>{settings.headquarters}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <FiPhone className="w-4 h-4 text-[#C5A059] shrink-0" />
                <a
                  href={`tel:${settings.primaryPhone.replace(/\s+/g, '')}`}
                  className="hover:text-white transition-colors"
                >
                  {settings.primaryPhone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <FiMail className="w-4 h-4 text-[#C5A059] shrink-0" />
                <a
                  href={`mailto:${settings.supportEmail}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {settings.supportEmail}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9AA39E]">
          <p>
            © {new Date().getFullYear()} Landora Estates. Client Presentation Project developed by{' '}
            <span className="text-[#E6D3A3] font-medium">Deyzora Infotech</span>.
          </p>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
