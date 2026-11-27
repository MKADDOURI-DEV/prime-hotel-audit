import { createFileRoute } from "@tanstack/react-router";
import LoiPage from "@/pages/LoiPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/loi-80-14")({
  component: () => <LoiPage lang="fr" />,
  head: () => pageHead("fr", "loi"),
});