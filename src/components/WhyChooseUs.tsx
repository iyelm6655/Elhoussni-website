import { Award, Zap, Shield, HeadphonesIcon } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function WhyChooseUs() {
  const { t } = useLanguage();

  const reasons = [
    {
      icon: Award,
      title: t('why.certified.title'),
      description: t('why.certified.desc'),
    },
    {
      icon: Zap,
      title: t('why.fast.title'),
      description: t('why.fast.desc'),
    },
    {
      icon: Shield,
      title: t('why.guarantee.title'),
      description: t('why.guarantee.desc'),
    },
    {
      icon: HeadphonesIcon,
      title: t('why.support.title'),
      description: t('why.support.desc'),
    },
  ];

  return (
    <section className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t('why.title')}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="text-center group"
            >
              <div className="bg-blue-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-700 group-hover:scale-110 transition-all duration-300 shadow-xl">
                <reason.icon className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                {reason.title}
              </h3>
              <p className="text-gray-400">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
