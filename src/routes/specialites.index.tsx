import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useT } from "@/lib/i18n";
import { SiteLayout } from "@/components/site/Layout";
import { specialtyCatalog } from "@/lib/specialty-catalog";
import hero from "@/assets/clinic.jpg";

export const Route = createFileRoute("/specialites/")({
  head: () => ({
    meta: [
      { title: "Nos 13 spécialités — Polyclinique Solumed Yaoundé" },
      { name: "description", content: "Les 13 spécialités de la Polyclinique Solumed à Yaoundé : pédiatrie, néonatologie, gynécologie, cardiologie, ophtalmologie et plus." },
      { property: "og:title", content: "Nos 13 spécialités — Polyclinique Solumed" },
      { property: "og:description", content: "Toutes les spécialités médicales de la Polyclinique Solumed à Yaoundé." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const t = useT();
  return (
    <SiteLayout>
      <section className="relative isolate overflow-hidden bg-navy-deep text-navy-foreground">
        <img src={hero} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-30" />
        <div className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">{t("Polyclinique La Solumed", "La Solumed Polyclinic")}</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl md:text-6xl">{t("Nos spécialités", "Our specialties")}</h1>
          <p className="mt-5 max-w-2xl text-navy-foreground/80">{t("13 spécialités médicales et chirurgicales réunies en un seul lieu, pour toute la famille.", "13 medical and surgical specialties under one roof, for the whole family.")}</p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-16 lg:py-24">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {specialtyCatalog.map((s, i) => (
            <Link key={s.slug} to="/specialites/$slug" params={{ slug: s.slug }} className="group flex flex-col overflow-hidden rounded-2xl border bg-card transition hover:shadow-luxe">
              <div className="relative h-52 overflow-hidden">
                <img src={s.img} alt={t(s.name)} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-xs font-bold text-navy">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h2 className="font-display text-xl text-navy">{t(s.name)}</h2>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{t(s.intro)}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green">{t("Découvrir la spécialité", "Explore the specialty")} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
