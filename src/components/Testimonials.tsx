import { Star, Quote } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Testimonials() {
  const { t } = useLanguage();

  const testimonials = [
    {
      text: t('testimonials.client1.text'),
      name: t('testimonials.client1.name'),
      location: t('testimonials.client1.location'),
    },
    {
      text: t('testimonials.client2.text'),
      name: t('testimonials.client2.name'),
      location: t('testimonials.client2.location'),
    },
    {
      text: t('testimonials.client3.text'),
      name: t('testimonials.client3.name'),
      location: t('testimonials.client3.location'),
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            {t('testimonials.title')}
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl p-8 relative hover:shadow-xl transition-shadow duration-300"
            >
              <Quote className="h-12 w-12 text-blue-600 opacity-20 absolute top-6 right-6" />
              <div className="flex space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 relative z-10">
                {testimonial.text}
              </p>
              <div>
                <div className="font-bold text-slate-900">{testimonial.name}</div>
                <div className="text-sm text-gray-500">{testimonial.location}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
