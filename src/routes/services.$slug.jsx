import { createFileRoute } from "@tanstack/react-router";
import ServicePage from "@/pages/ServicePage";
import { pageHead } from "@/lib/seo";

function ServiceRoute() {
  const { slug } = Route.useParams();
  return <ServicePage lang="fr" slug={slug} />;
}

export const Route = createFileRoute("/services/$slug")({
  component: ServiceRoute,
  head: ({ params }) => pageHead("fr", "service", params.slug),
});