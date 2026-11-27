import { createFileRoute } from "@tanstack/react-router";
import LoiPage from "@/pages/LoiPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/en/law-80-14")({
  component: () => <LoiPage lang="en" />,
  head: () => pageHead("en", "loi"),
});