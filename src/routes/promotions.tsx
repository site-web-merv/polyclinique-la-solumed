import { createFileRoute } from "@tanstack/react-router";
import { PromotionsPage } from "@/components/site/MenuPages";

export const Route = createFileRoute("/promotions")({
  head: () => ({ meta: [{ title: "Promotions – Polyclinique Solumed" }, { property: "og:title", content: "Promotions – Polyclinique Solumed" }] }),
  component: PromotionsPage,
});
