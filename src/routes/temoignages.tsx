import { createFileRoute } from "@tanstack/react-router";
import { TemoignagesPage } from "@/components/site/MenuPages";

export const Route = createFileRoute("/temoignages")({
  head: () => ({ meta: [{ title: "Témoignages – Polyclinique Solumed" }, { property: "og:title", content: "Témoignages – Polyclinique Solumed" }] }),
  component: TemoignagesPage,
});
