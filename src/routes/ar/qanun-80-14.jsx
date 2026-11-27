import { createFileRoute } from "@tanstack/react-router";
import LoiPage from "@/pages/LoiPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/ar/qanun-80-14")({
  component: () => <LoiPage lang="ar" />,
  head: () => pageHead("ar", "loi"),
});