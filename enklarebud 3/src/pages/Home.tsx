import { useState } from 'react';
import { 
  ArrowRight, Shield, Clock, ArrowUpRight, 
  ChevronDown, MessageSquare, Zap, BadgePercent, CheckCircle, Leaf
} from 'lucide-react';

interface HomeProps {
  onOpenQuote: () => void;
  onTabChange: (tab: string) => void;
}

export default function Home({ onOpenQuote, onTabChange }: HomeProps) {
  // Accordion State for FAQs
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Kalkylator State
  const [calcFrom, setCalcFrom] = useState('Eskilstuna');
  const [calcTo, setCalcTo] = useState('Stockholm');
  const [calcType, setCalcType] = useState('paket');
  const [isCalculating, setIsCalculating] = useState(false);
  const [calcResult, setCalcResult] = useState<{ price: string; time: string; co2: string } | null>({
    price: '349 - 590 kr',
    time: '2 - 4 timmar',
    co2: '1.8 kg CO2 (Klimatkompenserat)'
  });

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleCalculator = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCalculating(true);
    setTimeout(() => {
      let basePrice = 300;
      let baseTime = '2-3 timmar';
      let co2 = '1.5 kg CO2';

      // Simple calculation logic
      const distanceFactor = (calcFrom === calcTo) ? 0.4 : 1.8;
      
      if (calcType === 'paket') {
        basePrice = Math.round(180 * distanceFactor);
        baseTime = calcFrom === calcTo ? '1-2 timmar' : '2-4 timmar';
        co2 = calcFrom === calcTo ? '0.6 kg CO2' : '2.1 kg CO2';
      } else if (calcType === 'mobel') {
        basePrice = Math.round(450 * distanceFactor);
        baseTime = calcFrom === calcTo ? '2-3 timmar' : '3-5 timmar';
        co2 = calcFrom === calcTo ? '1.2 kg CO2' : '3.8 kg CO2';
      } else {
        basePrice = Math.round(650 * distanceFactor);
        baseTime = calcFrom === calcTo ? '1-2 timmar (Express)' : '2-3 timmar (Express)';
        co2 = calcFrom === calcTo ? '1.5 kg CO2' : '4.5 kg CO2';
      }

      setCalcResult({
        price: `${Math.max(150, Math.round(basePrice * 0.95))} - ${Math.round(basePrice * 1.3)} kr`,
        time: baseTime,
        co2: `${co2} (Klimatkompenserat)`
      });
      setIsCalculating(false);
    }, 600);
  };

  const faqs = [
    {
      q: 'Hur snabbt får jag en offert?',
      a: 'När du skickar in din förfrågan behandlas den direkt av vårt system och matchas mot lokala transportörer. De flesta kunder får sina första offerter via e-post och SMS inom 15 minuter.'
    },
    {
      q: 'Är leverantörerna pålitliga?',
      a: 'Ja, absolut. Vi samarbetar endast med noga kontrollerade transportföretag i Sverige. Vi verifierar F-skattsedel, yrkestrafiktillstånd samt ansvarsförsäkringar så att ditt gods alltid är i trygga händer.'
    },
    {
      q: 'Kostar det något att använda EnklareBud?',
      a: 'Nej, vår tjänst är 100% kostnadsfri för dig som kund. Det kostar inget att göra en förfrågan eller ta emot offerter.'
    },
    {
      q: 'Måste jag välja någon av offerterna?',
      a: 'Nej, din förfrågan är helt utan förbindelse. Om inget av förslagen passar dig kan du enkelt tacka nej utan att det kostar någonting.'
    }
  ];

  return (
    <div className="space-y-24 pb-20 animate-fade-in-up">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center pt-28 pb-16 bg-gradient-to-b from-brand-beige/50 via-white to-brand-gray/30 overflow-hidden">
        {/* Soft background light beams */}
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-brand-beige/60 rounded-full blur-3xl -z-10 animate-pulse-slow" />
        <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-brand-green/5 rounded-full blur-3xl -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left side text */}
            <div className="lg:col-span-6 space-y-8 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-navy/5 border border-brand-navy/10 text-brand-navy text-xs font-semibold uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-ping" />
                Bud & leveranser i Sverige
              </div>
              
              <div className="space-y-4">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-brand-dark leading-[1.1] font-serif">
                  Få offert snabbt
                  <span className="block text-brand-navy/80 font-normal italic mt-1">Gratis och enkelt</span>
                </h1>
                <p className="text-base sm:text-lg text-brand-muted max-w-lg leading-relaxed">
                  Begär en gratis budvärdering idag och hitta rätt lösning för din leverans. Snabbt, smidigt och helt utan förbindelse.
                </p>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <button
                  onClick={onOpenQuote}
                  className="bg-brand-navy hover:bg-brand-navy/95 text-white font-semibold px-8 py-3.5 rounded-xl shadow-premium hover:shadow-premium-lg transition-all duration-300 text-center hover:-translate-y-0.5"
                >
                  Begär offert
                </button>
                <button
                  onClick={() => {
                    onTabChange('tjanster');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="bg-white hover:bg-brand-gray border border-brand-gray text-brand-dark font-semibold px-8 py-3.5 rounded-xl shadow-premium hover:shadow-premium-lg transition-all duration-300 text-center"
                >
                  Se våra tjänster
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center gap-6 pt-4 text-xs font-medium text-brand-muted border-t border-brand-gray/60">
                <div className="flex items-center gap-1.5">
                  <span className="text-brand-green text-lg">✓</span>
                  <span>100% Kostnadsfritt</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-brand-green text-lg">✓</span>
                  <span>Ej bindande</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-brand-green text-lg">✓</span>
                  <span>Kvalitetssäkrade kurirer</span>
                </div>
              </div>
            </div>

            {/* Right side Visual */}
            <div className="lg:col-span-6 relative flex justify-center">
              <div className="relative w-full max-w-md md:max-w-lg aspect-square sm:aspect-[4/3] lg:aspect-square rounded-3xl overflow-hidden shadow-premium-lg bg-brand-beige animate-float">
                {/* Custom layout of professional logistic scene */}
                <img 
                  src="https://images.pexels.com/photos/7362961/pexels-photo-7362961.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600" 
                  alt="EnklareBud premium delivery" 
                  className="object-cover w-full h-full filter saturate-[0.85] contrast-[1.05]"
                />
                
                {/* Elegant overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/60 via-transparent to-transparent" />
              </div>

              {/* Floating Glassmorphism Cards */}
              <div className="absolute -left-4 top-1/4 lounge-glass shadow-premium rounded-2xl p-4 flex items-center gap-3 border border-white/80 animate-float-slow">
                <div className="p-2 bg-brand-navy text-white rounded-xl shadow-inner">
                  <Clock size={18} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-brand-muted font-bold">Responstid</p>
                  <p className="text-sm font-bold text-brand-dark">24h offert</p>
                </div>
              </div>

              <div className="absolute -right-4 bottom-1/4 lounge-glass shadow-premium rounded-2xl p-4 flex items-center gap-3 border border-white/80">
                <div className="p-2 bg-brand-green/10 text-brand-green rounded-xl">
                  <Shield size={18} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-brand-muted font-bold">Trygg transport</p>
                  <p className="text-sm font-bold text-brand-dark">Pålitliga leverantörer</p>
                </div>
              </div>

              <div className="absolute bottom-6 left-12 lounge-glass-dark shadow-premium-lg rounded-2xl p-4 flex items-center gap-3 border border-white/10 text-white">
                <div className="p-1.5 bg-brand-green rounded-full">
                  <span className="block w-2.5 h-2.5 bg-white rounded-full animate-ping" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-white/90">Gratis förfrågan</p>
                  <p className="text-[10px] text-white/60">Skicka på 1 minut</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. WHY CHOOSE ENKLAREBUD */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl font-serif text-brand-dark font-semibold">
            Varför välja EnklareBud?
          </h2>
          <p className="text-brand-muted text-base">
            Vi bygger broar mellan pålitliga svenska transportföretag och kunder som behöver snabba, säkra budleveranser.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Benefit 1 */}
          <div className="bg-brand-gray/30 border border-brand-gray rounded-2xl p-8 hover:bg-white hover:border-brand-navy/10 hover:shadow-premium-lg transition-all duration-500 group">
            <div className="w-12 h-12 rounded-xl bg-brand-navy/5 text-brand-navy flex items-center justify-center mb-6 group-hover:bg-brand-navy group-hover:text-white transition-colors duration-300">
              <Zap size={22} />
            </div>
            <h3 className="text-xl font-bold text-brand-dark mb-3">Smidig budleverans</h3>
            <p className="text-brand-muted text-sm leading-relaxed">
              Glöm krångliga bokningssystem. Fyll i din förfrågan på en minut och få prisförslag direkt i mobilen och inkorgen.
            </p>
          </div>

          {/* Benefit 2 */}
          <div className="bg-brand-gray/30 border border-brand-gray rounded-2xl p-8 hover:bg-white hover:border-brand-navy/10 hover:shadow-premium-lg transition-all duration-500 group">
            <div className="w-12 h-12 rounded-xl bg-brand-navy/5 text-brand-navy flex items-center justify-center mb-6 group-hover:bg-brand-navy group-hover:text-white transition-colors duration-300">
              <BadgePercent size={22} />
            </div>
            <h3 className="text-xl font-bold text-brand-dark mb-3">Prisvärd service</h3>
            <p className="text-brand-muted text-sm leading-relaxed">
              Vi matchar din leverans mot flera åkare. Konkurrensen gör att du alltid får det mest kostnadseffektiva priset på marknaden.
            </p>
          </div>

          {/* Benefit 3 */}
          <div className="bg-brand-gray/30 border border-brand-gray rounded-2xl p-8 hover:bg-white hover:border-brand-navy/10 hover:shadow-premium-lg transition-all duration-500 group">
            <div className="w-12 h-12 rounded-xl bg-brand-navy/5 text-brand-navy flex items-center justify-center mb-6 group-hover:bg-brand-navy group-hover:text-white transition-colors duration-300">
              <MessageSquare size={22} />
            </div>
            <h3 className="text-xl font-bold text-brand-dark mb-3">Utmärkt kundsupport</h3>
            <p className="text-brand-muted text-sm leading-relaxed">
              Vårt supportteam finns här för dig hela vägen från förfrågan till slutförd leverans. Personlig service på svenska.
            </p>
          </div>

        </div>
      </section>

      {/* 3. HOW IT WORKS (3 STEPS) */}
      <section className="bg-brand-gray/30 py-20 border-y border-brand-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="text-3xl sm:text-4xl font-serif text-brand-dark font-semibold">
              Hur det fungerar
            </h2>
            <p className="text-brand-muted text-sm sm:text-base">
              Tre enkla steg för att få din leverans utförd till bästa pris, helt utan krångel.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative">
            {/* Connecting lines for desktop */}
            <div className="hidden md:block absolute top-16 left-1/6 right-1/6 h-[1.5px] bg-brand-beige -z-10" />

            {/* Step 1 */}
            <div className="text-center space-y-4 group">
              <div className="w-16 h-16 rounded-full bg-white border border-brand-gray shadow-premium flex items-center justify-center mx-auto text-lg font-bold text-brand-navy group-hover:border-brand-navy transition-all duration-300">
                1
              </div>
              <h3 className="text-lg font-bold text-brand-dark">Skicka förfrågan</h3>
              <p className="text-brand-muted text-xs sm:text-sm max-w-xs mx-auto leading-relaxed">
                Fyll i vårt enkla formulär med detaljer om vad som ska transporteras samt hämt- och lämningsadress.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center space-y-4 group">
              <div className="w-16 h-16 rounded-full bg-white border border-brand-gray shadow-premium flex items-center justify-center mx-auto text-lg font-bold text-brand-navy group-hover:border-brand-navy transition-all duration-300">
                2
              </div>
              <h3 className="text-lg font-bold text-brand-dark">Få offert</h3>
              <p className="text-brand-muted text-xs sm:text-sm max-w-xs mx-auto leading-relaxed">
                Vi matchar din förfrågan och du får kostnadsfria offerter från kontrollerade budfirmor inom 15 minuter.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center space-y-4 group">
              <div className="w-16 h-16 rounded-full bg-white border border-brand-gray shadow-premium flex items-center justify-center mx-auto text-lg font-bold text-brand-navy group-hover:border-brand-navy transition-all duration-300">
                3
              </div>
              <h3 className="text-lg font-bold text-brand-dark">Boka leverans</h3>
              <p className="text-brand-muted text-xs sm:text-sm max-w-xs mx-auto leading-relaxed">
                Jämför priser och omdömen. Boka den transportör som passar dina önskemål och din budget bäst.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE PRICE ESTIMATOR (OFFERT-KALKYLATOR) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-brand-navy text-white rounded-3xl overflow-hidden p-8 sm:p-12 lg:p-16 relative">
          {/* Decorative backdrop graphics */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/[0.03] rounded-full blur-3xl -z-0" />
          <div className="absolute -bottom-10 -left-10 w-[200px] h-[200px] bg-brand-green/[0.07] rounded-full blur-2xl -z-0" />

          {/* Left Column: Info */}
          <div className="lg:col-span-5 space-y-6 relative z-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-brand-green text-xs font-semibold uppercase tracking-wider">
              <Zap size={12} />
              Snabbkalkylator
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold leading-tight">
              Testa vårt smarta prisestimat
            </h2>
            <p className="text-white/70 text-sm sm:text-base leading-relaxed">
              Välj ort och typ av transport för att få en omedelbar indikation av pris, leveranstid och klimatpåverkan.
            </p>
            
            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-3 text-xs text-white/80">
                <CheckCircle size={16} className="text-brand-green shrink-0" />
                <span>Baserat på aktuella marknadspriser i Mälardalen</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-white/80">
                <Leaf size={16} className="text-brand-green shrink-0" />
                <span>Inkluderar klimatkompensation för samtliga resor</span>
              </div>
            </div>
          </div>

          {/* Right Column: Calculator Widget */}
          <div className="lg:col-span-7 relative z-10 w-full">
            <div className="bg-white text-brand-dark rounded-2xl p-6 sm:p-8 shadow-premium-lg">
              <form onSubmit={handleCalculator} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Från */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-brand-navy uppercase tracking-wider">Från (Stad)</label>
                    <select 
                      value={calcFrom} 
                      onChange={e => setCalcFrom(e.target.value)}
                      className="w-full px-3 py-2 border border-brand-gray rounded-lg text-sm bg-brand-gray/30 focus:outline-none focus:ring-2 focus:ring-brand-navy/20 focus:border-brand-navy transition-all"
                    >
                      <option value="Eskilstuna">Eskilstuna</option>
                      <option value="Stockholm">Stockholm</option>
                      <option value="Västerås">Västerås</option>
                      <option value="Örebro">Örebro</option>
                      <option value="Södertälje">Södertälje</option>
                      <option value="Nyköping">Nyköping</option>
                    </select>
                  </div>

                  {/* Till */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-brand-navy uppercase tracking-wider">Till (Stad)</label>
                    <select 
                      value={calcTo} 
                      onChange={e => setCalcTo(e.target.value)}
                      className="w-full px-3 py-2 border border-brand-gray rounded-lg text-sm bg-brand-gray/30 focus:outline-none focus:ring-2 focus:ring-brand-navy/20 focus:border-brand-navy transition-all"
                    >
                      <option value="Stockholm">Stockholm</option>
                      <option value="Eskilstuna">Eskilstuna</option>
                      <option value="Västerås">Västerås</option>
                      <option value="Örebro">Örebro</option>
                      <option value="Södertälje">Södertälje</option>
                      <option value="Nyköping">Nyköping</option>
                    </select>
                  </div>

                </div>

                {/* Leveranstyp */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-brand-navy uppercase tracking-wider block">Typ av leverans</label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setCalcType('paket')}
                      className={`py-2 px-3 text-xs font-semibold rounded-lg border transition-all ${
                        calcType === 'paket' 
                          ? 'border-brand-navy bg-brand-navy/5 text-brand-navy' 
                          : 'border-brand-gray hover:border-brand-navy/30 text-brand-muted'
                      }`}
                    >
                      Paket
                    </button>
                    <button
                      type="button"
                      onClick={() => setCalcType('mobel')}
                      className={`py-2 px-3 text-xs font-semibold rounded-lg border transition-all ${
                        calcType === 'mobel' 
                          ? 'border-brand-navy bg-brand-navy/5 text-brand-navy' 
                          : 'border-brand-gray hover:border-brand-navy/30 text-brand-muted'
                      }`}
                    >
                      Möbler/Större
                    </button>
                    <button
                      type="button"
                      onClick={() => setCalcType('express')}
                      className={`py-2 px-3 text-xs font-semibold rounded-lg border transition-all ${
                        calcType === 'express' 
                          ? 'border-brand-navy bg-brand-navy/5 text-brand-navy' 
                          : 'border-brand-gray hover:border-brand-navy/30 text-brand-muted'
                      }`}
                    >
                      Expressbud
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isCalculating}
                  className="w-full bg-brand-navy hover:bg-brand-navy/95 text-white font-semibold py-3 rounded-xl transition-all shadow-premium hover:shadow-premium-lg flex items-center justify-center gap-2"
                >
                  {isCalculating ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Beräknar priser...</span>
                    </>
                  ) : (
                    <span>Visa estimat</span>
                  )}
                </button>
              </form>

              {/* Estimate results area */}
              {calcResult && (
                <div className="mt-6 p-4 rounded-xl bg-brand-gray/50 border border-brand-gray/80 space-y-3.5 animate-fade-in-up">
                  <div className="flex justify-between items-center text-sm border-b border-brand-gray pb-2">
                    <span className="text-brand-muted text-xs">Estimerat prisintervall</span>
                    <span className="font-bold text-brand-navy text-base">{calcResult.price}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-brand-muted">Leveranstid (estimat)</span>
                    <span className="font-semibold text-brand-dark">{calcResult.time}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-brand-muted">Klimatavtryck</span>
                    <span className="font-semibold text-brand-green flex items-center gap-1">
                      <Leaf size={12} />
                      {calcResult.co2}
                    </span>
                  </div>

                  <div className="pt-2 text-center">
                    <button
                      onClick={onOpenQuote}
                      className="text-xs font-bold text-brand-navy hover:text-brand-navy/80 hover:underline flex items-center gap-1 mx-auto"
                    >
                      Begär officiell offert för detta
                      <ArrowRight size={12} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 5. SERVICES PREVIEW CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-4">
          <div className="space-y-3">
            <h2 className="text-3xl sm:text-4xl font-serif text-brand-dark font-semibold">Våra mest populära tjänster</h2>
            <p className="text-brand-muted text-sm sm:text-base max-w-xl">
              Vi erbjuder ett brett nätverk av transportörer med kapacitet för allt från småkuvert till kompletta företagsflyttar.
            </p>
          </div>
          <button
            onClick={() => {
              onTabChange('tjanster');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-sm font-bold text-brand-navy hover:text-brand-navy/85 hover:underline flex items-center gap-1 shrink-0"
          >
            Se alla tjänster
            <ArrowUpRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1 */}
          <div className="bg-white border border-brand-gray rounded-2xl p-6 hover:shadow-premium-lg transition-all duration-300 flex flex-col justify-between h-[250px]">
            <div>
              <span className="inline-block text-xs font-semibold px-2 py-1 rounded bg-brand-beige/50 text-brand-navy mb-4">Snabb & lokal</span>
              <h3 className="text-lg font-bold text-brand-dark mb-2">Budleverans</h3>
              <p className="text-xs text-brand-muted leading-relaxed">
                När tid är en faktor. Snabb upphämtning och leverans av bud och försändelser i hela Mälardalen.
              </p>
            </div>
            <button 
              onClick={onOpenQuote}
              className="text-xs font-semibold text-brand-navy hover:text-brand-navy/80 flex items-center gap-1 pt-4 border-t border-brand-gray/50 w-full justify-between"
            >
              <span>Begär offert</span>
              <ArrowRight size={12} />
            </button>
          </div>

          {/* Card 2 */}
          <div className="bg-white border border-brand-gray rounded-2xl p-6 hover:shadow-premium-lg transition-all duration-300 flex flex-col justify-between h-[250px]">
            <div>
              <span className="inline-block text-xs font-semibold px-2 py-1 rounded bg-brand-beige/50 text-brand-navy mb-4">Företag</span>
              <h3 className="text-lg font-bold text-brand-dark mb-2">Företagsleveranser</h3>
              <p className="text-xs text-brand-muted leading-relaxed">
                Skräddarsydda budlösningar och ruttplanering för företag. Allt från dokument till pallgods.
              </p>
            </div>
            <button 
              onClick={onOpenQuote}
              className="text-xs font-semibold text-brand-navy hover:text-brand-navy/80 flex items-center gap-1 pt-4 border-t border-brand-gray/50 w-full justify-between"
            >
              <span>Begär offert</span>
              <ArrowRight size={12} />
            </button>
          </div>

          {/* Card 3 */}
          <div className="bg-white border border-brand-gray rounded-2xl p-6 hover:shadow-premium-lg transition-all duration-300 flex flex-col justify-between h-[250px]">
            <div>
              <span className="inline-block text-xs font-semibold px-2 py-1 rounded bg-brand-beige/50 text-brand-navy mb-4">Tungt & skrymmande</span>
              <h3 className="text-lg font-bold text-brand-dark mb-2">Möbeltransport</h3>
              <p className="text-xs text-brand-muted leading-relaxed">
                Skonsam hantering och transport av möbler, vitvaror och heminredning direkt hem till dörren.
              </p>
            </div>
            <button 
              onClick={onOpenQuote}
              className="text-xs font-semibold text-brand-navy hover:text-brand-navy/80 flex items-center gap-1 pt-4 border-t border-brand-gray/50 w-full justify-between"
            >
              <span>Begär offert</span>
              <ArrowRight size={12} />
            </button>
          </div>

          {/* Card 4 */}
          <div className="bg-white border border-brand-gray rounded-2xl p-6 hover:shadow-premium-lg transition-all duration-300 flex flex-col justify-between h-[250px]">
            <div>
              <span className="inline-block text-xs font-semibold px-2 py-1 rounded bg-brand-beige/50 text-brand-navy mb-4">Helhetslösning</span>
              <h3 className="text-lg font-bold text-brand-dark mb-2">Flytthjälp</h3>
              <p className="text-xs text-brand-muted leading-relaxed">
                Smidig flytthjälp med bärhjälp och säker transport. Perfekt för lägenheter, hus och kontor.
              </p>
            </div>
            <button 
              onClick={onOpenQuote}
              className="text-xs font-semibold text-brand-navy hover:text-brand-navy/80 flex items-center gap-1 pt-4 border-t border-brand-gray/50 w-full justify-between"
            >
              <span>Begär offert</span>
              <ArrowRight size={12} />
            </button>
          </div>

        </div>
      </section>

      {/* 6. FAQ PREVIEW ACCORDIONS */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <h2 className="text-3xl sm:text-4xl font-serif text-brand-dark font-semibold">Vanliga frågor</h2>
          <p className="text-brand-muted text-sm sm:text-base">
            Här hittar du svar på de vanligaste frågorna om att beställa bud och leveranser via EnklareBud.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div 
                key={index} 
                className="border border-brand-gray rounded-2xl overflow-hidden bg-white shadow-premium transition-all duration-300"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between p-6 text-left font-bold text-brand-dark hover:bg-brand-gray/20 transition-colors"
                >
                  <span className="text-sm sm:text-base">{faq.q}</span>
                  <ChevronDown 
                    size={18} 
                    className={`text-brand-muted transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180 text-brand-navy' : ''}`} 
                  />
                </button>
                
                <div 
                  className={`transition-all duration-300 overflow-hidden ${
                    isOpen ? 'max-h-48 border-t border-brand-gray/50' : 'max-h-0'
                  }`}
                >
                  <p className="p-6 text-sm text-brand-muted leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#fcfbf9] border border-brand-beige rounded-[2.5rem] overflow-hidden p-8 sm:p-12 lg:p-16 text-center space-y-6 relative">
          <div className="absolute top-0 left-0 w-32 h-32 bg-brand-beige/40 rounded-full blur-2xl" />
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-brand-green/10 rounded-full blur-2xl" />
          
          <div className="max-w-xl mx-auto space-y-4 relative z-10">
            <h2 className="text-3xl sm:text-5xl font-serif text-brand-dark font-semibold">
              Klar att få din offert?
            </h2>
            <p className="text-brand-muted text-sm sm:text-base leading-relaxed">
              Begär en gratis budvärdering idag och hitta rätt lösning för din leverans. Snabbt, smidigt och utan förbindelse.
            </p>
          </div>

          <div className="pt-4 relative z-10">
            <button
              onClick={onOpenQuote}
              className="bg-brand-navy hover:bg-brand-navy/95 text-white font-semibold px-10 py-4 rounded-xl shadow-premium hover:shadow-premium-lg transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
            >
              Begär gratis offert nu
            </button>
          </div>

          <div className="flex justify-center items-center gap-6 pt-6 text-xs text-brand-muted relative z-10 border-t border-brand-gray max-w-md mx-auto">
            <span>✓ Svar inom 15 min</span>
            <span>•</span>
            <span>✓ Kostnadsfritt</span>
            <span>•</span>
            <span>✓ Tryggt & Säkert</span>
          </div>
        </div>
      </section>

    </div>
  );
}
