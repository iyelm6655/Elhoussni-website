import { useState, useEffect } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingCallButton from './components/FloatingCallButton';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import QuotePage from './pages/QuotePage';

function AppContent() {
  const [currentPage, setCurrentPage] = useState('home');
  const { language } = useLanguage();

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const titles = {
      home: language === 'fr'
        ? 'SecureTech Solutions Montréal | Systèmes de Sécurité'
        : 'SecureTech Solutions Montreal | Security Systems',
      services: language === 'fr'
        ? 'Nos Services | SecureTech Solutions Montréal'
        : 'Our Services | SecureTech Solutions Montreal',
      about: language === 'fr'
        ? 'À Propos | SecureTech Solutions Montréal'
        : 'About | SecureTech Solutions Montreal',
      contact: language === 'fr'
        ? 'Contact | SecureTech Solutions Montréal'
        : 'Contact | SecureTech Solutions Montreal',
      quote: language === 'fr'
        ? 'Devis Gratuit | SecureTech Solutions Montréal'
        : 'Free Quote | SecureTech Solutions Montreal',
    };

    document.title = titles[currentPage as keyof typeof titles] || titles.home;
  }, [currentPage, language]);

  const renderPage = () => {
    switch (currentPage) {
      case 'services':
        return <ServicesPage onNavigate={handleNavigate} />;
      case 'about':
        return <AboutPage onNavigate={handleNavigate} />;
      case 'contact':
        return <ContactPage />;
      case 'quote':
        return <QuotePage />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header currentPage={currentPage} onNavigate={handleNavigate} />
      <main>{renderPage()}</main>
      <Footer onNavigate={handleNavigate} />
      <FloatingCallButton />
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;
