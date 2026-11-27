import { createFileRoute } from "@tanstack/react-router";
import MethodologiePage from "@/pages/MethodologiePage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/en/methodology")({
  component: () => <MethodologiePage lang="en" />,
  head: () => pageHead("en", "methodologie"),
});