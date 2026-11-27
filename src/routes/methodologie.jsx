import { createFileRoute } from "@tanstack/react-router";
import MethodologiePage from "@/pages/MethodologiePage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/methodologie")({
  component: () => <MethodologiePage lang="fr" />,
  head: () => pageHead("fr", "methodologie"),
});