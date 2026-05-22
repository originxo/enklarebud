import React, { useState } from 'react';
import { 
  Phone, MapPin, Mail, Clock, Send, ChevronDown, CheckCircle, 
  AlertCircle, ShieldCheck, HelpCircle 
} from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    pickupAddress: '',
    deliveryAddress: '',
    deliveryType: 'budleverans',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) newErrors.name = 'Vänligen ange ditt namn.';
    if (!formData.phone.trim()) newErrors.phone = 'Vänligen ange ditt telefonnummer.';
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Ange en giltig e-postadress.';
    }
    if (!formData.pickupAddress.trim()) newErrors.pickupAddress = 'Vänligen ange upphämtningsadress.';
    if (!formData.deliveryAddress.trim()) newErrors.deliveryAddress = 'Vänligen ange leveransadress.';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSuccess(true);
        setFormData({
          name: '',
          phone: '',
          email: '',
          pickupAddress: '',
          deliveryAddress: '',
          deliveryType: 'budleverans',
          message: ''
        });
      }, 1500);
    }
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
      
      {/* 1. HERO HEADER */}
      <section className="bg-gradient-to-b from-brand-beige/40 to-transparent pt-32 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-navy/5 text-brand-navy text-xs font-semibold uppercase tracking-wider">
            Kontakta oss
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif text-brand-dark font-semibold">
            Hur kan vi hjälpa dig?
          </h1>
          <p className="text-brand-muted text-base sm:text-lg max-w-2xl mx-auto">
            Fyll i formuläret nedan för att begära offert eller ställa en fråga. Du kan också ringa oss direkt för akut bokning.
          </p>
        </div>
      </section>

      {/* 2. FORM & INFO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left: Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-brand-gray shadow-premium">
            <h2 className="text-2xl font-serif text-brand-dark font-medium mb-6">Skicka en förfrågan</h2>
            
            {isSuccess ? (
              <div className="bg-brand-green/10 border border-brand-green/30 text-brand-dark p-6 rounded-2xl space-y-4 text-center animate-fade-in-up">
                <div className="mx-auto w-12 h-12 bg-brand-green/20 text-brand-green rounded-full flex items-center justify-center">
                  <CheckCircle size={24} />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-lg">Förfrågan mottagen!</h3>
                  <p className="text-sm text-brand-muted">
                    Tack för ditt meddelande. Vi påbörjar din budvärdering direkt. Offerten skickas till din e-post inom 15 minuter.
                  </p>
                </div>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="text-xs font-bold text-brand-navy hover:underline"
                >
                  Skicka en till förfrågan
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Form General Errors */}
                {Object.keys(errors).length > 0 && (
                  <div className="flex items-center gap-2 p-3 bg-red-50 text-red-700 text-xs rounded-xl border border-red-100">
                    <AlertCircle size={16} />
                    <span>Vänligen åtgärda felen i formuläret innan du skickar.</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Namn */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-brand-dark uppercase tracking-wider">Namn</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Ditt för- och efternamn"
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy/20 transition-all ${
                        errors.name ? 'border-red-400 bg-red-50/20' : 'border-brand-gray focus:border-brand-navy'
                      }`}
                    />
                    {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
                  </div>

                  {/* Telefon */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-brand-dark uppercase tracking-wider">Telefonnummer</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="T.ex. 076 000 00 00"
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy/20 transition-all ${
                        errors.phone ? 'border-red-400 bg-red-50/20' : 'border-brand-gray focus:border-brand-navy'
                      }`}
                    />
                    {errors.phone && <p className="text-xs text-red-500">{errors.phone}</p>}
                  </div>
                </div>

                {/* E-post */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-brand-dark uppercase tracking-wider">E-postadress</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="namn@exempel.se"
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy/20 transition-all ${
                      errors.email ? 'border-red-400 bg-red-50/20' : 'border-brand-gray focus:border-brand-navy'
                    }`}
                  />
                  {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Upphämtningsadress */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-brand-dark uppercase tracking-wider">Upphämtningsadress</label>
                    <input
                      type="text"
                      name="pickupAddress"
                      value={formData.pickupAddress}
                      onChange={handleInputChange}
                      placeholder="Gata, postnummer, stad"
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy/20 transition-all ${
                        errors.pickupAddress ? 'border-red-400 bg-red-50/20' : 'border-brand-gray focus:border-brand-navy'
                      }`}
                    />
                    {errors.pickupAddress && <p className="text-xs text-red-500">{errors.pickupAddress}</p>}
                  </div>

                  {/* Leveransadress */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-brand-dark uppercase tracking-wider">Leveransadress</label>
                    <input
                      type="text"
                      name="deliveryAddress"
                      value={formData.deliveryAddress}
                      onChange={handleInputChange}
                      placeholder="Gata, postnummer, stad"
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy/20 transition-all ${
                        errors.deliveryAddress ? 'border-red-400 bg-red-50/20' : 'border-brand-gray focus:border-brand-navy'
                      }`}
                    />
                    {errors.deliveryAddress && <p className="text-xs text-red-500">{errors.deliveryAddress}</p>}
                  </div>
                </div>

                {/* Typ av leverans */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-brand-dark uppercase tracking-wider">Typ av leverans</label>
                  <select
                    name="deliveryType"
                    value={formData.deliveryType}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-brand-gray text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy/20 focus:border-brand-navy bg-white transition-all"
                  >
                    <option value="budleverans">Budleverans</option>
                    <option value="foretagsleverans">Företagsleverans</option>
                    <option value="mobeltransport">Möbeltransport</option>
                    <option value="paketleverans">Paketleverans</option>
                    <option value="flytthjalp">Flytthjälp</option>
                    <option value="expressleverans">Expressleverans</option>
                    <option value="lokaltransport">Lokal transport</option>
                    <option value="specialleverans">Specialleverans</option>
                  </select>
                </div>

                {/* Meddelande */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-brand-dark uppercase tracking-wider">Meddelande / Detaljer</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Beskriv eventuella önskemål eller storlek på godset (t.ex. vikt, mått, hiss, bärhjälp)."
                    rows={4}
                    className="w-full px-4 py-2.5 rounded-xl border border-brand-gray text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy/20 focus:border-brand-navy transition-all"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-brand-navy hover:bg-brand-navy/95 text-white font-semibold py-3.5 rounded-xl transition-all shadow-premium hover:shadow-premium-lg flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Skickar förfrågan...</span>
                    </>
                  ) : (
                    <>
                      <span>Skicka förfrågan</span>
                      <Send size={16} />
                    </>
                  )}
                </button>

              </form>
            )}
          </div>

          {/* Right: Contact Details & Map */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Contact details Card */}
            <div className="bg-brand-gray/40 border border-brand-gray rounded-3xl p-6 sm:p-8 space-y-6">
              <h2 className="text-2xl font-serif text-brand-dark font-medium">Direktkontakt</h2>
              
              <ul className="space-y-4">
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-navy text-white flex items-center justify-center shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-brand-muted uppercase font-bold tracking-wider">Ring oss</p>
                    <a href="tel:0760777577" className="text-base font-bold text-brand-dark hover:underline">
                      0760 77 75 77
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-navy text-white flex items-center justify-center shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-brand-muted uppercase font-bold tracking-wider">E-post</p>
                    <a href="mailto:info@enklarebud.se" className="text-base font-semibold text-brand-dark hover:underline">
                      info@enklarebud.se
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-navy text-white flex items-center justify-center shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-brand-muted uppercase font-bold tracking-wider">Besöksadress</p>
                    <p className="text-base font-semibold text-brand-dark">
                      Hejargatan 1, 632 22 Eskilstuna
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-navy text-white flex items-center justify-center shrink-0">
                    <Clock size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-brand-muted uppercase font-bold tracking-wider">Öppettider</p>
                    <p className="text-sm font-semibold text-brand-dark">
                      Måndag - Fredag: 08:00 - 17:00
                    </p>
                    <p className="text-xs text-brand-muted mt-0.5">
                      (Jour dygnet runt för förbokade expressbud)
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Map Placeholder Graphic */}
            <div className="bg-brand-navy text-white rounded-3xl p-6 relative overflow-hidden h-[240px] flex flex-col justify-between border border-white/5 shadow-premium">
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1.2px,transparent_1.2px)] [background-size:20px_20px]" />
              
              {/* Custom SVG Map Representation */}
              <div className="absolute inset-0 flex items-center justify-center">
                <svg className="w-full h-full text-white/5" stroke="currentColor" strokeWidth="2">
                  <path d="M 0 50 Q 100 150 200 80 T 400 120" fill="none" />
                  <path d="M 50 200 Q 150 100 250 250 T 450 180" fill="none" />
                  <path d="M 120 0 Q 80 180 320 220" fill="none" />
                </svg>

                {/* Animated Pin */}
                <div className="absolute top-[40%] left-[45%] flex flex-col items-center">
                  <span className="w-4 h-4 bg-brand-green border-4 border-white rounded-full shadow animate-ping absolute" />
                  <span className="w-4 h-4 bg-brand-green border-4 border-white rounded-full shadow relative" />
                  <span className="text-[10px] font-bold text-white mt-1 bg-brand-navy/90 border border-white/20 px-2 py-0.5 rounded shadow">
                    Hejargatan 1
                  </span>
                </div>
              </div>

              <div className="relative z-10">
                <span className="text-[10px] font-bold tracking-wider text-brand-green uppercase bg-white/10 px-2 py-1 rounded">Eskilstuna</span>
              </div>
              
              <div className="relative z-10 flex justify-between items-end">
                <div>
                  <h4 className="font-serif font-bold text-sm">Hitta till oss</h4>
                  <p className="text-[10px] text-white/60">Beläget i Hejargatan industriområde</p>
                </div>
                <div className="p-2 bg-brand-green/20 text-brand-green rounded-xl">
                  <ShieldCheck size={20} />
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 3. FAQ SECTION UNDER FORM */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-brand-gray pt-16">
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-navy/5 text-brand-navy text-xs font-semibold uppercase tracking-wider">
            <HelpCircle size={12} />
            Hjälp & support
          </div>
          <h2 className="text-3xl font-serif text-brand-dark font-semibold">Frågor och svar</h2>
          <p className="text-brand-muted text-sm sm:text-base">
            Få snabba svar på de vanligaste funderingarna kring offertförfrågan.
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

    </div>
  );
}
