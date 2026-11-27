import { createFileRoute } from "@tanstack/react-router";
import BookingPage from "@/pages/BookingPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/rendez-vous")({
  component: () => <BookingPage lang="fr" />,
  head: () => pageHead("fr", "booking"),
});