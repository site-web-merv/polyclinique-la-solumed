import { createFileRoute } from "@tanstack/react-router";
import { PrestationsPage } from "@/components/site/MenuPages";

export const Route = createFileRoute("/nos-prestations")({
  head: () => ({ meta: [{ title: "Nos prestations – Polyclinique Solumed" }, { name: "description", content: "Santé maternelle et infantile, vaccinations et suivi médical à la Polyclinique Solumed, Yaoundé." }, { property: "og:title", content: "Nos prestations – Polyclinique Solumed" }, { property: "og:description", content: "Découvrez les prestations de santé et le suivi proposés à la Polyclinique Solumed." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: PrestationsPage,
});
