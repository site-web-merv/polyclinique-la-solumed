import { Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { useT } from "@/lib/i18n";

/**
 * Plan d'accès dessiné (non une carte interactive) réutilisé par la page
 * Contact et par le bandeau final de la page Nos services.
 */
export function MapIllustration() {
  const t = useT();
  return (
    <div className="relative mt-4 h-72 overflow-hidden rounded-lg bg-surface">
      <svg viewBox="0 0 1000 300" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
        <path d="M0 220 Q250 180 500 200 T1000 150" className="stroke-background" strokeWidth="18" fill="none" />
        <path d="M150 0 L220 300 M600 0 L560 300 M850 0 L800 300" className="stroke-background" strokeWidth="12" fill="none" />
        <path d="M0 80 Q400 120 1000 60" className="stroke-background" strokeWidth="10" fill="none" />
        <path d="M110 205 C 300 120, 550 260, 830 110" className="stroke-navy" strokeWidth="4" strokeDasharray="8 8" fill="none" />
      </svg>
      <Pin x="11%" y="62%" title="Carrefour TKC" sub={t("Point de départ", "Starting point")} />
      <Label x="29%" y="34%">Complexe Ceemos</Label>
      <Label x="57%" y="33%">Me'a Pa Plantain</Label>
      <Label x="44%" y="62%">Pascalia Hôtel</Label>
      <Pin x="83%" y="30%" title="Polyclinique Solumed" sub={t("Votre destination", "Your destination")} />
    </div>
  );
}

function Pin({ x, y, title, sub }: { x: string; y: string; title: string; sub: string }) {
  return (
    <div className="absolute -translate-x-1/2 text-center" style={{ left: x, top: y }}>
      <MapPin className="mx-auto h-8 w-8 fill-navy text-background" />
      <div className="rounded bg-background px-2 py-1 text-xs font-bold text-navy shadow-card">
        {title}
        <div className="font-medium text-brand">{sub}</div>
      </div>
    </div>
  );
}

function Label({ x, y, children }: { x: string; y: string; children: React.ReactNode }) {
  return (
    <div className="absolute text-xs font-semibold text-navy" style={{ left: x, top: y }}>
      {children}
    </div>
  );
}
