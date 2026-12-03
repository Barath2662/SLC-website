import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, ExternalLink } from 'lucide-react';
import { BRAND_DETAILS } from '@/constants/brand';
import { ROUTES } from '@/constants/routes';
import { useContactModal } from '@/context/ContactModalContext';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const { openWhatsAppModal } = useContactModal();

  return (
    <footer className="bg-gradient-to-b from-[#1A283A] via-[#141E2B] to-[#0E1621] border-t border-[#C89B3C]/30 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Brand Info */}
          <div className="sm:col-span-2 space-y-4">
            <Link to={ROUTES.HOME} className="inline-flex items-center space-x-3">
              <img
                src={BRAND_DETAILS.logos.dark}
                alt={`${BRAND_DETAILS.name} Logo`}
                className="w-11 h-11 rounded-xl object-cover border border-[#DFBE6F]/40 shadow-lg shrink-0 bg-[#0E1621]"
              />
              <span className="font-serif font-extrabold text-xl text-white tracking-wider">
                {BRAND_DETAILS.name}
              </span>
            </Link>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm">
              Coimbatore’s premier cab rental & travel service company since {BRAND_DETAILS.establishedYear}. Specializing in outstation taxis, airport drops, tempo travellers, Force Urbania, and tourist bus rentals.
            </p>

            <div className="pt-2 flex flex-col space-y-2.5 text-xs">
              <div className="flex items-start space-x-2.5 text-slate-200">
                <MapPin className="w-4 h-4 text-[#DFBE6F] shrink-0 mt-0.5" />
                <span>{BRAND_DETAILS.address.full}</span>
              </div>

              <div className="flex items-center space-x-2.5 text-slate-200">
                <Mail className="w-4 h-4 text-[#DFBE6F] shrink-0" />
                <a href={`mailto:${BRAND_DETAILS.email}`} className="hover:text-[#F3D991] transition-colors break-all">
                  {BRAND_DETAILS.email}
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-white text-sm uppercase tracking-wider border-b border-white/10 pb-2">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              <li><Link to={ROUTES.HOME} className="hover:text-[#F3D991] transition-colors">Home</Link></li>
              <li><Link to={ROUTES.ABOUT} className="hover:text-[#F3D991] transition-colors">About Us</Link></li>
              <li><Link to={ROUTES.FLEET} className="hover:text-[#F3D991] transition-colors">Our Fleet</Link></li>
              <li><Link to={ROUTES.SERVICES} className="hover:text-[#F3D991] transition-colors">Travel Services</Link></li>
              <li><Link to={ROUTES.DESTINATIONS} className="hover:text-[#F3D991] transition-colors">Popular Destinations</Link></li>
              <li><Link to={ROUTES.GALLERY} className="hover:text-[#F3D991] transition-colors">Photo Gallery</Link></li>
              <li><Link to={ROUTES.FAQ} className="hover:text-[#F3D991] transition-colors">FAQ & Help</Link></li>
              <li><Link to={ROUTES.CONTACT} className="hover:text-[#F3D991] transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Column 3: Fleet Rentals */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-white text-sm uppercase tracking-wider border-b border-white/10 pb-2">
              Fleet Rentals
            </h4>
            <ul className="space-y-2 text-xs">
              <li><Link to={`${ROUTES.FLEET}/sedan`} className="hover:text-[#F3D991] transition-colors">Sedan Taxi Rental</Link></li>
              <li><Link to={`${ROUTES.FLEET}/suv`} className="hover:text-[#F3D991] transition-colors">SUV & MVP Rentals</Link></li>
              <li><Link to={`${ROUTES.FLEET}/tempo-traveller`} className="hover:text-[#F3D991] transition-colors">Tempo Traveller 9/13/17 Seater</Link></li>
              <li><Link to={`${ROUTES.FLEET}/force-urbania`} className="hover:text-[#F3D991] transition-colors">Force Urbania Luxury</Link></li>
              <li><Link to={`${ROUTES.FLEET}/mini-bus`} className="hover:text-[#F3D991] transition-colors">Mini Bus Rental (35 Seater)</Link></li>
              <li><Link to={`${ROUTES.FLEET}/bus`} className="hover:text-[#F3D991] transition-colors">Tourist Bus 55 Seater</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact & Social */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-white text-sm uppercase tracking-wider border-b border-white/10 pb-2">
              24×7 Contact Desk
            </h4>
            <div className="space-y-2.5 text-xs">
              <a
                href={`tel:+91${BRAND_DETAILS.phones[0].raw}`}
                className="w-full text-left font-bold text-[#F3D991] hover:underline block cursor-pointer"
              >
                Click to Call ({BRAND_DETAILS.phones[0].display})
              </a>
              <p className="text-slate-300 leading-relaxed">
                {BRAND_DETAILS.phones.map((p, idx) => (
                  <React.Fragment key={p.raw}>
                    <a href={`tel:+91${p.raw}`} className="hover:text-[#F3D991] transition-colors">
                      {p.display}
                    </a>
                    {idx < BRAND_DETAILS.phones.length - 1 && <br />}
                  </React.Fragment>
                ))}
              </p>

              <button
                onClick={() => openWhatsAppModal()}
                className="w-full text-left font-semibold text-emerald-400 hover:underline block cursor-pointer"
              >
                WhatsApp Chat
              </button>

              <div className="pt-1 text-[11px] text-slate-400">
                <span>Business Hours: </span>
                <span className="text-white font-medium">{BRAND_DETAILS.businessHours}</span>
              </div>

              <div className="pt-1 flex flex-col space-y-1.5">
                <a
                  href={BRAND_DETAILS.socials.googleProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 text-xs text-slate-300 hover:text-[#F3D991] transition-colors"
                >
                  <span>Google Reviews</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href={BRAND_DETAILS.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 text-xs text-slate-300 hover:text-[#F3D991] transition-colors"
                >
                  <span>Instagram</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Disclaimer & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 text-center sm:text-left">
          <div>
            © {currentYear} {BRAND_DETAILS.name}. All rights reserved. Registered under Tamil Nadu Transport Department.
          </div>

          <div className="flex items-center space-x-4 shrink-0">
            <Link to={ROUTES.PRIVACY_POLICY} className="hover:text-[#F3D991] transition-colors">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link to={ROUTES.TERMS} className="hover:text-[#F3D991] transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
