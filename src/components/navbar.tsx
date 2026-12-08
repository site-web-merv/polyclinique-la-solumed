import { Link } from "@tanstack/react-router";
import { BrandLogo } from "@/components/site/BrandLogo";
import { useRef, useState } from "react";
import { Phone, CalendarDays, PlusCircle, Home, Stethoscope, Newspaper, Info, Mail, Monitor, ChevronDown, Tag, LayoutGrid, X, ClipboardList, MessageSquareQuote, Briefcase } from "lucide-react";
import { equipmentCategories } from "@/lib/equipments";
import { Button } from "@/components/ui/button";
import { useLang, useT } from "@/lib/i18n";

function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <div role="group" aria-label="Langue / Language" className="flex rounded-full border border-navy/20 p-0.5 text-xs font-bold">
      {(["fr", "en"] as const).map((l) => (
        <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)} className={`rounded-full px-2.5 py-1 uppercase ${lang === l ? "bg-navy text-navy-foreground" : "text-navy"}`}>{l}</button>
      ))}
    </div>
  );
}

const Logo = () => <BrandLogo />;

export const desktopLinks = [
  { label: { fr: "Accueil", en: "Home" }, to: "/" },
  { label: { fr: "Nos spécialités", en: "Specialties" }, to: "/specialites" },
  { label: { fr: "Nos services", en: "Services" }, to: "/nos-services" },
  { label: { fr: "Nos prestations", en: "Our care" }, to: "/nos-prestations" },
  { label: { fr: "Promotions", en: "Promotions" }, to: "/promotions" },
  { label: { fr: "Témoignages", en: "Testimonials" }, to: "/temoignages" },
  { label: { fr: "À propos", en: "About" }, to: "/a-propos" },
  { label: { fr: "Contact / RDV", en: "Contact / Book" }, to: "/contact" },
] as const;

const moreLinks = [
  { label: { fr: "Nos équipements", en: "Equipment" }, to: "/nos-equipements", icon: Monitor },
  { label: { fr: "Actualités", en: "News" }, to: "/actualites", icon: Newspaper },
] as const;

const allIcons = [Home, Stethoscope, Briefcase, ClipboardList, Tag, MessageSquareQuote, Info, Mail];

const mobileLinks = [
  { label: { fr: "Accueil", en: "Home" }, to: "/", icon: Home },
  { label: { fr: "Spécialités", en: "Specialties" }, to: "/specialites", icon: Stethoscope },
  { label: { fr: "Promotions", en: "Promotions" }, to: "/promotions", icon: Tag },
  { label: { fr: "Contact", en: "Contact" }, to: "/contact", icon: Mail },
] as const;

function MobileTabBar() {
  const t = useT();
  const [sheet, setSheet] = useState(false);
  return (
    <>
    {sheet && (
      <div className="fixed inset-0 z-40 bg-navy-deep/50 lg:hidden" onClick={() => setSheet(false)}>
        <div className="absolute inset-x-3 bottom-20 rounded-3xl bg-background p-3 shadow-2xl" onClick={(e) => e.stopPropagation()}>
          <ul className="grid grid-cols-2 gap-1">
            {[...desktopLinks.map((l, i) => ({ ...l, icon: allIcons[i] ?? Home })), ...moreLinks].map((l) => (
              <li key={l.to}><Link to={l.to} onClick={() => setSheet(false)} activeOptions={{ exact: l.to === "/" }} className="flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold text-navy data-[status=active]:bg-navy data-[status=active]:text-navy-foreground"><l.icon className="size-4 shrink-0 text-brand-green" />{t(l.label)}</Link></li>
            ))}
          </ul>
        </div>
      </div>
    )}
    <nav aria-label="Menu principal" className="mobile-menu fixed inset-x-3 bottom-3 z-40 lg:hidden" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
      <div className="flex items-center gap-1 rounded-full bg-navy p-1.5 shadow-2xl">
        {mobileLinks.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            aria-label={t(l.label)}
            onClick={() => setSheet(false)}
            activeOptions={{ exact: l.to === "/" }}
            className="group flex h-12 min-w-0 flex-1 items-center justify-center gap-1 rounded-full text-navy-foreground data-[status=active]:flex-[3.2] data-[status=active]:bg-background data-[status=active]:text-navy"
          >
            <l.icon className="h-5 w-5 shrink-0" />
            <span className="hidden truncate text-xs font-semibold group-data-[status=active]:inline sm:text-sm">{t(l.label)}</span>
          </Link>
        ))}
        <button type="button" aria-label={t("Plus", "More")} aria-expanded={sheet} onClick={() => setSheet((v) => !v)} className={`flex h-12 min-w-0 flex-1 items-center justify-center rounded-full ${sheet ? "bg-background text-navy" : "text-navy-foreground"}`}>
          {sheet ? <X className="h-5 w-5" /> : <LayoutGrid className="h-5 w-5" />}
        </button>
      </div>
    </nav>
    </>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const t = useT();
  return (
    <>
    <MobileTabBar />
    <header className="site-header sticky top-0 z-30">
      <div className="site-header-row mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <Logo />

        <nav aria-label={t("Menu principal", "Main menu")} className="hidden items-center gap-4 text-[13px] font-medium text-navy lg:flex xl:gap-4 xl:text-sm">
          {desktopLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="nav-underline whitespace-nowrap py-2 hover:text-brand-green"
              activeOptions={{ exact: l.to === "/" }}
            >
              {t(l.label)}
            </Link>
          ))}
          <div className="relative flex items-center" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}
            onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
            onKeyDown={(event) => { if (event.key === "Escape" && open) { toggle.current?.focus(); setOpen(false); } }}>
            <Button ref={toggle} type="button" variant="ghost" size="sm" className="h-8 gap-1 px-2 text-navy" aria-expanded={open} aria-controls="more-submenu" onClick={() => setOpen((v) => !v)}>{t("Plus", "More")}<ChevronDown /></Button>
            {open && <div id="more-submenu" className="nav-flyout absolute right-0 top-full min-w-56 pt-2">
              <ul className="rounded-lg border bg-popover p-1 text-popover-foreground shadow-lg">
                {moreLinks.map(({ to, label, icon: Icon }) => <li key={to}><Link to={to} onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-md px-3 py-2.5 font-semibold hover:bg-blue-soft"><Icon className="size-4 text-brand-green" />{t(label)}</Link></li>)}
                {equipmentCategories.map(({ id, label, icon: Icon }) => <li key={id}><Link to="/nos-equipements" search={{ categorie: id }} onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-md py-2 pl-8 pr-3 text-xs hover:bg-blue-soft"><Icon className="size-3.5 text-brand-green" />{t(label)}</Link></li>)}
              </ul>
            </div>}
          </div>
        </nav>

        <div className="flex items-center gap-3 sm:gap-5">
          <LangSwitch />
          <div className="hidden items-center gap-2 md:flex lg:hidden 2xl:flex">
            <Phone className="h-4 w-4 text-navy" />
            <div className="leading-tight">
              <div className="text-sm font-bold text-navy">+237 652 467 154</div>
              <div className="text-[10px] text-muted-foreground">{t("Lun - Dim 24h/24", "Mon - Sun 24/7")}</div>
            </div>
          </div>
          <Link to="/" hash="rdv" className="site-action flex items-center gap-2 whitespace-nowrap rounded-lg bg-navy px-3 py-2.5 sm:px-5 text-sm font-semibold text-navy-foreground">
            <CalendarDays className="h-4 w-4" />
            {t("Prendre RDV", "Book")}
          </Link>
        </div>
      </div>
    </header>
    </>
  );
}