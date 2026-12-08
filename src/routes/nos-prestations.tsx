import { createFileRoute } from "@tanstack/react-router";
import { PrestationsPage } from "@/components/site/MenuPages";

export const Route = createFileRoute("/nos-prestations")({
  head: () => ({ meta: [{ title: "Nos prestations – Polyclinique Solumed" }, { property: "og:title", content: "Nos prestations – Polyclinique Solumed" }] }),
  component: PrestationsPage,
});
