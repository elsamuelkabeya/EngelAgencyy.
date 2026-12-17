/* ============================================================
   LANGUAGE — bilingual EN / FR
   Central dictionary. Add keys here; never hardcode strings.
   ============================================================ */
(function () {
  'use strict';

  const STORAGE_KEY = 'engel_language';
  const DEFAULT = 'en';

  const translations = {
    en: {
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.services': 'Services',
      'nav.travel': 'Travel & Experiences',
      'nav.contact': 'Contact',
      'nav.enquire': 'Enquire Now',
      'nav.airport': 'Airport Assistance',
      'nav.medical': 'Medical Assistance',
      'nav.property': 'Home & Property',
      'nav.car': 'Car Rental',
      'nav.parcel': 'Parcel Delivery',
      'nav.kenyaExperience': 'The Kenya Experience',
      'nav.kenyaDiscovery': 'Kenya Discovery Tour',

      'common.learnMore': 'Learn More',
      'common.exploreServices': 'Explore Our Services',
      'common.contactTeam': 'Contact Our Team',
      'common.findProperty': 'Find Your Property',
      'common.exploreExperience': 'Explore The Experience',
      'common.requestDetails': 'Request the Programme Details',
      'common.requestProposal': 'Request a Tour Proposal',
      'common.getInTouch': 'Get in Touch',
      'common.sendEnquiry': 'Send Enquiry',
      'common.continue': 'Continue',
      'common.back': 'Back',
      'common.submit': 'Submit Enquiry',
      'common.next': 'Next',
      'common.review': 'Review & Submit',
      'common.required': 'Required',

      'home.hero.title': 'Your Journey. Your Comfort. Our Commitment.',
      'home.hero.lead': 'Professional assistance, travel experiences and personalised services designed around your needs in Kenya.',
      'home.intro.eyebrow': 'Who We Are',
      'home.intro.title': 'More than a service. A better experience.',
      'home.intro.body': 'ENGEL AGENCY is a multi-service assistance, travel, property and mobility company focused on Kenya. We serve local and international customers with reliability, professionalism and genuine care — from the moment you land to the moment you feel at home.',

      'home.services.eyebrow': 'What We Do',
      'home.services.title': 'Six service divisions. One standard of care.',
      'home.services.airport': 'Airport Assistance',
      'home.services.airportDesc': 'Meet-and-greet, arrival and departure coordination, and passenger support at Kenyan airports.',
      'home.services.medical': 'Medical Assistance',
      'home.services.medicalDesc': 'Coordination of medical appointments, facilities and patient logistics — with discretion.',
      'home.services.property': 'Home & Property Assistance',
      'home.services.propertyDesc': 'Property search, rental guidance and settling-in support for your next home in Nairobi.',
      'home.services.travel': 'Travel & Tourism',
      'home.services.travelDesc': 'Curated tourism experiences, excursions and educational travel across Kenya.',
      'home.services.car': 'Car Rental',
      'home.services.carDesc': 'Short-term and long-term mobility arrangements tailored to your stay.',
      'home.services.parcel': 'Parcel Delivery',
      'home.services.parcelDesc': 'Coordinated parcel assistance from collection to delivery.',

      'home.property.eyebrow': 'Home & Property',
      'home.property.title': 'Find your place in Nairobi.',
      'home.property.body': 'From finding the right apartment to navigating your move, we help make settling into Nairobi easier — whether you are arriving for work, study or a new chapter.',

      'home.kenya.eyebrow': 'Travel & Experiences',
      'home.kenya.title': 'Discover Kenya. Experience more.',
      'home.kenya.body': 'Our flagship youth educational programme combines English language learning with cultural discovery, wildlife exploration and supervised adventure for ages 10–16.',

      'home.steps.eyebrow': 'How It Works',
      'home.steps.title': 'Five simple steps.',
      'home.steps.s1': 'Tell us what you need.',
      'home.steps.s1d': 'Share your requirements through our enquiry forms or WhatsApp.',
      'home.steps.s2': 'We understand your requirements.',
      'home.steps.s2d': 'A member of our team reviews your request and clarifies details.',
      'home.steps.s3': 'We prepare your proposal.',
      'home.steps.s3d': 'You receive a tailored proposal outlining options and next steps.',
      'home.steps.s4': 'We coordinate your service.',
      'home.steps.s4d': 'Our team manages the arrangements from start to finish.',
      'home.steps.s5': 'We follow up with you.',
      'home.steps.s5d': 'We check in to ensure everything met your expectations.',

      'home.values.eyebrow': 'Why ENGEL AGENCY',
      'home.values.title': 'Built on trust. Delivered with care.',
      'home.values.v1': 'Reliability',
      'home.values.v1d': 'We do what we say we will do — every time.',
      'home.values.v2': 'Professionalism',
      'home.values.v2d': 'Clear communication and structured service delivery.',
      'home.values.v3': 'Personalisation',
      'home.values.v3d': 'Every enquiry is handled with individual attention.',
      'home.values.v4': 'International accessibility',
      'home.values.v4d': 'We serve local and international customers with equal care.',

      'home.cta.title': 'How can we assist you today?',
      'home.cta.body': 'Select a service and tell us what you need. Our team will respond promptly.',
      'home.cta.select': 'Select a service',
      'home.cta.choose': 'Choose a service…',

      'form.fullName': 'Full Name',
      'form.email': 'Email Address',
      'form.phone': 'Phone Number',
      'form.whatsapp': 'WhatsApp Number',
      'form.message': 'Additional Message',
      'form.language': 'Preferred Language',
      'form.contactMethod': 'Preferred Contact Method',
      'form.submit': 'Submit Enquiry',
      'form.successTitle': 'Thank you — your enquiry has been recorded.',
      'form.successBody': 'Demonstration only — your enquiry has been saved locally in this prototype and has not been transmitted to ENGEL AGENCY.',
      'form.reference': 'Your reference number',
      'form.returnHome': 'Return to Homepage',
      'form.demoNotice': 'Demonstration only — your enquiry is saved locally in this prototype and has not been transmitted to ENGEL AGENCY.',
      'form.errorRequired': 'This field is required.',
      'form.errorEmail': 'Please enter a valid email address.',
      'form.errorPhone': 'Please enter a valid phone number.',

      'footer.about': 'Multi-service assistance, travel, property and mobility company focused on Kenya. Serving local and international customers with reliability and care.',
      'footer.services': 'Services',
      'footer.travel': 'Travel',
      'footer.company': 'Company',
      'footer.contact': 'Contact',
      'footer.rights': 'All rights reserved.',
      'footer.privacy': 'Privacy',
      'footer.terms': 'Terms',
      'footer.whatsapp': 'Chat on WhatsApp',

      'admin.demoBanner': 'Demonstration data only — not connected to a real customer database.',
      'admin.resetData': 'Reset Demo Data',
      'admin.dashboard': 'Dashboard',
      'admin.enquiries': 'Enquiries',
      'admin.customers': 'Customers',
      'admin.logout': 'Log Out',
      'admin.totalEnquiries': 'Total Enquiries',
      'admin.newEnquiries': 'New',
      'admin.inProgress': 'In Progress',
      'admin.completed': 'Completed',
      'admin.recentEnquiries': 'Recent Enquiries',
      'admin.viewAll': 'View All'
    },

    fr: {
      'nav.home': 'Accueil',
      'nav.about': 'À propos',
      'nav.services': 'Services',
      'nav.travel': 'Voyages & Expériences',
      'nav.contact': 'Contact',
      'nav.enquire': 'Demander un devis',
      'nav.airport': 'Assistance aéroportuaire',
      'nav.medical': 'Assistance médicale',
      'nav.property': 'Logement & Immobilier',
      'nav.car': 'Location de voiture',
      'nav.parcel': 'Livraison de colis',
      'nav.kenyaExperience': 'The Kenya Experience',
      'nav.kenyaDiscovery': 'Kenya Discovery Tour',

      'common.learnMore': 'En savoir plus',
      'common.exploreServices': 'Découvrir nos services',
      'common.contactTeam': 'Contacter notre équipe',
      'common.findProperty': 'Trouver votre logement',
      'common.exploreExperience': 'Découvrir l’expérience',
      'common.requestDetails': 'Demander les détails du programme',
      'common.requestProposal': 'Demander une proposition de voyage',
      'common.getInTouch': 'Nous contacter',
      'common.sendEnquiry': 'Envoyer une demande',
      'common.continue': 'Continuer',
      'common.back': 'Retour',
      'common.submit': 'Envoyer la demande',
      'common.next': 'Suivant',
      'common.review': 'Vérifier & envoyer',
      'common.required': 'Requis',

      'home.hero.title': 'Votre voyage. Votre confort. Notre engagement.',
      'home.hero.lead': 'Assistance professionnelle, expériences de voyage et services personnalisés conçus autour de vos besoins au Kenya.',
      'home.intro.eyebrow': 'Qui sommes-nous',
      'home.intro.title': 'Plus qu’un service. Une meilleure expérience.',
      'home.intro.body': 'ENGEL AGENCY est une entreprise multi-services d’assistance, de voyage, d’immobilier et de mobilité axée sur le Kenya. Nous servons les clients locaux et internationaux avec fiabilité, professionnalisme et un véritable souci du détail — du moment où vous atterrissez à celui où vous vous sentez chez vous.',

      'home.services.eyebrow': 'Ce que nous faisons',
      'home.services.title': 'Six divisions de service. Un seul niveau d’exigence.',
      'home.services.airport': 'Assistance aéroportuaire',
      'home.services.airportDesc': 'Accueil, coordination des arrivées et départs, et assistance aux passagers dans les aéroports kényans.',
      'home.services.medical': 'Assistance médicale',
      'home.services.medicalDesc': 'Coordination des rendez-vous médicaux, des établissements et de la logistique des patients — avec discrétion.',
      'home.services.property': 'Logement & Immobilier',
      'home.services.propertyDesc': 'Recherche de logement, conseils locatifs et accompagnement à l’installation pour votre prochain chez-vous à Nairobi.',
      'home.services.travel': 'Voyages & Tourisme',
      'home.services.travelDesc': 'Expériences touristiques organisées, excursions et voyages éducatifs à travers le Kenya.',
      'home.services.car': 'Location de voiture',
      'home.services.carDesc': 'Solutions de mobilité à court et long terme adaptées à votre séjour.',
      'home.services.parcel': 'Livraison de colis',
      'home.services.parcelDesc': 'Assistance coordonnée pour les colis, de l’enlèvement à la livraison.',

      'home.property.eyebrow': 'Logement & Immobilier',
      'home.property.title': 'Trouvez votre place à Nairobi.',
      'home.property.body': 'De la recherche du bon appartement à la gestion de votre installation, nous facilitons votre arrivée à Nairobi — que ce soit pour le travail, les études ou un nouveau chapitre.',

      'home.kenya.eyebrow': 'Voyages & Expériences',
      'home.kenya.title': 'Découvrir le Kenya. Vivre davantage.',
      'home.kenya.body': 'Notre programme éducatif phare pour les jeunes associe l’apprentissage de l’anglais à la découverte culturelle, à l’exploration de la faune et à l’aventure encadrée pour les 10–16 ans.',

      'home.steps.eyebrow': 'Comment ça marche',
      'home.steps.title': 'Cinq étapes simples.',
      'home.steps.s1': 'Dites-nous ce dont vous avez besoin.',
      'home.steps.s1d': 'Partagez vos besoins via nos formulaires ou WhatsApp.',
      'home.steps.s2': 'Nous comprenons vos besoins.',
      'home.steps.s2d': 'Un membre de notre équipe examine votre demande et clarifie les détails.',
      'home.steps.s3': 'Nous préparons votre proposition.',
      'home.steps.s3d': 'Vous recevez une proposition sur mesure avec options et prochaines étapes.',
      'home.steps.s4': 'Nous coordonnons votre service.',
      'home.steps.s4d': 'Notre équipe gère les dispositions de A à Z.',
      'home.steps.s5': 'Nous assurons le suivi.',
      'home.steps.s5d': 'Nous vérifions que tout a répondu à vos attentes.',

      'home.values.eyebrow': 'Pourquoi ENGEL AGENCY',
      'home.values.title': 'Fondée sur la confiance. Livrée avec soin.',
      'home.values.v1': 'Fiabilité',
      'home.values.v1d': 'Nous faisons ce que nous disons — à chaque fois.',
      'home.values.v2': 'Professionnalisme',
      'home.values.v2d': 'Communication claire et prestation structurée.',
      'home.values.v3': 'Personnalisation',
      'home.values.v3d': 'Chaque demande reçoit une attention individuelle.',
      'home.values.v4': 'Accessibilité internationale',
      'home.values.v4d': 'Nous servons clients locaux et internationaux avec le même soin.',

      'home.cta.title': 'Comment pouvons-nous vous aider aujourd’hui ?',
      'home.cta.body': 'Sélectionnez un service et dites-nous ce dont vous avez besoin. Notre équipe répondra rapidement.',
      'home.cta.select': 'Sélectionnez un service',
      'home.cta.choose': 'Choisir un service…',

      'form.fullName': 'Nom complet',
      'form.email': 'Adresse e-mail',
      'form.phone': 'Numéro de téléphone',
      'form.whatsapp': 'Numéro WhatsApp',
      'form.message': 'Message additionnel',
      'form.language': 'Langue préférée',
      'form.contactMethod': 'Méthode de contact préférée',
      'form.submit': 'Envoyer la demande',
      'form.successTitle': 'Merci — votre demande a été enregistrée.',
      'form.successBody': 'Démonstration uniquement — votre demande a été enregistrée localement dans ce prototype et n’a pas été transmise à ENGEL AGENCY.',
      'form.reference': 'Votre numéro de référence',
      'form.returnHome': 'Retour à l’accueil',
      'form.demoNotice': 'Démonstration uniquement — votre demande est enregistrée localement dans ce prototype et n’a pas été transmise à ENGEL AGENCY.',
      'form.errorRequired': 'Ce champ est requis.',
      'form.errorEmail': 'Veuillez saisir une adresse e-mail valide.',
      'form.errorPhone': 'Veuillez saisir un numéro de téléphone valide.',

      'footer.about': 'Entreprise multi-services d’assistance, de voyage, d’immobilier et de mobilité axée sur le Kenya. Nous servons les clients locaux et internationaux avec fiabilité et soin.',
      'footer.services': 'Services',
      'footer.travel': 'Voyages',
      'footer.company': 'Entreprise',
      'footer.contact': 'Contact',
      'footer.rights': 'Tous droits réservés.',
      'footer.privacy': 'Confidentialité',
      'footer.terms': 'Conditions',
      'footer.whatsapp': 'Discuter sur WhatsApp',

      'admin.demoBanner': 'Données de démonstration uniquement — non connecté à une base clients réelle.',
      'admin.resetData': 'Réinitialiser les données',
      'admin.dashboard': 'Tableau de bord',
      'admin.enquiries': 'Demandes',
      'admin.customers': 'Clients',
      'admin.logout': 'Déconnexion',
      'admin.totalEnquiries': 'Total des demandes',
      'admin.newEnquiries': 'Nouvelles',
      'admin.inProgress': 'En cours',
      'admin.completed': 'Terminées',
      'admin.recentEnquiries': 'Demandes récentes',
      'admin.viewAll': 'Tout voir'
    }
  };

  const Language = {
    get() {
      const stored = localStorage.getItem(STORAGE_KEY);
      return (stored === 'fr' || stored === 'en') ? stored : DEFAULT;
    },

    set(lang) {
      if (lang !== 'en' && lang !== 'fr') return;
      localStorage.setItem(STORAGE_KEY, lang);
      this.apply();
      document.documentElement.lang = lang;
      window.dispatchEvent(new CustomEvent('engel:languagechange', { detail: { lang } }));
    },

    t(key, fallback) {
      const lang = this.get();
      return (translations[lang] && translations[lang][key]) || (translations.en[key]) || fallback || key;
    },

    apply() {
      const lang = this.get();
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const val = this.t(key, el.textContent);
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.placeholder = val;
        } else {
          el.textContent = val;
        }
      });
      document.querySelectorAll('[data-i18n-html]').forEach(el => {
        el.innerHTML = this.t(el.getAttribute('data-i18n-html'));
      });
      document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        el.placeholder = this.t(el.getAttribute('data-i18n-placeholder'));
      });
      document.querySelectorAll('[data-i18n-aria-label]').forEach(el => {
        el.setAttribute('aria-label', this.t(el.getAttribute('data-i18n-aria-label')));
      });
      // Update language switch state
      document.querySelectorAll('.lang-switch__btn').forEach(btn => {
        btn.classList.toggle('is-active', btn.getAttribute('data-lang') === lang);
      });
    }
  };

  window.Language = Language;
  document.documentElement.lang = Language.get();
})();