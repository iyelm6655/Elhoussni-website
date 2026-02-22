import { Target, Users, Award, Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface AboutPageProps {
  onNavigate: (page: string) => void;
}

export default function AboutPage({ onNavigate }: AboutPageProps) {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="bg-gradient-to-r from-slate-900 to-blue-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-white mb-6">{t('about.title')}</h1>
          <p className="text-xl text-gray-300">
            {t('about.intro')}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-16 mb-20">
          <div>
            <div className="flex items-center space-x-4 mb-6">
              <div className="bg-blue-600 p-3 rounded-lg">
                <Target className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900">{t('about.mission.title')}</h2>
            </div>
            <p className="text-gray-600 text-lg leading-relaxed">
              {t('about.mission.text')}
            </p>
          </div>

          <div>
            <div className="flex items-center space-x-4 mb-6">
              <div className="bg-green-600 p-3 rounded-lg">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900">{t('about.expertise.title')}</h2>
            </div>
            <p className="text-gray-600 text-lg leading-relaxed">
              {t('about.expertise.text')}
            </p>
          </div>

          <div>
            <div className="flex items-center space-x-4 mb-6">
              <div className="bg-orange-600 p-3 rounded-lg">
                <Award className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900">{t('about.certifications.title')}</h2>
            </div>
            <p className="text-gray-600 text-lg leading-relaxed">
              {t('about.certifications.text')}
            </p>
          </div>

          <div>
            <div className="flex items-center space-x-4 mb-6">
              <div className="bg-red-600 p-3 rounded-lg">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900">{t('about.commitment.title')}</h2>
            </div>
            <p className="text-gray-600 text-lg leading-relaxed">
              {t('about.commitment.text')}
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-6">
            {t('language') === 'fr'
              ? 'Prêt à sécuriser votre propriété?'
              : 'Ready to secure your property?'}
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            {t('language') === 'fr'
              ? 'Contactez-nous dès aujourd\'hui pour une consultation gratuite'
              : 'Contact us today for a free consultation'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('quote')}
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              {t('cta.quote')}
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-800 transition-colors border-2 border-white"
            >
              {t('cta.contact')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
