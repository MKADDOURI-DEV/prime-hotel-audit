import { createFileRoute } from "@tanstack/react-router";
import ServicesPage from "@/pages/ServicesPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/ar/khidamat/")({
  component: () => <ServicesPage lang="ar" />,
  head: () => pageHead("ar", "services"),
});