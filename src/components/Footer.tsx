import { Shield, MapPin, Phone, Mail, Facebook, Instagram, Linkedin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <div>
                <div className="text-white font-bold text-xl">SecureTech</div>
                <div className="text-blue-400 text-xs">Montréal</div>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed">
              {t('footer.about.text')}
            </p>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4">{t('footer.quicklinks')}</h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-blue-400 transition-colors"
                >
                  {t('nav.home')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('services')}
                  className="hover:text-blue-400 transition-colors"
                >
                  {t('nav.services')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-blue-400 transition-colors"
                >
                  {t('nav.about')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-blue-400 transition-colors"
                >
                  {t('nav.contact')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('quote')}
                  className="hover:text-blue-400 transition-colors"
                >
                  {t('nav.quote')}
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4">{t('footer.services')}</h3>
            <ul className="space-y-3">
              <li className="hover:text-blue-400 transition-colors cursor-pointer">
                {t('services.cctv.title')}
              </li>
              <li className="hover:text-blue-400 transition-colors cursor-pointer">
                {t('services.access.title')}
              </li>
              <li className="hover:text-blue-400 transition-colors cursor-pointer">
                {t('services.alarm.title')}
              </li>
              <li className="hover:text-blue-400 transition-colors cursor-pointer">
                {t('services.intercom.title')}
              </li>
              <li className="hover:text-blue-400 transition-colors cursor-pointer">
                {t('services.monitoring.title')}
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4">{t('footer.contact.title')}</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-blue-400 flex-shrink-0 mt-1" />
                <span className="text-sm">{t('contact.address')}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-blue-400 flex-shrink-0" />
                <a href="tel:5148399602" className="hover:text-blue-400 transition-colors">
                  {t('contact.phone')}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-blue-400 flex-shrink-0" />
                <a href="mailto:info@securetechmtl.ca" className="hover:text-blue-400 transition-colors text-sm">
                  {t('contact.email')}
                </a>
              </li>
            </ul>
            <div className="mt-6">
              <div className="bg-red-600 text-white px-4 py-2 rounded-lg font-bold text-center">
                {t('footer.emergency')}
                <div className="text-sm">(514) 839-9602</div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              &copy; {currentYear} SecureTech Solutions Montréal. {t('footer.rights')}
            </div>
            <div className="flex space-x-6">
              <a
                href="#"
                className="text-gray-400 hover:text-blue-400 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-6 w-6" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-blue-400 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-6 w-6" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-blue-400 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
