import { createFileRoute } from "@tanstack/react-router";
import ServicePage from "@/pages/ServicePage";
import { pageHead } from "@/lib/seo";

function ServiceRoute() {
  const { slug } = Route.useParams();
  return <ServicePage lang="ar" slug={slug} />;
}

export const Route = createFileRoute("/ar/khidamat/$slug")({
  component: ServiceRoute,
  head: ({ params }) => pageHead("ar", "service", params.slug),
});