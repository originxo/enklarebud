import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Truck } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onOpenQuote: () => void;
}

export default function Header({ activeTab, onTabChange, onOpenQuote }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'hem', label: 'Hem' },
    { id: 'tjanster', label: 'Tjänster' },
    { id: 'om-oss', label: 'Om oss' },
    { id: 'platser', label: 'Platser' },
    { id: 'kontakt', label: 'Kontakt' }
  ];

  const handleLinkClick = (id: string) => {
    onTabChange(id);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled 
            ? 'bg-white/80 backdrop-blur-md shadow-premium border-b border-brand-gray/50 py-3' 
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <button 
              onClick={() => handleLinkClick('hem')}
              className="flex items-center gap-2.5 text-left group focus:outline-none"
            >
              <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-brand-navy text-white transition-all duration-300 group-hover:scale-105 group-hover:shadow-premium">
                <Truck size={20} className="transition-transform group-hover:translate-x-0.5" />
              </div>
              <div>
                <span className="text-xl font-bold tracking-tight text-brand-dark group-hover:text-brand-navy transition-colors">
                  Enklare<span className="text-brand-green font-semibold">Bud</span>
                </span>
                <span className="block text-[9px] uppercase tracking-widest text-brand-muted font-bold -mt-1">
                  Premium Delivery
                </span>
              </div>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`text-sm font-medium tracking-wide transition-all relative py-1 focus:outline-none ${
                    activeTab === link.id 
                      ? 'text-brand-navy font-semibold' 
                      : 'text-brand-muted hover:text-brand-dark'
                  }`}
                >
                  {link.label}
                  {activeTab === link.id && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-green rounded-full animate-draw-line" />
                  )}
                </button>
              ))}
            </nav>

            {/* Header CTA Button */}
            <div className="hidden md:flex items-center gap-4">
              <button
                onClick={onOpenQuote}
                className="group flex items-center gap-2 bg-brand-navy hover:bg-brand-navy/95 text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-premium transition-all duration-300 hover:shadow-premium-lg hover:-translate-y-0.5 active:translate-y-0"
              >
                Begär offert
                <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-brand-dark hover:bg-brand-gray md:hidden transition-colors"
              aria-label={isMobileMenuOpen ? 'Stäng meny' : 'Öppna meny'}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <div 
        className={`fixed inset-0 z-30 bg-brand-navy/30 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      <div 
        className={`fixed top-0 right-0 bottom-0 z-30 w-4/5 max-w-sm bg-white shadow-premium-lg flex flex-col justify-between py-6 px-6 transition-transform duration-500 cubic-bezier(0.16, 1, 0.3, 1) md:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="space-y-8 pt-16">
          <div className="flex items-center gap-2 pb-6 border-b border-brand-gray">
            <div className="flex items-center justify-center h-9 w-9 rounded-lg bg-brand-navy text-white">
              <Truck size={18} />
            </div>
            <span className="text-lg font-bold tracking-tight text-brand-dark">
              Enklare<span className="text-brand-green font-semibold">Bud</span>
            </span>
          </div>

          <nav className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`text-left text-lg font-medium py-1.5 border-l-2 pl-3 transition-colors ${
                  activeTab === link.id 
                    ? 'border-brand-green text-brand-navy bg-brand-gray/30 font-semibold' 
                    : 'border-transparent text-brand-muted hover:text-brand-dark'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="space-y-4 pt-6 border-t border-brand-gray">
          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              onOpenQuote();
            }}
            className="w-full text-center flex items-center justify-center gap-2 bg-brand-navy hover:bg-brand-navy/95 text-white py-3 rounded-xl font-semibold shadow-premium"
          >
            Begär offert
            <ArrowRight size={16} />
          </button>
          
          <div className="text-center text-xs text-brand-muted">
            <p>Telefon: 0760 77 75 77</p>
            <p className="mt-1">Eskilstuna, Sverige</p>
          </div>
        </div>
      </div>
    </>
  );
}
