import { createFileRoute } from "@tanstack/react-router";
import { TemoignagesPage } from "@/components/site/MenuPages";

export const Route = createFileRoute("/temoignages")({
  head: () => ({ meta: [{ title: "Témoignages – Polyclinique Solumed" }, { name: "description", content: "L’espace de témoignages des patients de la Polyclinique Solumed à Yaoundé." }, { property: "og:title", content: "Témoignages – Polyclinique Solumed" }, { property: "og:description", content: "La parole aux patients de la Polyclinique Solumed." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: TemoignagesPage,
});
