import { createFileRoute } from "@tanstack/react-router";
import AboutPage from "@/pages/AboutPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/ar/man-nahnu")({
  component: () => <AboutPage lang="ar" />,
  head: () => pageHead("ar", "about"),
});