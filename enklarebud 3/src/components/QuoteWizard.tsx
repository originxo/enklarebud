import { useState, useEffect } from 'react';
import { 
  X, ArrowRight, ChevronLeft, Check, Truck, Box, Sofa, 
  MapPin, Calendar, User, Mail, Phone, Sparkles, Clock, AlertCircle
} from 'lucide-react';

interface QuoteWizardProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

const SERVICES = [
  { id: 'budleverans', title: 'Budleverans', desc: 'Snabb budbil för direktleverans', icon: Truck },
  { id: 'paketleverans', title: 'Paketleverans', desc: 'Smidig frakt av mindre paket', icon: Box },
  { id: 'mobeltransport', title: 'Möbeltransport', desc: 'Trygg transport av möbler', icon: Sofa },
  { id: 'expressleverans', title: 'Expressleverans', desc: 'När varje minut räknas', icon: Clock },
  { id: 'flytthjalp', title: 'Flytthjälp', desc: 'Professionell flytthjälp privat/företag', icon: Sparkles },
  { id: 'foretagsleverans', title: 'Företagsleverans', desc: 'Skräddarsydda logistikavtal', icon: Box },
];

export default function QuoteWizard({ isOpen, onClose, initialService }: QuoteWizardProps) {
  const [step, setStep] = useState(1);
  const [loadingStep, setLoadingStep] = useState(0);
  const [loadingText, setLoadingText] = useState('');
  const [formData, setFormData] = useState({
    serviceType: initialService || '',
    pickupAddress: '',
    deliveryAddress: '',
    date: '',
    description: '',
    name: '',
    email: '',
    phone: '',
    isCompany: false,
    companyName: ''
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    if (initialService) {
      setFormData(prev => ({ ...prev, serviceType: initialService }));
    }
  }, [initialService]);

  // Handle ESC key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validateStep = () => {
    const newErrors: { [key: string]: string } = {};
    if (step === 1 && !formData.serviceType) {
      newErrors.serviceType = 'Välj en typ av leverans för att fortsätta.';
    }
    if (step === 2) {
      if (!formData.pickupAddress.trim()) newErrors.pickupAddress = 'Vänligen ange upphämtningsadress.';
      if (!formData.deliveryAddress.trim()) newErrors.deliveryAddress = 'Vänligen ange leveransadress.';
      if (!formData.date) newErrors.date = 'Välj önskat datum.';
    }
    if (step === 3) {
      if (!formData.name.trim()) newErrors.name = 'Vänligen ange ditt namn.';
      if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Ange en giltig e-postadress.';
      if (!formData.phone.trim()) newErrors.phone = 'Vänligen ange ditt telefonnummer.';
      if (formData.isCompany && !formData.companyName.trim()) newErrors.companyName = 'Vänligen ange företagsnamn.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      if (step === 3) {
        // Start simulation loading
        setStep(4);
        startSimulation();
      } else {
        setStep(prev => prev + 1);
      }
    }
  };

  const handlePrev = () => {
    setStep(prev => prev - 1);
  };

  const startSimulation = () => {
    const steps = [
      { text: 'Analyserar leveransväg och avstånd...', delay: 800 },
      { text: 'Söker lediga kurirer i Eskilstuna-regionen...', delay: 1000 },
      { text: 'Beräknar bästa rutt & klimatkompenserade alternativ...', delay: 900 },
      { text: 'Sammanställer priser från certifierade partners...', delay: 700 },
      { text: 'Klart! Din förfrågan är registrerad.', delay: 500 }
    ];

    let current = 0;
    const run = () => {
      if (current < steps.length) {
        setLoadingText(steps[current].text);
        setLoadingStep(current + 1);
        setTimeout(() => {
          current++;
          run();
        }, steps[current].delay);
      } else {
        setStep(5);
      }
    };
    run();
  };

  const generateQuoteId = () => {
    return `EB-${Math.floor(100000 + Math.random() * 900000)}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-brand-navy/60 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      />
      
      {/* Modal Container */}
      <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-premium-lg transition-all duration-300">
        
        {/* Decorative Top Accent line */}
        <div className="h-1.5 w-full bg-gradient-to-r from-brand-navy via-brand-beige to-brand-green" />

        {/* Header */}
        <div className="flex items-center justify-between border-b border-brand-gray px-6 py-4 md:px-8">
          <div>
            <h3 className="text-xl font-semibold text-brand-dark">Begär gratis offert</h3>
            <p className="text-xs text-brand-muted mt-0.5">Enkelt, snabbt & utan förbindelse</p>
          </div>
          <button 
            onClick={onClose}
            className="rounded-full p-1.5 text-brand-muted hover:bg-brand-gray hover:text-brand-dark transition-colors"
            aria-label="Stäng modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Step Indicator (visible during form filling steps 1-3) */}
        {step <= 3 && (
          <div className="bg-brand-gray px-6 py-3 md:px-8 flex justify-between items-center border-b border-brand-gray/50">
            <span className="text-xs font-semibold text-brand-navy tracking-wide uppercase">Steg {step} av 3</span>
            <div className="flex gap-1.5">
              {[1, 2, 3].map((s) => (
                <div 
                  key={s} 
                  className={`h-1.5 w-8 rounded-full transition-all duration-300 ${
                    s === step 
                      ? 'bg-brand-navy w-12' 
                      : s < step 
                        ? 'bg-brand-green' 
                        : 'bg-brand-beige'
                  }`}
                />
              ))}
            </div>
          </div>
        )}

        {/* Body content */}
        <div className="px-6 py-6 md:px-8 md:py-8 max-h-[70vh] overflow-y-auto">
          {/* STEP 1: SERVICE TYPE */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="text-center max-w-md mx-auto mb-6">
                <h4 className="font-serif text-2xl text-brand-dark font-medium">Vad behöver du få levererat?</h4>
                <p className="text-brand-muted text-sm mt-1">Välj den tjänst som bäst motsvarar ditt behov så anpassar vi offerten direkt.</p>
              </div>

              {errors.serviceType && (
                <div className="flex items-center gap-2 p-3 bg-red-50 text-red-700 text-sm rounded-lg border border-red-100">
                  <AlertCircle size={16} />
                  <span>{errors.serviceType}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SERVICES.map((srv) => {
                  const IconComp = srv.icon;
                  const isSelected = formData.serviceType === srv.id;
                  return (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => {
                        setFormData(prev => ({ ...prev, serviceType: srv.id }));
                        setErrors(prev => ({ ...prev, serviceType: '' }));
                      }}
                      className={`flex items-start text-left p-4 rounded-xl border transition-all duration-300 hover:shadow-premium group ${
                        isSelected 
                          ? 'border-brand-navy bg-brand-navy/[0.03] ring-1 ring-brand-navy' 
                          : 'border-brand-gray bg-brand-gray/30 hover:border-brand-navy/30'
                      }`}
                    >
                      <div className={`p-2 rounded-lg mr-3 transition-colors ${
                        isSelected ? 'bg-brand-navy text-white' : 'bg-brand-beige text-brand-navy group-hover:bg-brand-navy/10'
                      }`}>
                        <IconComp size={20} />
                      </div>
                      <div>
                        <h5 className="font-semibold text-brand-dark text-sm">{srv.title}</h5>
                        <p className="text-xs text-brand-muted mt-0.5">{srv.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 2: ADDRESSES & DETAILS */}
          {step === 2 && (
            <div className="space-y-5">
              <div className="text-center max-w-md mx-auto mb-4">
                <h4 className="font-serif text-2xl text-brand-dark font-medium">Transportdetaljer</h4>
                <p className="text-brand-muted text-sm mt-1">Ange varifrån vi hämtar och var vi lämnar godset, samt önskat datum.</p>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-brand-dark uppercase tracking-wider flex items-center gap-1.5">
                      <MapPin size={12} className="text-brand-navy" />
                      Upphämtningsadress
                    </label>
                    <input
                      type="text"
                      placeholder="Gata, postnummer, stad"
                      value={formData.pickupAddress}
                      onChange={e => setFormData(prev => ({ ...prev, pickupAddress: e.target.value }))}
                      className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy/20 transition-all ${
                        errors.pickupAddress ? 'border-red-400 bg-red-50/20' : 'border-brand-gray bg-brand-gray/20 focus:border-brand-navy'
                      }`}
                    />
                    {errors.pickupAddress && <p className="text-xs text-red-500">{errors.pickupAddress}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-brand-dark uppercase tracking-wider flex items-center gap-1.5">
                      <MapPin size={12} className="text-brand-green" />
                      Leveransadress
                    </label>
                    <input
                      type="text"
                      placeholder="Gata, postnummer, stad"
                      value={formData.deliveryAddress}
                      onChange={e => setFormData(prev => ({ ...prev, deliveryAddress: e.target.value }))}
                      className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy/20 transition-all ${
                        errors.deliveryAddress ? 'border-red-400 bg-red-50/20' : 'border-brand-gray bg-brand-gray/20 focus:border-brand-navy'
                      }`}
                    />
                    {errors.deliveryAddress && <p className="text-xs text-red-500">{errors.deliveryAddress}</p>}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-brand-dark uppercase tracking-wider flex items-center gap-1.5">
                    <Calendar size={12} className="text-brand-navy" />
                    Önskat leveransdatum
                  </label>
                  <input
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    value={formData.date}
                    onChange={e => setFormData(prev => ({ ...prev, date: e.target.value }))}
                    className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy/20 transition-all ${
                      errors.date ? 'border-red-400 bg-red-50/20' : 'border-brand-gray bg-brand-gray/20 focus:border-brand-navy'
                    }`}
                  />
                  {errors.date && <p className="text-xs text-red-500">{errors.date}</p>}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-brand-dark uppercase tracking-wider">
                    Beskrivning av godset (valfritt)
                  </label>
                  <textarea
                    placeholder="T.ex. &quot;3 flyttkartonger och en medelstor soffa&quot; eller &quot;2 st europall, totalt 400kg&quot;."
                    value={formData.description}
                    onChange={e => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    rows={3}
                    className="w-full px-4 py-2.5 rounded-lg border border-brand-gray bg-brand-gray/20 text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy/20 focus:border-brand-navy transition-all"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: CONTACT INFO */}
          {step === 3 && (
            <div className="space-y-5">
              <div className="text-center max-w-md mx-auto mb-4">
                <h4 className="font-serif text-2xl text-brand-dark font-medium">Dina kontaktuppgifter</h4>
                <p className="text-brand-muted text-sm mt-1">Fyll i var vi ska skicka offerten. Det tar vanligtvis mindre än 15 minuter.</p>
              </div>

              <div className="space-y-4">
                <div className="flex gap-4 mb-4">
                  <label className="flex items-center gap-2 text-sm font-medium text-brand-dark cursor-pointer select-none">
                    <input
                      type="radio"
                      checked={!formData.isCompany}
                      onChange={() => setFormData(prev => ({ ...prev, isCompany: false }))}
                      className="accent-brand-navy h-4 w-4"
                    />
                    Privatperson
                  </label>
                  <label className="flex items-center gap-2 text-sm font-medium text-brand-dark cursor-pointer select-none">
                    <input
                      type="radio"
                      checked={formData.isCompany}
                      onChange={() => setFormData(prev => ({ ...prev, isCompany: true }))}
                      className="accent-brand-navy h-4 w-4"
                    />
                    Företag
                  </label>
                </div>

                {formData.isCompany && (
                  <div className="space-y-1.5 animate-fade-in-up">
                    <label className="text-xs font-semibold text-brand-dark uppercase tracking-wider">
                      Företagsnamn
                    </label>
                    <input
                      type="text"
                      placeholder="Företaget AB"
                      value={formData.companyName}
                      onChange={e => setFormData(prev => ({ ...prev, companyName: e.target.value }))}
                      className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy/20 transition-all ${
                        errors.companyName ? 'border-red-400 bg-red-50/20' : 'border-brand-gray bg-brand-gray/20 focus:border-brand-navy'
                      }`}
                    />
                    {errors.companyName && <p className="text-xs text-red-500">{errors.companyName}</p>}
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-brand-dark uppercase tracking-wider flex items-center gap-1.5">
                    <User size={12} className="text-brand-navy" />
                    Kontaktperson / Namn
                  </label>
                  <input
                    type="text"
                    placeholder="Förnamn Efternamn"
                    value={formData.name}
                    onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy/20 transition-all ${
                      errors.name ? 'border-red-400 bg-red-50/20' : 'border-brand-gray bg-brand-gray/20 focus:border-brand-navy'
                    }`}
                  />
                  {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-brand-dark uppercase tracking-wider flex items-center gap-1.5">
                      <Mail size={12} className="text-brand-navy" />
                      E-postadress
                    </label>
                    <input
                      type="email"
                      placeholder="namn@företag.se"
                      value={formData.email}
                      onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy/20 transition-all ${
                        errors.email ? 'border-red-400 bg-red-50/20' : 'border-brand-gray bg-brand-gray/20 focus:border-brand-navy'
                      }`}
                    />
                    {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-brand-dark uppercase tracking-wider flex items-center gap-1.5">
                      <Phone size={12} className="text-brand-navy" />
                      Telefonnummer
                    </label>
                    <input
                      type="tel"
                      placeholder="T.ex. 076 000 00 00"
                      value={formData.phone}
                      onChange={e => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                      className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy/20 transition-all ${
                        errors.phone ? 'border-red-400 bg-red-50/20' : 'border-brand-gray bg-brand-gray/20 focus:border-brand-navy'
                      }`}
                    />
                    {errors.phone && <p className="text-xs text-red-500">{errors.phone}</p>}
                  </div>
                </div>

                <p className="text-xs text-brand-muted leading-relaxed pt-2">
                  Genom att skicka förfrågan godkänner du att vi delar uppgifterna med kontrollerade transportörer i syfte att ta fram offerter enligt vår integritetspolicy.
                </p>
              </div>
            </div>
          )}

          {/* STEP 4: PROCESSING MATCHMAKING */}
          {step === 4 && (
            <div className="py-12 flex flex-col items-center justify-center text-center space-y-6">
              <div className="relative flex items-center justify-center">
                {/* Outer spin gradient */}
                <div className="h-20 w-20 rounded-full border-4 border-brand-beige border-t-brand-navy animate-spin" />
                <div className="absolute h-10 w-10 bg-brand-beige rounded-full flex items-center justify-center">
                  <Truck size={20} className="text-brand-navy animate-bounce" />
                </div>
              </div>
              <div className="space-y-2">
                <h4 className="font-serif text-xl text-brand-dark font-medium">Hittar bästa transportlösningar...</h4>
                <p className="text-sm text-brand-muted max-w-sm mx-auto h-12 flex items-center justify-center font-medium">
                  {loadingText}
                </p>
              </div>
              <div className="w-full max-w-xs bg-brand-beige h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-brand-navy h-full transition-all duration-500 rounded-full" 
                  style={{ width: `${(loadingStep / 5) * 100}%` }}
                />
              </div>
            </div>
          )}

          {/* STEP 5: SUCCESS */}
          {step === 5 && (
            <div className="py-8 text-center space-y-6 animate-fade-in-up">
              <div className="mx-auto h-16 w-16 bg-brand-green/10 text-brand-green rounded-full flex items-center justify-center">
                <Check size={32} strokeWidth={3} />
              </div>
              <div className="space-y-2">
                <h4 className="font-serif text-3xl text-brand-dark font-medium">Förfrågan inskickad!</h4>
                <p className="text-brand-muted text-sm max-w-md mx-auto">
                  Tack {formData.name}. Vi har tagit emot din förfrågan om <span className="font-semibold text-brand-dark">{SERVICES.find(s => s.id === formData.serviceType)?.title}</span>.
                </p>
              </div>

              {/* Summary Card */}
              <div className="bg-brand-gray/50 rounded-xl p-5 max-w-md mx-auto text-left space-y-3 border border-brand-gray">
                <div className="flex justify-between border-b border-brand-gray/60 pb-2 text-xs">
                  <span className="text-brand-muted">Referensnummer</span>
                  <span className="font-bold text-brand-dark tracking-wider">{generateQuoteId()}</span>
                </div>
                <div className="space-y-1.5 text-xs text-brand-dark">
                  <p><strong>Från:</strong> {formData.pickupAddress}</p>
                  <p><strong>Till:</strong> {formData.deliveryAddress}</p>
                  <p><strong>Datum:</strong> {formData.date}</p>
                  {formData.description && (
                    <p className="text-brand-muted mt-1 italic">"{formData.description}"</p>
                  )}
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-center gap-2 text-sm text-brand-dark font-medium">
                  <Clock size={16} className="text-brand-green" />
                  <span>Svar vanligtvis inom 15 minuter</span>
                </div>
                <p className="text-xs text-brand-muted max-w-sm mx-auto">
                  Vi matchar dig nu med kurirer och skickar dina offerter kostnadsfritt till <span className="underline">{formData.email}</span> och aviserar via SMS.
                </p>
              </div>

              <div className="pt-4">
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-lg bg-brand-navy hover:bg-brand-navy/95 text-white font-medium text-sm transition-all duration-300 shadow-premium hover:shadow-premium-lg"
                >
                  Stäng fönster
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer controls (visible for step 1-3) */}
        {step <= 3 && (
          <div className="border-t border-brand-gray px-6 py-4 md:px-8 flex justify-between bg-brand-gray/10">
            {step > 1 ? (
              <button
                type="button"
                onClick={handlePrev}
                className="flex items-center gap-1 text-sm font-semibold text-brand-navy hover:text-brand-navy/80 px-3 py-2 rounded-lg hover:bg-brand-gray transition-colors"
              >
                <ChevronLeft size={16} />
                Bakåt
              </button>
            ) : (
              <div />
            )}

            <button
              type="button"
              onClick={handleNext}
              className="flex items-center gap-1.5 text-sm font-semibold bg-brand-navy hover:bg-brand-navy/95 text-white px-5 py-2.5 rounded-lg shadow-premium hover:shadow-premium-lg hover:-translate-y-0.5 transition-all duration-300"
            >
              {step === 3 ? 'Skicka förfrågan' : 'Nästa steg'}
              <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
