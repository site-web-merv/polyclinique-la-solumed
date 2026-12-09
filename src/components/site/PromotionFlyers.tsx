import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, Check, MapPin, Phone } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { promotionFlyers } from "@/lib/promotions";
import { useT } from "@/lib/i18n";
import logo from "@/assets/solumed-logo.png.asset.json";

export function PromotionFlyers() {
  const t = useT();
  return (
    <section id="flyers" data-no-reveal className="border-y border-border bg-green-soft">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:py-24">
        <Carousel opts={{ align: "start", loop: true }} aria-label={t("Flyers du moment", "Current flyers")}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase text-brand-green">{t("À la une · La Solumed", "In the spotlight · La Solumed")}</p>
              <h2 className="mt-3 font-display text-4xl text-navy md:text-5xl">{t("Promotions du moment", "Current promotions")}</h2>
              <p className="mt-4 text-sm text-muted-foreground">{t("Flyers provisoires — offres et conditions à valider par la polyclinique.", "Draft flyers — offers and terms subject to clinic approval.")}</p>
            </div>
            <div className="flex shrink-0 gap-2">
              <CarouselPrevious className="static size-11 translate-y-0 border-navy/20 text-navy" aria-label={t("Flyer précédent", "Previous flyer")} title={t("Flyer précédent", "Previous flyer")} />
              <CarouselNext className="static size-11 translate-y-0 border-navy/20 text-navy" aria-label={t("Flyer suivant", "Next flyer")} title={t("Flyer suivant", "Next flyer")} />
            </div>
          </div>
          <CarouselContent className="-ml-6 mt-10 items-stretch">
            {promotionFlyers.map((flyer) => (
              <CarouselItem key={flyer.id} className="basis-full pl-6 md:basis-1/2 lg:basis-1/3">
                <article data-flyer={flyer.id} className="flex h-full flex-col overflow-hidden rounded-lg border border-navy/15 bg-card shadow-card">
                  <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-4">
                    <img src={logo.url} alt="Polyclinique La Solumed" className="h-10 w-28 object-contain" />
                    <span className="text-[10px] font-semibold uppercase text-muted-foreground">{t("Votre santé, notre priorité", "Your health, our priority")}</span>
                  </div>
                  <div className="flex min-h-56 flex-col justify-center bg-navy px-6 py-7 text-navy-foreground">
                    <p className="text-[11px] font-semibold uppercase text-gold">{t(flyer.category)}</p>
                    <h3 className="mt-4 font-display text-3xl leading-tight">{t(flyer.title)}</h3>
                    <p className="mt-4 text-sm text-navy-foreground/75">{t(flyer.subtitle)}</p>
                  </div>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img src={flyer.image} alt={t(flyer.subtitle)} loading="lazy" className="h-full w-full object-cover" />
                    <span className="absolute bottom-3 right-3 rounded-sm bg-background/90 px-2 py-1 text-[10px] text-navy">{t("Visuel illustratif", "Illustrative image")}</span>
                  </div>
                  <div className="flex flex-1 flex-col px-6 py-6">
                    <p className="min-h-16 text-sm leading-relaxed text-muted-foreground">{t(flyer.message)}</p>
                    <ul className="my-5 space-y-3">
                      {flyer.points.map((point, index) => <li key={index} className="flex items-start gap-2 text-sm font-medium text-navy"><Check className="mt-0.5 size-4 shrink-0 text-brand-green" />{t(point)}</li>)}
                    </ul>
                    <Button asChild className="mt-auto h-auto whitespace-normal bg-brand-green px-4 py-3 text-brand-foreground hover:bg-brand-green/90">
                      <Link to="/contact"><CalendarDays />{t("Prendre rendez-vous", "Book an appointment")}<ArrowRight /></Link>
                    </Button>
                  </div>
                  <div className="border-t border-border bg-surface px-6 py-4 text-xs text-navy">
                    <a href="tel:+237652467154" className="flex items-center gap-2 font-semibold"><Phone className="size-3.5" />+237 652 467 154</a>
                    <p className="mt-2 flex items-start gap-2 text-muted-foreground"><MapPin className="size-3.5 shrink-0" /><span>Carrefour TKC, Entrée Prodige<br />Biyem-Assi, Yaoundé</span></p>
                  </div>
                </article>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}