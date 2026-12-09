import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Microscope } from "lucide-react";
import { useT, pick } from "@/lib/i18n";
import { SiteLayout } from "@/components/site/Layout";
import { getSpecialty, specialtyCatalog } from "@/lib/specialty-catalog";

export const Route = createFileRoute("/specialites/$slug")({
  loader: ({ params }) => {
    if (!getSpecialty(params.slug)) throw notFound();
    return { slug: params.slug };
  },
  head: ({ loaderData }) => {
    const sp = loaderData ? getSpecialty(loaderData.slug) : undefined;
    const title = sp ? `${pick(sp.name, "fr")} — Polyclinique Solumed Yaoundé` : "Spécialité — Polyclinique Solumed";
    const desc = sp ? `${pick(sp.tagline, "fr")}. ${pick(sp.intro, "fr")}` : "Spécialité médicale à la Polyclinique Solumed.";
    return { meta: [{ title }, { name: "description", content: desc }, { property: "og:title", content: title }, { property: "og:description", content: desc }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] };
  },
  notFoundComponent: NotFoundSpecialty,
  errorComponent: ({ error }) => <div className="p-20 text-center">{error instanceof Error ? error.message : "Erreur"}</div>,
  component: Page,
});

function NotFoundSpecialty() {
  const t = useT();
  return (
    <SiteLayout>
      <div className="p-20 text-center text-navy">{t("Spécialité introuvable.", "Specialty not found.")} <Link to="/specialites" className="text-brand-green underline">{t("Voir nos spécialités", "See our specialties")}</Link></div>
    </SiteLayout>
  );
}

function Page() {
  const t = useT();
  const { slug } = Route.useLoaderData();
  const sp = getSpecialty(slug);
  if (!sp) return <NotFoundSpecialty />;
  const others = specialtyCatalog.filter((s) => s.slug !== slug).slice(0, 3);
  return (
    <SiteLayout>
      <section className="relative isolate overflow-hidden bg-navy-deep text-navy-foreground">
        <img src={sp.img} alt={t(sp.name)} className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-navy-deep/75 lg:bg-transparent lg:bg-linear-to-r lg:from-navy-deep lg:via-navy-deep/80 lg:to-transparent" />
        <div className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
          <Link to="/specialites" className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">{t("Nos spécialités", "Our specialties")}</Link>
          <h1 className="mt-4 max-w-2xl font-display text-4xl md:text-6xl">{t(sp.name)}</h1>
          <p className="mt-4 max-w-xl text-xl">{t(sp.tagline)}</p>
          <p className="mt-3 max-w-xl text-navy-foreground/80">{t(sp.intro)}</p>
          <a href="/#rdv" className="mt-8 inline-flex items-center gap-2 rounded-md bg-brand-green px-6 py-3 text-sm font-semibold text-primary-foreground">{t("Prendre rendez-vous", "Book an appointment")} <ArrowRight className="h-4 w-4" /></a>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-2 lg:py-24">
        <div className="rounded-2xl border bg-card p-6 shadow-luxe sm:p-8">
          <h2 className="font-display text-3xl text-navy">{t("Nos prestations en", "Our services in")} {t(sp.name)}</h2>
          <ul className="mt-6 space-y-4">
            {sp.prestations.map((p) => (
              <li key={pick(p.text, "fr")} className="flex gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-green" />
                <span className="min-w-0 text-foreground">
                  {t(p.text)}
                  {p.detail && <> (<strong><em>{t(p.detail)}</em></strong>)</>}
                </span>
              </li>
            ))}
          </ul>
        </div>
        {sp.examens.length > 0 && (
          <div className="rounded-2xl bg-navy-deep p-6 text-navy-foreground sm:p-8">
            <h2 className="font-display text-3xl">{t("Examens réalisables", "Available tests")}</h2>
            <ul className="mt-6 space-y-4">
              {sp.examens.map((e) => (
                <li key={pick(e, "fr")} className="flex gap-3">
                  <Microscope className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <span className="min-w-0">{t(e)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <section className="bg-green-soft">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="font-display text-3xl text-navy">{t("Découvrez aussi", "See also")}</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} to="/specialites/$slug" params={{ slug: o.slug }} className="group overflow-hidden rounded-2xl border bg-card">
                <img src={o.img} alt={t(o.name)} loading="lazy" className="h-40 w-full object-cover" />
                <div className="p-5 font-semibold text-navy">{t(o.name)}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
