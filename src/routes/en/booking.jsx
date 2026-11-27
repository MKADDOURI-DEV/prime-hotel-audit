import { createFileRoute } from "@tanstack/react-router";
import BookingPage from "@/pages/BookingPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/en/booking")({
  component: () => <BookingPage lang="en" />,
  head: () => pageHead("en", "booking"),
});