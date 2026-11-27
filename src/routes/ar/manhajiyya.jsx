import { createFileRoute } from "@tanstack/react-router";
import MethodologiePage from "@/pages/MethodologiePage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/ar/manhajiyya")({
  component: () => <MethodologiePage lang="ar" />,
  head: () => pageHead("ar", "methodologie"),
});