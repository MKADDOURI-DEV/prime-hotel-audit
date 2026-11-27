import { createFileRoute } from "@tanstack/react-router";
import BookingPage from "@/pages/BookingPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/ar/mawid")({
  component: () => <BookingPage lang="ar" />,
  head: () => pageHead("ar", "booking"),
});