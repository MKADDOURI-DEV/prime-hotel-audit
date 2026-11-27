import { createFileRoute } from "@tanstack/react-router";
import HomePage from "@/pages/HomePage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/ar/")({
  component: () => <HomePage lang="ar" />,
  head: () => pageHead("ar", "home"),
});