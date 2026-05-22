import { Shield, Sparkles, Clock, Check, Users } from 'lucide-react';

interface AboutProps {
  onOpenQuote: () => void;
}

export default function About({ onOpenQuote }: AboutProps) {
  const values = [
    {
      title: 'Enkelhet',
      desc: 'Att boka transport ska inte kräva timmar av telefonsamtal eller e-postande. Genom vår plattform får du svar direkt i mobilen.',
      icon: Sparkles
    },
    {
      title: 'Trygghet',
      desc: 'Vi verifierar trafiktillstånd, försäkringar och certifikat för samtliga transportörer i vårt nätverk. Ditt gods är i säkra händer.',
      icon: Shield
    },
    {
      title: 'Snabbhet',
      desc: 'Vi förstår vikten av punktlighet. Vårt nätverk gör att vi kan matcha rätt kurir till rätt uppdrag snabbare än traditionella firmor.',
      icon: Clock
    },
    {
      title: 'Service',
      desc: 'Vi sätter kunden i centrum. Vår support finns här för att hjälpa dig hela vägen från bokning till avlastning.',
      icon: Users
    }
  ];

  const stats = [
    { label: 'Snabb offert', val: 'Svar inom 15 minuter', desc: 'Vi skickar prisförslag snabbt via SMS och e-post.' },
    { label: 'Olika typer av leveranser', val: '8+ tjänstekategorier', desc: 'Hanterar allt från småbrev till tunga flyttlass.' },
    { label: 'Kostnadsfri förfrågan', val: 'Alltid 0 kr', desc: 'Inga dolda avgifter eller bindningstider för dig.' },
    { label: 'Seriösa leverantörer', val: '100% kontrollerade', desc: 'Vi garanterar F-skatt, försäkring och trafiktillstånd.' }
  ];

  return (
    <div className="space-y-24 pb-20 animate-fade-in-up">
      
      {/* 1. STORY & INTRO HERO */}
      <section className="bg-gradient-to-b from-brand-beige/40 to-transparent pt-32 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left text info */}
            <div className="lg:col-span-6 space-y-6 text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-navy/5 text-brand-navy text-xs font-semibold uppercase tracking-wider">
                Om EnklareBud
              </div>
              <h1 className="text-4xl sm:text-5xl font-serif text-brand-dark font-semibold leading-tight">
                Vi förenklar och tryggar svenska transporter
              </h1>
              <p className="text-brand-muted text-base leading-relaxed">
                EnklareBud startades med en tydlig vision: att göra det enklare för både privatpersoner och företag att hitta pålitlig, snabb och prisvärd budleverans i Sverige. Vi tyckte att transportbranschen var onödigt krånglig och ville skapa en transparent plattform.
              </p>
              <p className="text-brand-muted text-sm leading-relaxed">
                Idag har vi byggt upp ett starkt nätverk av certifierade transportörer och budfirmor runt om i Mälardalen och övriga Sverige. Med säte i Eskilstuna hjälper vi dagligen kunder att matcha sina transportbehov till rätt åkare – snabbt, smidigt och alltid utan extra kostnad eller bindning.
              </p>
            </div>

            {/* Right visual content */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="relative w-full max-w-lg aspect-[4/3] rounded-3xl overflow-hidden shadow-premium-lg bg-brand-beige">
                <img 
                  src="https://images.pexels.com/photos/7534185/pexels-photo-7534185.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800" 
                  alt="EnklareBud premium scandinavian workspace lobby" 
                  className="object-cover w-full h-full filter saturate-[0.85] contrast-[1.02]"
                />
                {/* Floating glass overlay card */}
                <div className="absolute bottom-6 right-6 left-6 lounge-glass shadow-premium rounded-2xl p-5 border border-white/80">
                  <h3 className="font-serif font-semibold text-brand-dark text-base">Vår mission</h3>
                  <p className="text-xs text-brand-muted mt-1 leading-relaxed">
                    Att förenkla vardagen för våra kunder genom att erbjuda en trygg, transparent och tidseffektiv logistikmatchning som gynnar både plånbok och miljö.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. VALUES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl font-serif text-brand-dark font-semibold">Våra kärnvärden</h2>
          <p className="text-brand-muted text-base">
            De värderingar som genomsyrar allt vi gör och styr hur vi matchar dina leveranser.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((v, i) => {
            const IconComp = v.icon;
            return (
              <div 
                key={i} 
                className="bg-brand-gray/30 border border-brand-gray rounded-2xl p-6 hover:shadow-premium-lg hover:border-brand-navy/10 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-brand-navy/5 text-brand-navy flex items-center justify-center mb-6">
                    <IconComp size={20} />
                  </div>
                  <h3 className="text-lg font-bold text-brand-dark mb-3">{v.title}</h3>
                  <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">{v.desc}</p>
                </div>
                <div className="pt-4 mt-6 border-t border-brand-gray/50 flex items-center gap-1.5 text-brand-green text-xs font-semibold">
                  <Check size={14} />
                  <span>EnklareBud Standard</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. STATS SECTION */}
      <section className="bg-brand-navy text-white py-20 border-y border-white/5 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-80 h-80 bg-brand-beige/[0.02] rounded-full blur-3xl -z-0" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-brand-green/[0.04] rounded-full blur-3xl -z-0" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold">Detta får du med EnklareBud</h2>
            <p className="text-white/70 text-sm sm:text-base">
              Vår plattform är uppbyggd för att leverera absolut högsta kvalitet i alla led.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((s, idx) => (
              <div 
                key={idx} 
                className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center space-y-3 hover:bg-white/10 transition-colors"
              >
                <span className="text-xs font-bold text-brand-green uppercase tracking-wider block">{s.label}</span>
                <span className="text-xl sm:text-2xl font-semibold font-serif block">{s.val}</span>
                <p className="text-xs text-white/60 leading-relaxed pt-2 border-t border-white/10">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. MEET THE COURIERS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 relative flex justify-center order-last lg:order-first">
            <div className="relative w-full max-w-md aspect-square rounded-3xl overflow-hidden shadow-premium-lg bg-brand-beige">
              <img 
                src="https://images.pexels.com/photos/6169048/pexels-photo-6169048.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600" 
                alt="EnklareBud professional courier loading a van" 
                className="object-cover w-full h-full filter saturate-[0.8] contrast-[1.02]"
              />
              <div className="absolute top-4 right-4 bg-brand-green text-white text-[10px] font-bold tracking-wider px-3 py-1 rounded-full uppercase shadow">
                Kontrollerad partner
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6 text-left">
            <h2 className="text-3xl sm:text-4xl font-serif text-brand-dark font-semibold">
              Ett brett och ansvarsfullt nätverk av transportörer
            </h2>
            <p className="text-brand-muted text-sm sm:text-base leading-relaxed">
              Vi ställer mycket höga krav på de budfirmor och åkare som ansluter sig till EnklareBud. Varje transportör genomgår en gedigen bakgrundskontroll där vi säkerställer att de innehar samtliga nödvändiga tillstånd och försäkringar.
            </p>
            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3">
                <div className="p-1 bg-brand-green/10 text-brand-green rounded-full mt-0.5 shrink-0">
                  <Check size={14} strokeWidth={3} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-dark text-sm">Yrkestrafiktillstånd</h4>
                  <p className="text-xs text-brand-muted">Obligatoriskt för alla transportörer på vår plattform.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-1 bg-brand-green/10 text-brand-green rounded-full mt-0.5 shrink-0">
                  <Check size={14} strokeWidth={3} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-dark text-sm">Godsansvarsförsäkring</h4>
                  <p className="text-xs text-brand-muted">Alla transporter är skyddade mot skador och förluster.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-1 bg-brand-green/10 text-brand-green rounded-full mt-0.5 shrink-0">
                  <Check size={14} strokeWidth={3} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-dark text-sm">Schyssta villkor & Kollektivavtal</h4>
                  <p className="text-xs text-brand-muted">Vi värnar om förarnas arbetsmiljö och trafiksäkerhet.</p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={onOpenQuote}
                className="bg-brand-navy hover:bg-brand-navy/95 text-white font-semibold px-8 py-3.5 rounded-xl shadow-premium hover:shadow-premium-lg transition-all duration-300"
              >
                Begär offert gratis
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
