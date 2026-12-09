import { createFileRoute } from "@tanstack/react-router";
import { PromotionsPage } from "@/components/site/MenuPages";

export const Route = createFileRoute("/promotions")({
  head: () => ({ meta: [{ title: "Promotions – Polyclinique Solumed" }, { name: "description", content: "Consultez les offres du moment de la Polyclinique Solumed à Yaoundé." }, { property: "og:title", content: "Promotions – Polyclinique Solumed" }, { property: "og:description", content: "Les offres du moment et les contacts de la Polyclinique Solumed." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: PromotionsPage,
});
