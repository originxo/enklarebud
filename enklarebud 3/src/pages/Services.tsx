import { useState } from 'react';
import { 
  Truck, Box, Sofa, Sparkles, Clock, MapPin, Shield, Layers, 
  ArrowRight, ShieldCheck, Compass, RotateCcw
} from 'lucide-react';

interface ServicesProps {
  onOpenQuoteWithService: (service: string) => void;
}

const ALL_SERVICES = [
  {
    id: 'budleverans',
    title: 'Budleverans',
    category: 'båda',
    desc: 'Snabb budbil för direktleverans. Perfekt för dokument, reservdelar eller andra tidskritiska sändningar inom samma dag.',
    icon: Truck,
    badge: 'Mest bokad'
  },
  {
    id: 'foretagsleverans',
    title: 'Företagsleveranser',
    category: 'foretag',
    desc: 'Regelbundna transporter och fasta slingor. Vi hanterar ert logistikbehov med högsta professionalism och fasta avtal.',
    icon: ShieldCheck,
    badge: 'Företag'
  },
  {
    id: 'mobeltransport',
    title: 'Möbeltransport',
    category: 'privat',
    desc: 'Varsam transport av möbler och inredning. Vi hämtar i butik eller hos privatperson och bär ända in i vardagsrummet.',
    icon: Sofa,
    badge: 'Trygg bärhjälp'
  },
  {
    id: 'paketleverans',
    title: 'Paketleverans',
    category: 'båda',
    desc: 'Smidig frakt av mindre paket och försändelser. Kostnadseffektivt nätverk som levererar snabbt över hela Sverige.',
    icon: Box,
    badge: 'Prisvärd'
  },
  {
    id: 'flytthjalp',
    title: 'Flytthjälp',
    category: 'privat',
    desc: 'Komplett eller delvis flytthjälp. Vi hjälper till med packning, bärande och transport av bohag för en stressfri flytt.',
    icon: Sparkles,
    badge: 'Rut-avdrag'
  },
  {
    id: 'expressleverans',
    title: 'Expressleverans',
    category: 'båda',
    desc: 'När varje minut räknas. Direktbud som hämtar inom 30 minuter och kör raka vägen till mottagaren utan stopp.',
    icon: Clock,
    badge: 'Express'
  },
  {
    id: 'lokal-transport',
    title: 'Lokal transport',
    category: 'båda',
    desc: 'Lokala transporter i Eskilstuna, Stockholm och övriga Mälardalen. Flexibla fordon anpassade efter stadsmiljö.',
    icon: MapPin,
    badge: 'Mälardalen'
  },
  {
    id: 'specialleveranser',
    title: 'Specialleveranser',
    category: 'foretag',
    desc: 'Transport av värdefullt, ömtåligt eller skrymmande gods. Vi skräddarsyr lösningen efter era unika krav.',
    icon: Layers,
    badge: 'Skräddarsydd'
  }
];

export default function Services({ onOpenQuoteWithService }: ServicesProps) {
  const [filter, setFilter] = useState<'alla' | 'privat' | 'foretag'>('alla');

  const filteredServices = ALL_SERVICES.filter(service => {
    if (filter === 'alla') return true;
    if (filter === 'privat') return service.category === 'privat' || service.category === 'båda';
    if (filter === 'foretag') return service.category === 'foretag' || service.category === 'båda';
    return true;
  });

  return (
    <div className="space-y-24 pb-20 animate-fade-in-up">
      {/* 1. HERO HEADER */}
      <section className="bg-gradient-to-b from-brand-beige/40 to-transparent pt-32 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-navy/5 text-brand-navy text-xs font-semibold uppercase tracking-wider">
            Våra tjänster
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif text-brand-dark font-semibold">
            Professionella leveranslösningar
          </h1>
          <p className="text-brand-muted text-base sm:text-lg max-w-2xl mx-auto">
            Oavsett om du behöver skicka ett viktigt dokument express eller flytta ett helt kontor, har vi rätt lösning och åkare för dig.
          </p>

          {/* Tab Filter */}
          <div className="flex justify-center pt-8">
            <div className="bg-brand-gray/60 p-1.5 rounded-xl border border-brand-gray flex items-center gap-1">
              <button
                type="button"
                onClick={() => setFilter('alla')}
                className={`px-6 py-2 text-xs font-semibold rounded-lg transition-all ${
                  filter === 'alla' 
                    ? 'bg-brand-navy text-white shadow-premium' 
                    : 'text-brand-muted hover:text-brand-dark'
                }`}
              >
                Alla tjänster
              </button>
              <button
                type="button"
                onClick={() => setFilter('privat')}
                className={`px-6 py-2 text-xs font-semibold rounded-lg transition-all ${
                  filter === 'privat' 
                    ? 'bg-brand-navy text-white shadow-premium' 
                    : 'text-brand-muted hover:text-brand-dark'
                }`}
              >
                För privatpersoner
              </button>
              <button
                type="button"
                onClick={() => setFilter('foretag')}
                className={`px-6 py-2 text-xs font-semibold rounded-lg transition-all ${
                  filter === 'foretag' 
                    ? 'bg-brand-navy text-white shadow-premium' 
                    : 'text-brand-muted hover:text-brand-dark'
                }`}
              >
                För företag
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SERVICES GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredServices.map((service) => {
            const IconComponent = service.icon;
            return (
              <div 
                key={service.id}
                className="bg-white border border-brand-gray rounded-2xl p-6 hover:shadow-premium-lg hover:border-brand-navy/10 transition-all duration-500 flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Decorative border glow on hover */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-transparent group-hover:bg-brand-green transition-colors duration-500" />
                
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-11 h-11 bg-brand-beige/50 text-brand-navy rounded-xl flex items-center justify-center group-hover:bg-brand-navy group-hover:text-white transition-colors duration-300">
                      <IconComponent size={20} />
                    </div>
                    <span className="text-[10px] font-bold tracking-wider text-brand-navy uppercase bg-brand-gray px-2 py-0.5 rounded">
                      {service.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-brand-dark mb-3 group-hover:text-brand-navy transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                    {service.desc}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-brand-gray/50">
                  <button
                    onClick={() => onOpenQuoteWithService(service.id)}
                    className="text-xs font-semibold text-brand-navy hover:text-brand-navy/80 flex items-center gap-1 w-full justify-between group-hover:text-brand-green transition-colors duration-300"
                  >
                    <span>Begär offert</span>
                    <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. COMPARISON / BENEFITS SECTION */}
      <section className="bg-brand-gray/30 border-y border-brand-gray py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="text-3xl sm:text-4xl font-serif text-brand-dark font-semibold">
              Kvalitetsgaranti i varje leverans
            </h2>
            <p className="text-brand-muted text-sm sm:text-base">
              Vi ställer höga krav på våra leverantörer för att du ska känna dig trygg hela vägen.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Benefit 1 */}
            <div className="space-y-4 text-center md:text-left bg-white p-6 rounded-2xl shadow-premium border border-brand-gray/55">
              <div className="w-10 h-10 rounded-xl bg-brand-navy/5 text-brand-navy flex items-center justify-center mx-auto md:mx-0">
                <Clock size={20} />
              </div>
              <h3 className="font-bold text-brand-dark">Snabb hantering</h3>
              <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                Vi matchar och bokar blixtsnabbt. Från förfrågan till startad transport tar det ofta under en timme för akuta ärenden.
              </p>
            </div>

            {/* Benefit 2 */}
            <div className="space-y-4 text-center md:text-left bg-white p-6 rounded-2xl shadow-premium border border-brand-gray/55">
              <div className="w-10 h-10 rounded-xl bg-brand-navy/5 text-brand-navy flex items-center justify-center mx-auto md:mx-0">
                <Shield size={20} />
              </div>
              <h3 className="font-bold text-brand-dark">Trygga transporter</h3>
              <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                Varje försändelse är fullt försäkrad. Åkarna har yrkestrafiktillstånd och bred erfarenhet av skonsam godshantering.
              </p>
            </div>

            {/* Benefit 3 */}
            <div className="space-y-4 text-center md:text-left bg-white p-6 rounded-2xl shadow-premium border border-brand-gray/55">
              <div className="w-10 h-10 rounded-xl bg-brand-navy/5 text-brand-navy flex items-center justify-center mx-auto md:mx-0">
                <Compass size={20} />
              </div>
              <h3 className="font-bold text-brand-dark">Flexibla lösningar</h3>
              <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                Vi anpassar fordon och rutter efter era specifika önskemål. Inga uppdrag är för stora eller för små.
              </p>
            </div>

            {/* Benefit 4 */}
            <div className="space-y-4 text-center md:text-left bg-white p-6 rounded-2xl shadow-premium border border-brand-gray/55">
              <div className="w-10 h-10 rounded-xl bg-brand-navy/5 text-brand-navy flex items-center justify-center mx-auto md:mx-0">
                <RotateCcw size={20} />
              </div>
              <h3 className="font-bold text-brand-dark">Transparent process</h3>
              <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                Inga dolda avgifter eller finstilta villkor. Du ser exakt vad du betalar för och kan enkelt spåra din leverans online.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. LEVERANSKARTA TEASER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#172033] text-white rounded-[2rem] p-8 sm:p-12 lg:p-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-beige/[0.02] rounded-full blur-3xl -z-0" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-7 space-y-6">
              <h3 className="text-2xl sm:text-3xl font-serif font-medium">Behöver du en skräddarsydd transportlösning?</h3>
              <p className="text-white/70 text-sm sm:text-base leading-relaxed max-w-2xl">
                Kontakta oss direkt eller begär offert så sätter vi ihop en lösning speciellt anpassad för era behov. Vi transporterar i hela Sverige med fokus på Eskilstuna, Västerås och Stockholm.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  onClick={() => onOpenQuoteWithService('budleverans')}
                  className="bg-brand-green hover:bg-brand-green/90 text-white font-semibold px-6 py-3 rounded-xl shadow-premium transition-all duration-300"
                >
                  Begär skräddarsydd offert
                </button>
                <a
                  href="tel:0760777577"
                  className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-300 text-center flex items-center justify-center gap-1.5"
                >
                  Ring 0760 77 75 77
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-xs bg-white/5 border border-white/10 p-6 rounded-2xl space-y-4 text-xs">
                <h4 className="font-semibold text-sm text-brand-green">Exempel på expressbud:</h4>
                <div className="space-y-2 text-white/70">
                  <div className="flex justify-between border-b border-white/10 pb-1.5">
                    <span>Eskilstuna ➔ Västerås</span>
                    <span className="text-white font-semibold">Ca 45 min</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-1.5">
                    <span>Eskilstuna ➔ Stockholm</span>
                    <span className="text-white font-semibold">Ca 75 min</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-1.5">
                    <span>Västerås ➔ Örebro</span>
                    <span className="text-white font-semibold">Ca 60 min</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Stockholm ➔ Södertälje</span>
                    <span className="text-white font-semibold">Ca 35 min</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
