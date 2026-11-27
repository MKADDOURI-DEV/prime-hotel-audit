import { createFileRoute } from "@tanstack/react-router";
import { config } from "@/content/config";

export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: () => {
        const base = config.brand.siteUrl.replace(/\/$/, "");
        const text = [
          "User-agent: *",
          "Allow: /",
          "",
          `Sitemap: ${base}/sitemap.xml`,
          "",
        ].join("\n");

        return new Response(text, {
          headers: { "Content-Type": "text/plain; charset=utf-8" },
        });
      },
    },
  },
});