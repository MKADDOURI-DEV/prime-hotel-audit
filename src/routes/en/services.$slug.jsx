import { createFileRoute } from "@tanstack/react-router";
import ServicePage from "@/pages/ServicePage";
import { pageHead } from "@/lib/seo";

function ServiceRoute() {
  const { slug } = Route.useParams();
  return <ServicePage lang="en" slug={slug} />;
}

export const Route = createFileRoute("/en/services/$slug")({
  component: ServiceRoute,
  head: ({ params }) => pageHead("en", "service", params.slug),
});