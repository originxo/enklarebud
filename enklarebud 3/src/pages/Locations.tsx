import { useState } from 'react';
import { MapPin, Search, Navigation, Info, ArrowRight, ShieldCheck } from 'lucide-react';

interface LocationsProps {
  onOpenQuote: () => void;
}

const CITIES = [
  {
    name: 'Eskilstuna',
    isHub: true,
    speed: 'Hämtning inom 15-30 min',
    vehicles: '14 aktiva fordon',
    desc: 'Vårt huvudkontor och logistiska nav. Vi täcker hela Eskilstuna med omnejd för alla typer av bud- och flytthjälp.'
  },
  {
    name: 'Stockholm',
    isHub: false,
    speed: 'Hämtning inom 30-45 min',
    vehicles: '28 aktiva fordon',
    desc: 'Dagliga budbilar och expressleveranser till och från huvudstaden. Vi hanterar både privat- och företagsgods.'
  },
  {
    name: 'Västerås',
    isHub: false,
    speed: 'Hämtning inom 30 min',
    vehicles: '12 aktiva fordon',
    desc: 'Täta turer över Mälaren. Snabba budleveranser för industri och privatpersoner i hela Västeråsområdet.'
  },
  {
    name: 'Örebro',
    isHub: false,
    speed: 'Hämtning inom 45 min',
    vehicles: '9 aktiva fordon',
    desc: 'Ett viktigt transportnav i vårt nätverk. Snabb koppling vidare mot Göteborg och södra Sverige.'
  },
  {
    name: 'Södertälje',
    isHub: false,
    speed: 'Hämtning inom 30-45 min',
    vehicles: '10 aktiva fordon',
    desc: 'Effektiva transporter längs E4:an. Perfekt för distribution och industriella bud.'
  },
  {
    name: 'Nyköping',
    isHub: false,
    speed: 'Hämtning inom 45-60 min',
    vehicles: '6 aktiva fordon',
    desc: 'Leveranser i södra Södermanland samt kopplingar mot Skavsta och kustområdena.'
  },
  {
    name: 'Katrineholm',
    isHub: false,
    speed: 'Hämtning inom 45 min',
    vehicles: '5 aktiva fordon',
    desc: 'Snabb logistikkoppling för järnvägs- och vägtransporter i hjärtat av Södermanland.'
  },
  {
    name: 'Strängnäs',
    isHub: false,
    speed: 'Hämtning inom 30 min',
    vehicles: '7 aktiva fordon',
    desc: 'Lokala budleveranser samt dagliga turer på sträckan Eskilstuna - Strängnäs - Stockholm.'
  }
];

export default function Locations({ onOpenQuote }: LocationsProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCities = CITIES.filter(city => 
    city.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-24 pb-20 animate-fade-in-up">
      
      {/* 1. HERO HEADER */}
      <section className="bg-gradient-to-b from-brand-beige/40 to-transparent pt-32 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-navy/5 text-brand-navy text-xs font-semibold uppercase tracking-wider">
            Våra områden
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif text-brand-dark font-semibold">
            Serviceområden i Mälardalen & Sverige
          </h1>
          <p className="text-brand-muted text-base sm:text-lg max-w-2xl mx-auto">
            Med utgångspunkt i Eskilstuna servar vi hela Mälardalen samt angränsande regioner med snabba, trygga budtransporter.
          </p>

          {/* Search bar */}
          <div className="max-w-md mx-auto pt-6">
            <div className="relative">
              <Search className="absolute left-4 top-3 text-brand-muted" size={20} />
              <input
                type="text"
                placeholder="Sök efter din stad..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-brand-gray bg-white rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy/20 focus:border-brand-navy shadow-premium transition-all"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. LOCATIONS MAP & HUB INFO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Geographic Info */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <h2 className="text-3xl font-serif text-brand-dark font-semibold">
              Eskilstuna — Vårt logistiska hjärta
            </h2>
            <p className="text-brand-muted text-sm sm:text-base leading-relaxed">
              EnklareBud är djupt rotade i Eskilstuna. Vårt strategiska läge i Mälardalen gör att vi kan samordna transporter och budbilar med oerhörd precision och korta ledtider.
            </p>
            <p className="text-brand-muted text-sm leading-relaxed">
              Genom att knyta ihop städer som Stockholm, Västerås och Örebro skapar vi ett transportnätverk som är både snabbare och mer miljöeffektivt än traditionella lösningar.
            </p>

            <div className="bg-brand-gray/50 border border-brand-gray rounded-2xl p-5 space-y-3.5">
              <div className="flex gap-3 text-sm">
                <Navigation size={18} className="text-brand-green shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-brand-dark">Flexibel upphämtning</h4>
                  <p className="text-xs text-brand-muted">Vi hämtar gods direkt hos avsändaren inom angiven tid.</p>
                </div>
              </div>
              <div className="flex gap-3 text-sm">
                <ShieldCheck size={18} className="text-brand-green shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-brand-dark">Lokal förankring</h4>
                  <p className="text-xs text-brand-muted">Våra anslutna kurirer hittar i sina områden utan att förlita sig blint på GPS.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Custom Stylized Map Graphic */}
          <div className="lg:col-span-7 flex justify-center w-full">
            <div className="w-full aspect-[4/3] rounded-3xl bg-brand-navy p-6 relative overflow-hidden shadow-premium-lg border border-white/5">
              {/* Decorative nodes showing Sweden network */}
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
              
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 h-4/5 flex items-center justify-center">
                {/* SVG Route lines */}
                <svg className="absolute inset-0 w-full h-full text-brand-beige/25" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" fill="none">
                  {/* Lines radiating from Eskilstuna (Center) */}
                  <line x1="50%" y1="50%" x2="20%" y2="50%" /> {/* Örebro */}
                  <line x1="50%" y1="50%" x2="80%" y2="50%" /> {/* Stockholm */}
                  <line x1="50%" y1="50%" x2="50%" y2="20%" /> {/* Västerås */}
                  <line x1="50%" y1="50%" x2="70%" y2="70%" /> {/* Södertälje */}
                  <line x1="50%" y1="50%" x2="60%" y2="85%" /> {/* Nyköping */}
                  <line x1="50%" y1="50%" x2="35%" y2="75%" /> {/* Katrineholm */}
                  <line x1="50%" y1="50%" x2="65%" y2="45%" /> {/* Strängnäs */}
                </svg>

                {/* City Nodes */}
                {/* Eskilstuna (Center) */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <span className="w-4 h-4 bg-brand-green border-4 border-white rounded-full shadow animate-ping absolute" />
                  <span className="w-4 h-4 bg-brand-green border-4 border-white rounded-full shadow relative" />
                  <span className="text-[10px] font-bold text-white mt-1 uppercase tracking-wider bg-brand-navy px-1.5 py-0.5 rounded border border-white/20">Eskilstuna (Hub)</span>
                </div>

                {/* Stockholm (Right) */}
                <div className="absolute top-1/2 left-[80%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <span className="w-3.5 h-3.5 bg-brand-beige border-2 border-brand-navy rounded-full shadow" />
                  <span className="text-[9px] font-medium text-white/80 mt-1">Stockholm</span>
                </div>

                {/* Västerås (Top) */}
                <div className="absolute top-[20%] left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <span className="w-3.5 h-3.5 bg-brand-beige border-2 border-brand-navy rounded-full shadow" />
                  <span className="text-[9px] font-medium text-white/80 mt-1">Västerås</span>
                </div>

                {/* Örebro (Left) */}
                <div className="absolute top-1/2 left-[20%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <span className="w-3.5 h-3.5 bg-brand-beige border-2 border-brand-navy rounded-full shadow" />
                  <span className="text-[9px] font-medium text-white/80 mt-1">Örebro</span>
                </div>

                {/* Södertälje (Bottom-Right) */}
                <div className="absolute top-[70%] left-[70%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <span className="w-3.5 h-3.5 bg-brand-beige border-2 border-brand-navy rounded-full shadow" />
                  <span className="text-[9px] font-medium text-white/80 mt-1">Södertälje</span>
                </div>

                {/* Nyköping (Far Bottom) */}
                <div className="absolute top-[85%] left-[60%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <span className="w-3.5 h-3.5 bg-brand-beige border-2 border-brand-navy rounded-full shadow" />
                  <span className="text-[9px] font-medium text-white/80 mt-1">Nyköping</span>
                </div>

              </div>

              {/* Map Title overlay */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/5 border border-white/10 rounded-xl p-3 text-[10px] text-white/60 flex items-center gap-2">
                <Info size={14} className="text-brand-green shrink-0" />
                <span>Interaktivt distributionsnätverk. Klicka "Begär offert" för att skicka var som helst i Sverige.</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. CITY CARDS GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredCities.map((city, idx) => (
            <div 
              key={idx}
              className="bg-white border border-brand-gray rounded-2xl p-6 hover:shadow-premium-lg hover:border-brand-navy/10 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-1.5">
                    <MapPin size={18} className={city.isHub ? 'text-brand-green' : 'text-brand-navy'} />
                    <h3 className="text-lg font-bold text-brand-dark">{city.name}</h3>
                  </div>
                  {city.isHub && (
                    <span className="text-[9px] font-bold tracking-wider text-white bg-brand-green px-2 py-0.5 rounded uppercase">
                      Huvudkontor
                    </span>
                  )}
                </div>

                <p className="text-xs text-brand-muted leading-relaxed mb-4">{city.desc}</p>
              </div>

              <div className="space-y-3 pt-4 border-t border-brand-gray/50">
                <div className="flex justify-between text-[10px] font-semibold text-brand-dark">
                  <span>Hämtning:</span>
                  <span className="text-brand-green">{city.speed}</span>
                </div>
                <div className="flex justify-between text-[10px] text-brand-muted">
                  <span>Kapacitet:</span>
                  <span>{city.vehicles}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredCities.length === 0 && (
          <div className="text-center py-12 border border-dashed border-brand-gray rounded-2xl">
            <p className="text-brand-muted text-sm">Hittade inga städer som matchar din sökning.</p>
          </div>
        )}
      </section>

      {/* 4. EXPANDING NATIONWIDE INFO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-gray/30 border border-brand-gray rounded-[2rem] p-8 sm:p-12 text-center space-y-6">
          <div className="max-w-2xl mx-auto space-y-4">
            <h3 className="text-2xl sm:text-3xl font-serif text-brand-dark font-semibold">
              Hittar du inte din stad?
            </h3>
            <p className="text-brand-muted text-sm sm:text-base leading-relaxed">
              Vårt nätverk växer ständigt. Även om din ort inte är listad ovan kan du begära en offert. Vi utför långväga transporter och samarbetar med nationella aktörer för att lösa dina leveransbehov över hela Sverige.
            </p>
          </div>

          <div className="pt-2">
            <button
              onClick={onOpenQuote}
              className="bg-brand-navy hover:bg-brand-navy/95 text-white font-semibold px-8 py-3.5 rounded-xl shadow-premium hover:shadow-premium-lg transition-all duration-300 flex items-center gap-1.5 mx-auto"
            >
              Skicka en förfrågan ändå
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
