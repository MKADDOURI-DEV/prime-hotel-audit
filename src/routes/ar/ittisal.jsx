import { createFileRoute } from "@tanstack/react-router";
import ContactPage from "@/pages/ContactPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/ar/ittisal")({
  component: () => <ContactPage lang="ar" />,
  head: () => pageHead("ar", "contact"),
});