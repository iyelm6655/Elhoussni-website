import { Camera, Key, Bell, Phone as PhoneIcon, Eye, Wrench, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface ServicesProps {
  onNavigate: (page: string) => void;
}

export default function Services({ onNavigate }: ServicesProps) {
  const { t } = useLanguage();

  const services = [
    {
      icon: Camera,
      title: t('services.cctv.title'),
      description: t('services.cctv.desc'),
      color: 'bg-blue-600',
    },
    {
      icon: Key,
      title: t('services.access.title'),
      description: t('services.access.desc'),
      color: 'bg-green-600',
    },
    {
      icon: Bell,
      title: t('services.alarm.title'),
      description: t('services.alarm.desc'),
      color: 'bg-red-600',
    },
    {
      icon: PhoneIcon,
      title: t('services.intercom.title'),
      description: t('services.intercom.desc'),
      color: 'bg-orange-600',
    },
    {
      icon: Eye,
      title: t('services.monitoring.title'),
      description: t('services.monitoring.desc'),
      color: 'bg-teal-600',
    },
    {
      icon: Wrench,
      title: t('services.maintenance.title'),
      description: t('services.maintenance.desc'),
      color: 'bg-gray-600',
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            {t('services.title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('services.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className={`${service.color} w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-6">
                {service.description}
              </p>
              <button
                onClick={() => onNavigate('services')}
                className="text-blue-600 font-semibold flex items-center space-x-2 group-hover:space-x-3 transition-all"
              >
                <span>{t('cta.learnmore')}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button
            onClick={() => onNavigate('quote')}
            className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
          >
            {t('cta.quote')}
          </button>
        </div>
      </div>
    </section>
  );
}
