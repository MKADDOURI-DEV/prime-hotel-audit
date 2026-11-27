import { createFileRoute } from "@tanstack/react-router";
import ServicesPage from "@/pages/ServicesPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/services/")({
  component: () => <ServicesPage lang="fr" />,
  head: () => pageHead("fr", "services"),
});