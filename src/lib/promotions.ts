import type { L } from "@/lib/i18n";
import prenatal from "@/assets/flyer-prenatal.jpg.asset.json";
import dental from "@/assets/flyer-dental.jpg.asset.json";
import eye from "@/assets/flyer-eye.jpg.asset.json";

// Current promotions shown in the home page ticker. Will later be editable from the admin dashboard.
export type Promotion = { id: string; badge: L; text: L; href?: string };

export const promotions: Promotion[] = [
  { id: "dent", badge: "-20%", text: { fr: "Dentisterie : détartrage et soins dentaires", en: "Dentistry: scaling and dental care" }, href: "/contact" },
  { id: "radio", badge: "-10%", text: { fr: "Radiologie : échographie et radiographie", en: "Radiology: ultrasound and X-ray" }, href: "/contact" },
  { id: "vacc", badge: { fr: "Gratuit", en: "Free" }, text: { fr: "Vaccination des enfants de 0 à 5 ans", en: "Vaccination for children aged 0 to 5" }, href: "/contact" },
  { id: "bilan", badge: { fr: "Nouveau", en: "New" }, text: { fr: "Bilan de santé complet sur rendez-vous", en: "Full health check-up by appointment" }, href: "/contact" },
];

// Draft campaign copy: no unconfirmed prices, discounts or campaign dates.
export const promotionFlyers = [
  {
    id: "cpn-1", image: prenatal.url, number: "01",
    category: { fr: "Maternité · CPN 1", en: "Maternity · First prenatal visit" },
    title: { fr: "Les premiers pas de votre grossesse", en: "The first steps of your pregnancy" },
    subtitle: { fr: "Première consultation prénatale", en: "First prenatal consultation" },
    message: { fr: "Un moment pour vous écouter, vous informer et préparer votre suivi.", en: "Time to listen, answer your questions and plan your prenatal care." },
    points: [
      { fr: "Consultation et conseils", en: "Consultation and advice" },
      { fr: "Accompagnement de la grossesse", en: "Support throughout pregnancy" },
    ],
  },
  {
    id: "odontostomatologie", image: dental.url, number: "02",
    category: { fr: "Odontostomatologie", en: "Dentistry & oral medicine" },
    title: { fr: "Prenez soin de votre sourire", en: "Take care of your smile" },
    subtitle: { fr: "Votre santé bucco-dentaire", en: "Your oral health" },
    message: { fr: "Une attention particulière à vos dents, vos gencives et votre confort.", en: "Dedicated attention to your teeth, gums and comfort." },
    points: [
      { fr: "Consultation bucco-dentaire", en: "Oral health consultation" },
      { fr: "Conseils de prévention", en: "Preventive care advice" },
    ],
  },
  {
    id: "ophtalmologie", image: eye.url, number: "03",
    category: { fr: "Ophtalmologie", en: "Ophthalmology" },
    title: { fr: "La vie mérite d’être bien vue", en: "Life deserves a clearer view" },
    subtitle: { fr: "La santé de vos yeux", en: "Your eye health" },
    message: { fr: "Un regard attentif sur votre vision, à chaque étape de la vie.", en: "Attentive care for your vision at every stage of life." },
    points: [
      { fr: "Consultation et examen de la vue", en: "Consultation and eye examination" },
      { fr: "Dépistage des troubles de la vision", en: "Screening for vision disorders" },
    ],
  },
] satisfies Array<{ id: string; image: string; number: string; category: L; title: L; subtitle: L; message: L; points: L[] }>;
