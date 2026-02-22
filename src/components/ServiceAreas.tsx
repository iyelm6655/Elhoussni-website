import { MapPin, Building2, Home, Factory, Building } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function ServiceAreas() {
  const { t } = useLanguage();

  const areas = [
    { name: t('areas.montreal'), icon: MapPin },
    { name: t('areas.laval'), icon: MapPin },
    { name: t('areas.longueuil'), icon: MapPin },
    { name: t('areas.northshore'), icon: MapPin },
    { name: t('areas.southshore'), icon: MapPin },
  ];

  const clientTypes = [
    { name: t('clients.residential'), icon: Home },
    { name: t('clients.commercial'), icon: Building2 },
    { name: t('clients.industrial'), icon: Factory },
    { name: t('clients.multidwelling'), icon: Building },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-800 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t('areas.title')}
          </h2>
          <p className="text-xl text-gray-300">
            {t('areas.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-6 mb-16">
          {areas.map((area, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-white/20 transition-all duration-300 hover:scale-105"
            >
              <area.icon className="h-8 w-8 text-blue-400 mx-auto mb-3" />
              <div className="text-white font-semibold">{area.name}</div>
            </div>
          ))}
        </div>

        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-white mb-8">
            {t('clients.title')}
          </h3>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {clientTypes.map((client, index) => (
            <div
              key={index}
              className="bg-blue-600 rounded-xl p-8 text-center hover:bg-blue-700 transition-all duration-300 hover:scale-105 shadow-xl"
            >
              <client.icon className="h-12 w-12 text-white mx-auto mb-4" />
              <div className="text-white font-bold text-lg">{client.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
