import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Scan, FlaskConical, Pill, Baby, Syringe, Stethoscope, Tag, PlayCircle, MessageCircle, CalendarDays } from "lucide-react";
import { SiteLayout, Breadcrumb } from "./Layout";
import { useT, pick, useLang } from "@/lib/i18n";
import { promotions } from "@/lib/promotions";

function Hero({ title, sub }: { title: string; sub: string }) {
  return (
    <section className="bg-navy-gradient text-background">
      <div className="mx-auto max-w-7xl px-5 pb-14 pt-5">
        <Breadcrumb current={title} />
        <div className="mt-8 text-center">
          <h1 className="font-display text-4xl font-semibold sm:text-5xl">{title}</h1>
          <p className="mx-auto mt-3 max-w-2xl text-background/80">{sub}</p>
        </div>
      </div>
    </section>
  );
}

function Cta() {
  const t = useT();
  return (
    <div className="mt-12 flex flex-wrap justify-center gap-3">
      <Link to="/contact" className="inline-flex items-center gap-2 rounded-lg bg-brand-green px-5 py-3 text-sm font-semibold text-white"><CalendarDays className="size-4" />{t("Prendre rendez-vous", "Book an appointment")}</Link>
      <a href="https://wa.me/237686204678" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-brand-green px-5 py-3 text-sm font-semibold text-brand-green"><MessageCircle className="size-4" />{t("Poser une question sur WhatsApp", "Ask a question on WhatsApp")}</a>
    </div>
  );
}

function Card({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl border bg-background p-6 shadow-sm">
      <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-green-soft text-brand-green">{icon}</div>
      <h2 className="font-display text-xl font-semibold text-navy">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{children}</p>
    </div>
  );
}

export function PrestationsPage() {
  const t = useT();
  const items = [
    [<Scan />, t("Radiologie et imagerie médicale", "Radiology and medical imaging"), t("Radiographie conventionnelle et échographie, tous les jours 7j/7, pour l’exploration et le diagnostic médical.", "Conventional X-ray and ultrasound, every day, to support medical exploration and diagnosis.")],
    [<FlaskConical />, t("Laboratoire d’analyses médicales", "Medical laboratory"), t("Bilans, dépistages et suivis. Les conditions de prélèvement et de récupération des résultats sont précisées pour chaque analyse.", "Check-ups, screening and follow-up tests. Sampling and result collection conditions are given for each test.")],
    [<Pill />, t("Pharmacie", "Pharmacy"), t("Délivrance des médicaments prescrits, selon les horaires et conditions du service.", "Dispensing of prescribed medicines, according to the service’s hours and conditions.")],
    [<Baby />, t("Santé maternelle et infantile", "Maternal and child health"), t("CPN, suivi de grossesse, accompagnement de la mère et suivi du nourrisson et de l’enfant.", "Antenatal care, pregnancy follow-up, support for mothers and follow-up of infants and children.")],
    [<Syringe />, t("Vaccinations de routine", "Routine vaccinations"), t("Vaccinations proposées selon les personnes concernées et les programmes en cours.", "Vaccinations offered according to the people concerned and current programmes.")],
    [<Stethoscope />, t("Consultations et suivi médical", "Consultations and medical follow-up"), t("Accueil, consultation, orientation vers une spécialité, examens prescrits et suivi continu.", "Reception, consultation, referral to a specialty, prescribed tests and continuous follow-up.")],
  ] as const;
  return (
    <SiteLayout>
      <Hero title={t("Nos prestations", "Our services")} sub={t("Services médico-techniques et prestations de santé. Accueil et garde 24 h/24, 7 j/7.", "Medical-technical services and healthcare. Reception and on-call care 24/7.")} />
      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(([icon, title, text]) => <Card key={title} icon={icon} title={title}>{text}</Card>)}
        </div>
        <Cta />
      </section>
    </SiteLayout>
  );
}

export function PromotionsPage() {
  const t = useT();
  const { lang } = useLang();
  return (
    <SiteLayout>
      <Hero title={t("Promotions", "Promotions")} sub={t("Les offres du moment à la Polyclinique La Solumed.", "Current offers at Polyclinique La Solumed.")} />
      <section className="mx-auto max-w-5xl px-5 py-16">
        <div className="grid gap-5 sm:grid-cols-2">
          {promotions.map((p) => (
            <div key={p.id} className="flex items-start gap-4 rounded-2xl border bg-background p-6 shadow-sm">
              <span className="shrink-0 rounded-full bg-gold/20 px-3 py-1 text-sm font-bold text-navy"><Tag className="mr-1 inline size-3.5" />{pick(p.badge, lang)}</span>
              <p className="font-medium text-navy">{pick(p.text, lang)}</p>
            </div>
          ))}
        </div>
        <Cta />
      </section>
    </SiteLayout>
  );
}

export function TemoignagesPage() {
  const t = useT();
  return (
    <SiteLayout>
      <Hero title={t("Témoignages", "Testimonials")} sub={t("La parole à nos patients.", "In our patients’ words.")} />
      <section className="mx-auto max-w-3xl px-5 py-16 text-center">
        <PlayCircle className="mx-auto size-14 text-brand-green" />
        <p className="mt-4 text-muted-foreground">{t("Les vidéos de témoignages de nos patients seront bientôt disponibles ici.", "Video testimonials from our patients will be available here soon.")}</p>
        <Cta />
      </section>
    </SiteLayout>
  );
}
