import { createFileRoute } from "@tanstack/react-router";
import AboutPage from "@/pages/AboutPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/a-propos")({
  component: () => <AboutPage lang="fr" />,
  head: () => pageHead("fr", "about"),
});