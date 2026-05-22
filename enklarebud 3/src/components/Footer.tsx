import { MapPin, Phone, Mail, Clock, ShieldCheck, Heart, Truck } from 'lucide-react';

interface FooterProps {
  onTabChange: (tab: string) => void;
  onOpenQuote: () => void;
}

export default function Footer({ onTabChange, onOpenQuote }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (id: string) => {
    onTabChange(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-navy text-white pt-16 pb-8 border-t border-white/5 relative overflow-hidden">
      {/* Decorative subtle background gradient glow */}
      <div className="absolute -top-40 -left-40 h-80 w-80 bg-brand-beige/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -right-40 h-80 w-80 bg-brand-green/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top badges bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-12 border-b border-white/10 mb-12">
          <div className="flex items-center gap-3 bg-white/5 rounded-2xl p-4 border border-white/10 hover:bg-white/10 transition-colors">
            <div className="p-2.5 bg-brand-green/10 text-brand-green rounded-xl">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h4 className="font-semibold text-sm">100% Trygga Transporter</h4>
              <p className="text-xs text-white/60 mt-0.5">Certifierade åkare och full försäkring.</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white/5 rounded-2xl p-4 border border-white/10 hover:bg-white/10 transition-colors">
            <div className="p-2.5 bg-brand-green/10 text-brand-green rounded-xl">
              <Clock size={24} />
            </div>
            <div>
              <h4 className="font-semibold text-sm">Svar Inom 15 Minuter</h4>
              <p className="text-xs text-white/60 mt-0.5">Snabb och kostnadsfri budvärdering.</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white/5 rounded-2xl p-4 border border-white/10 hover:bg-white/10 transition-colors">
            <div className="p-2.5 bg-brand-green/10 text-brand-green rounded-xl">
              <Truck size={24} />
            </div>
            <div>
              <h4 className="font-semibold text-sm">Klimatkompenserat</h4>
              <p className="text-xs text-white/60 mt-0.5">Vi arbetar för grönare transporter.</p>
            </div>
          </div>
        </div>

        {/* Main Links grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand info */}
          <div className="space-y-4">
            <button 
              onClick={() => handleLinkClick('hem')}
              className="flex items-center gap-2.5 text-left group"
            >
              <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-white text-brand-navy">
                <Truck size={20} />
              </div>
              <div>
                <span className="text-xl font-bold tracking-tight text-white">
                  Enklare<span className="text-brand-green">Bud</span>
                </span>
                <span className="block text-[9px] uppercase tracking-widest text-white/40 font-bold -mt-1">
                  Premium Delivery
                </span>
              </div>
            </button>
            <p className="text-sm text-white/70 leading-relaxed">
              Vi förenklar transportbranschen i Sverige. Genom vår digitala plattform får du snabba, kostnadsfria offerter från pålitliga lokala transportörer.
            </p>
          </div>

          {/* Quick links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-sm uppercase tracking-wider text-brand-green">Snabblänkar</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button 
                  onClick={() => handleLinkClick('hem')}
                  className="text-white/70 hover:text-white transition-colors hover:translate-x-0.5 inline-block duration-255"
                >
                  Hem
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLinkClick('tjanster')}
                  className="text-white/70 hover:text-white transition-colors hover:translate-x-0.5 inline-block duration-255"
                >
                  Tjänster
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLinkClick('om-oss')}
                  className="text-white/70 hover:text-white transition-colors hover:translate-x-0.5 inline-block duration-255"
                >
                  Om oss
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLinkClick('platser')}
                  className="text-white/70 hover:text-white transition-colors hover:translate-x-0.5 inline-block duration-255"
                >
                  Platser
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLinkClick('kontakt')}
                  className="text-white/70 hover:text-white transition-colors hover:translate-x-0.5 inline-block duration-255"
                >
                  Kontakt
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h3 className="font-semibold text-sm uppercase tracking-wider text-brand-green">Kontaktuppgifter</h3>
            <ul className="space-y-3.5 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-brand-green mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium text-white">0760 77 75 77</p>
                  <p className="text-xs text-white/50">Mån-Fre: 08:00 - 17:00</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-brand-green mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium text-white">info@enklarebud.se</p>
                  <p className="text-xs text-white/50">Vi svarar alltid inom 24 timmar</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-brand-green mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium text-white">Hejargatan 1</p>
                  <p className="text-xs text-white/50">632 22 Eskilstuna</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter / CTA */}
          <div className="space-y-4">
            <h3 className="font-semibold text-sm uppercase tracking-wider text-brand-green">Begär Offert</h3>
            <p className="text-sm text-white/70 leading-relaxed">
              Behöver du bud eller flytthjälp? Skicka en kostnadsfri förfrågan och få prisförslag från flera seriösa transportörer.
            </p>
            <button
              onClick={onOpenQuote}
              className="w-full flex items-center justify-center gap-2 bg-brand-green hover:bg-brand-green/90 text-white font-semibold py-2.5 px-4 rounded-xl transition-all duration-300 shadow-premium hover:shadow-premium-lg"
            >
              Kom igång nu
            </button>
          </div>

        </div>

        {/* Footer bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© {currentYear} EnklareBud AB. Alla rättigheter förbehållna. Godkänd för F-skatt.</p>
          <div className="flex items-center gap-1.5">
            <span>Skapad med</span>
            <Heart size={12} className="text-red-500 fill-red-500" />
            <span>för trygga transporter i Sverige.</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
