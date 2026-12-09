import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock, MapPin, MessageCircle, ScanLine, FlaskConical, Pill, Baby, Syringe, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useT } from "@/lib/i18n";
import radiology from "@/assets/radiology.jpg";
import nurse from "@/assets/nurse.jpg";

export function HomeReassurance() {
  const t = useT();
  return (
    <section aria-label={t("Accueil et accès", "Reception and directions")} className="border-y border-border bg-green-soft">
      <div className="mx-auto grid max-w-7xl items-center gap-6 px-6 py-7 md:grid-cols-2 lg:grid-cols-[1fr_1fr_auto]">
        <div className="flex items-center gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand-green text-brand-foreground"><Clock className="size-5" /></span>
          <div><p className="font-semibold text-navy">{t("Accueil et garde", "Reception and on-call care")}</p><p className="mt-1 text-sm text-brand-green">{t("24 h/24 – 7 j/7", "24 hours a day, 7 days a week")}</p></div>
        </div>
        <div className="flex items-center gap-4">
          <MapPin className="size-6 shrink-0 text-brand-green" />
          <div className="text-sm text-navy"><p className="font-semibold">Carrefour TKC, Entrée Prodige</p><p className="mt-1 text-muted-foreground">Biyem-Assi, Yaoundé</p></div>
        </div>
        <Button asChild className="h-auto rounded-full bg-brand-green px-6 py-3.5 text-brand-foreground hover:bg-brand-green/90 md:col-span-2 md:justify-self-start lg:col-span-1">
          <a href="https://wa.me/237686204678" target="_blank" rel="noreferrer"><MessageCircle />{t("Nous écrire sur WhatsApp", "Message us on WhatsApp")}<ArrowRight className="site-arrow" /></a>
        </Button>
      </div>
    </section>
  );
}

export function HomeCareServices() {
  const t = useT();
  const groups = [
    {
      to: "/nos-services" as const, image: radiology,
      title: t("Nos services médico-techniques", "Our medical-technical services"),
      intro: t("Des examens et des services complémentaires à votre consultation.", "Tests and services that complement your consultation."),
      link: t("Découvrir nos services", "Explore our medical services"),
      items: [
        { icon: ScanLine, title: t("Radiologie et imagerie médicale", "Radiology and medical imaging") },
        { icon: FlaskConical, title: t("Laboratoire d’analyses médicales", "Medical laboratory") },
        { icon: Pill, title: t("Pharmacie", "Pharmacy") },
      ],
    },
    {
      to: "/nos-prestations" as const, image: nurse,
      title: t("Nos prestations de santé", "Our healthcare services"),
      intro: t("Prévention, accompagnement et suivi pour vous et votre famille.", "Prevention, support and follow-up for you and your family."),
      link: t("Découvrir nos prestations", "Explore our healthcare services"),
      items: [
        { icon: Baby, title: t("Santé maternelle et infantile", "Maternal and child health") },
        { icon: Syringe, title: t("Vaccinations de routine", "Routine vaccinations") },
        { icon: Stethoscope, title: t("Consultations et suivi médical", "Consultations and medical follow-up") },
      ],
    },
  ];
  return (
    <section id="soins" className="bg-surface">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:py-24">
        <div className="max-w-3xl"><p className="text-xs font-semibold uppercase text-brand-green">{t("Un parcours de soins complet", "Comprehensive care")}</p><h2 className="mt-3 font-display text-4xl text-navy md:text-5xl">{t("Au-delà de la consultation", "Beyond the consultation")}</h2></div>
        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
          {groups.map((group) => (
            <div key={group.to}>
              <Link to={group.to} className="group relative block aspect-[16/9] overflow-hidden rounded-lg" aria-label={group.title}>
                <img src={group.image} alt={group.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute bottom-5 right-5 grid size-11 place-items-center rounded-full bg-background text-navy"><ArrowRight className="site-arrow size-5" /></span>
              </Link>
              <h3 className="mt-7 font-display text-3xl text-navy">{group.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{group.intro}</p>
              <ul className="mt-6 divide-y divide-border border-y border-border">
                {group.items.map(({ icon: Icon, title }) => <li key={title} className="flex items-center gap-3 py-4 text-sm font-medium text-navy"><Icon className="size-5 shrink-0 text-brand-green" />{title}</li>)}
              </ul>
              <Button asChild variant="link" className="mt-5 h-auto px-0 py-2 text-brand-green"><Link to={group.to}>{group.link}<ArrowRight className="site-arrow" /></Link></Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}