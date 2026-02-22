import { Camera, Key, Bell, Phone as PhoneIcon, Eye, Wrench, CheckCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface ServicesPageProps {
  onNavigate: (page: string) => void;
}

export default function ServicesPage({ onNavigate }: ServicesPageProps) {
  const { language, t } = useLanguage();

  const services = [
    {
      icon: Camera,
      title: t('services.cctv.title'),
      description: t('services.cctv.desc'),
      benefits: language === 'fr'
        ? [
            'Caméras HD et 4K avec vision nocturne',
            'Accès à distance via application mobile',
            'Enregistrement cloud sécurisé',
            'Détection de mouvement intelligente',
            'Installation professionnelle',
          ]
        : [
            'HD and 4K cameras with night vision',
            'Remote access via mobile app',
            'Secure cloud recording',
            'Intelligent motion detection',
            'Professional installation',
          ],
      useCases: language === 'fr'
        ? ['Résidences unifamiliales', 'Commerces de détail', 'Stationnements', 'Entrepôts']
        : ['Single-family homes', 'Retail stores', 'Parking lots', 'Warehouses'],
    },
    {
      icon: Key,
      title: t('services.access.title'),
      description: t('services.access.desc'),
      benefits: language === 'fr'
        ? [
            'Systèmes de badge et carte magnétique',
            'Reconnaissance biométrique (empreinte, visage)',
            'Codes PIN personnalisables',
            'Gestion centralisée des accès',
            'Historique des entrées/sorties',
          ]
        : [
            'Badge and magnetic card systems',
            'Biometric recognition (fingerprint, face)',
            'Customizable PIN codes',
            'Centralized access management',
            'Entry/exit history',
          ],
      useCases: language === 'fr'
        ? ['Bureaux d\'entreprise', 'Immeubles résidentiels', 'Centres de données', 'Établissements de santé']
        : ['Corporate offices', 'Residential buildings', 'Data centers', 'Healthcare facilities'],
    },
    {
      icon: Bell,
      title: t('services.alarm.title'),
      description: t('services.alarm.desc'),
      benefits: language === 'fr'
        ? [
            'Détecteurs de mouvement avancés',
            'Capteurs de portes et fenêtres',
            'Alarme sonore puissante',
            'Notification instantanée sur mobile',
            'Connexion avec services d\'urgence',
          ]
        : [
            'Advanced motion detectors',
            'Door and window sensors',
            'Powerful sound alarm',
            'Instant mobile notification',
            'Connection to emergency services',
          ],
      useCases: language === 'fr'
        ? ['Maisons', 'Condos', 'Boutiques', 'Bureaux']
        : ['Houses', 'Condos', 'Shops', 'Offices'],
    },
    {
      icon: PhoneIcon,
      title: t('services.intercom.title'),
      description: t('services.intercom.desc'),
      benefits: language === 'fr'
        ? [
            'Audio et vidéo haute définition',
            'Déverrouillage à distance',
            'Intégration mobile',
            'Enregistrement des visiteurs',
            'Installation multi-unités',
          ]
        : [
            'High-definition audio and video',
            'Remote unlocking',
            'Mobile integration',
            'Visitor recording',
            'Multi-unit installation',
          ],
      useCases: language === 'fr'
        ? ['Immeubles à logements', 'Copropriétés', 'Maisons', 'Bureaux']
        : ['Apartment buildings', 'Condominiums', 'Houses', 'Offices'],
    },
    {
      icon: Eye,
      title: t('services.monitoring.title'),
      description: t('services.monitoring.desc'),
      benefits: language === 'fr'
        ? [
            'Surveillance professionnelle 24/7',
            'Réponse rapide aux alertes',
            'Rapport mensuel d\'activité',
            'Support technique prioritaire',
            'Équipe bilingue',
          ]
        : [
            'Professional 24/7 monitoring',
            'Rapid alert response',
            'Monthly activity report',
            'Priority technical support',
            'Bilingual team',
          ],
      useCases: language === 'fr'
        ? ['Tous types de propriétés', 'Sites sensibles', 'Chantiers', 'Infrastructures critiques']
        : ['All property types', 'Sensitive sites', 'Construction sites', 'Critical infrastructure'],
    },
    {
      icon: Wrench,
      title: t('services.maintenance.title'),
      description: t('services.maintenance.desc'),
      benefits: language === 'fr'
        ? [
            'Inspection régulière des équipements',
            'Mise à jour logicielle',
            'Remplacement de composants',
            'Modernisation de systèmes existants',
            'Contrats d\'entretien flexibles',
          ]
        : [
            'Regular equipment inspection',
            'Software updates',
            'Component replacement',
            'Upgrading existing systems',
            'Flexible maintenance contracts',
          ],
      useCases: language === 'fr'
        ? ['Systèmes existants', 'Équipements vieillissants', 'Mises à niveau', 'Optimisation']
        : ['Existing systems', 'Aging equipment', 'Upgrades', 'Optimization'],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="bg-gradient-to-r from-slate-900 to-blue-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-white mb-6">{t('services.title')}</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {t('services.subtitle')}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="space-y-16">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="md:flex">
                <div className="md:w-1/3 bg-gradient-to-br from-blue-600 to-blue-800 p-12 flex items-center justify-center">
                  <service.icon className="h-32 w-32 text-white" />
                </div>
                <div className="md:w-2/3 p-8 md:p-12">
                  <h2 className="text-3xl font-bold text-slate-900 mb-4">
                    {service.title}
                  </h2>
                  <p className="text-gray-600 mb-6 text-lg">
                    {service.description}
                  </p>

                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-slate-900 mb-4">
                      {language === 'fr' ? 'Avantages' : 'Benefits'}
                    </h3>
                    <ul className="space-y-2">
                      {service.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-start space-x-3">
                          <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-8">
                    <h3 className="text-xl font-bold text-slate-900 mb-4">
                      {language === 'fr' ? 'Cas d\'usage' : 'Use Cases'}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {service.useCases.map((useCase, i) => (
                        <span
                          key={i}
                          className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium"
                        >
                          {useCase}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => onNavigate('quote')}
                    className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                  >
                    {t('cta.quote')}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
