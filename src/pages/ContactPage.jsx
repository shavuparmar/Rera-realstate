import { FiClock, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { useLandora } from '../context/useLandora';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import EnquiryForm from '../components/EnquiryForm';
import { buildWhatsAppLink } from '../utils/formatters';

export default function ContactPage() {
  useDocumentTitle('Contact Advisory Desk');
  const { settings } = useLandora();

  return (
    <div className="bg-[#FAF9F6] pb-20">
      <section className="bg-[#1B4332] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E6D3A3]">
            Connect With Us
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold mt-1.5">
            Schedule a Private Site Inspection
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[#D9CEBC] max-w-2xl">
            Speak directly with our land advisory specialists for RERA dossiers, pricing sheets,
            or guided on-site plot tours across Pune, Bengaluru, Ahmedabad, and Hyderabad.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Info Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-[#E8DFD1] rounded-[10px] p-6 sm:p-8 space-y-6">
            <h2 className="font-serif text-2xl font-semibold text-[#1F2421]">
              Corporate &amp; Regional Desks
            </h2>

            <div className="space-y-4 text-sm text-[#4A524D]">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-[10px] bg-[#F4EFE6] text-[#1B4332] flex items-center justify-center shrink-0">
                  <FiMapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-[#1F2421]">Corporate Headquarters</div>
                  <div className="mt-0.5">{settings.headquarters}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-[10px] bg-[#F4EFE6] text-[#1B4332] flex items-center justify-center shrink-0">
                  <FiPhone className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-[#1F2421]">Advisory Helpline</div>
                  <a
                    href={`tel:${settings.primaryPhone.replace(/\s+/g, '')}`}
                    className="mt-0.5 block hover:text-[#1B4332]"
                  >
                    {settings.primaryPhone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-[10px] bg-[#F4EFE6] text-[#1B4332] flex items-center justify-center shrink-0">
                  <FiMail className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-[#1F2421]">Email Desk</div>
                  <a
                    href={`mailto:${settings.supportEmail}`}
                    className="mt-0.5 block hover:text-[#1B4332] break-all"
                  >
                    {settings.supportEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-[10px] bg-[#F4EFE6] text-[#1B4332] flex items-center justify-center shrink-0">
                  <FiClock className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-[#1F2421]">Site Visit Hours</div>
                  <div className="mt-0.5">Monday – Sunday: 9:30 AM to 7:00 PM</div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E8DFD1]">
              <a
                href={buildWhatsAppLink(
                  settings.whatsappNumber,
                  'Hello Landora Estates, I would like to arrange a site visit.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-[10px] bg-[#1B4332] text-white text-sm font-semibold hover:bg-[#143326] transition-colors"
              >
                <FaWhatsapp className="w-4 h-4 text-[#E6D3A3]" />
                Connect on WhatsApp Immediately
              </a>
            </div>
          </div>

          <div className="bg-[#F4EFE6] border border-[#D9CEBC] rounded-[10px] p-6">
            <h3 className="font-serif text-xl font-semibold text-[#1F2421]">
              Regional Experience Centers
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-[#4A524D]">
              <li>• Pune: North Hill Corridor &amp; Chakan MIDC Gatehouse</li>
              <li>• Bengaluru: Sarjapur-Attibele Orchard Pavilion</li>
              <li>• Ahmedabad: SG Highway Extension Commercial Lounge</li>
              <li>• Hyderabad: Mokila Lakefront Site Office</li>
            </ul>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="lg:col-span-7">
          <div className="bg-white border border-[#E8DFD1] rounded-[10px] p-6 sm:p-8 shadow-xs">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9F7D38]">
              Direct Enquiry
            </span>
            <h2 className="font-serif text-3xl font-semibold text-[#1F2421] mt-1">
              Request Brochure, Pricing or Site Tour
            </h2>
            <p className="text-sm text-[#4A524D] mt-1.5 mb-6">
              Submit your preferences below. New enquiries appear instantaneously in the Landora
              CRM Dashboard for executive follow-up.
            </p>
            <EnquiryForm source="Contact Us Page" />
          </div>
        </div>
      </div>
    </div>
  );
}
