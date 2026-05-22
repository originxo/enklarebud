import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import QuoteWizard from './components/QuoteWizard';

// Import Pages
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Locations from './pages/Locations';
import Contact from './pages/Contact';

export default function App() {
  const [activeTab, setActiveTab] = useState('hem');
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  // Sync tab with URL Hash
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#/tjanster') {
        setActiveTab('tjanster');
      } else if (hash === '#/om-oss') {
        setActiveTab('om-oss');
      } else if (hash === '#/platser') {
        setActiveTab('platser');
      } else if (hash === '#/kontakt') {
        setActiveTab('kontakt');
      } else {
        setActiveTab('hem');
      }
    };

    // Initial check
    handleHashChange();

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    if (tabId === 'hem') {
      window.location.hash = '#/';
    } else {
      window.location.hash = `#/${tabId}`;
    }
  };

  const handleOpenQuote = () => {
    setSelectedService(undefined);
    setIsQuoteOpen(true);
  };

  const handleOpenQuoteWithService = (serviceId: string) => {
    setSelectedService(serviceId);
    setIsQuoteOpen(true);
  };

  // Render correct page based on activeTab
  const renderPage = () => {
    switch (activeTab) {
      case 'hem':
        return <Home onOpenQuote={handleOpenQuote} onTabChange={handleTabChange} />;
      case 'tjanster':
        return <Services onOpenQuoteWithService={handleOpenQuoteWithService} />;
      case 'om-oss':
        return <About onOpenQuote={handleOpenQuote} />;
      case 'platser':
        return <Locations onOpenQuote={handleOpenQuote} />;
      case 'kontakt':
        return <Contact />;
      default:
        return <Home onOpenQuote={handleOpenQuote} onTabChange={handleTabChange} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-brand-dark selection:bg-brand-green/20 selection:text-brand-navy">
      {/* Dynamic Background subtle grid/lines decorative */}
      <div className="fixed inset-0 pointer-events-none -z-50 overflow-hidden opacity-[0.02]">
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-brand-navy" />
        <div className="absolute top-1/4 left-0 right-0 h-[1px] bg-brand-navy" />
        <div className="absolute top-2/4 left-0 right-0 h-[1px] bg-brand-navy" />
        <div className="absolute top-3/4 left-0 right-0 h-[1px] bg-brand-navy" />
        <div className="absolute top-0 bottom-0 left-1/4 w-[1px] bg-brand-navy" />
        <div className="absolute top-0 bottom-0 left-2/4 w-[1px] bg-brand-navy" />
        <div className="absolute top-0 bottom-0 left-3/4 w-[1px] bg-brand-navy" />
      </div>

      {/* Header Sticky */}
      <Header 
        activeTab={activeTab} 
        onTabChange={handleTabChange} 
        onOpenQuote={handleOpenQuote} 
      />

      {/* Main Page Area */}
      <main className="flex-grow pt-20">
        {renderPage()}
      </main>

      {/* Footer */}
      <Footer 
        onTabChange={handleTabChange} 
        onOpenQuote={handleOpenQuote} 
      />

      {/* Global Slide-in Quote Request Wizard */}
      <QuoteWizard 
        isOpen={isQuoteOpen} 
        onClose={() => setIsQuoteOpen(false)} 
        initialService={selectedService}
      />
    </div>
  );
}
