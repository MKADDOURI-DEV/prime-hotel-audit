import { HeadContent, Outlet, Scripts, createRootRoute, useRouterState } from "@tanstack/react-router";
import { DefaultCatchBoundary } from "@/components/DefaultCatchBoundary";
import { NotFound } from "@/components/NotFound";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/lib/AuthContext";
import { Base44Scripts } from "base44:document";
import appCss from "@/index.css?url";

const FAVICON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%23123C46'/%3E%3Cpath d='M16 6.4l2.8 6.2 6.8.7-5.1 4.6 1.5 6.7L16 21.2l-6 3.4 1.5-6.7-5.1-4.6 6.8-.7z' fill='%23D9A441'/%3E%3C/svg%3E";

export const Route = createRootRoute({
  // Per-page <title>/meta come from each route's head(); this is the shared base.
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "MONCLASSEMENT · Conseil hôtelier" },
      {
        name: "description",
        content:
          "MONCLASSEMENT accompagne les hôtels marocains : audit de qualité, conformité loi 80-14, visite mystère, plan d'action et formation des équipes.",
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/svg+xml", href: FAVICON },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Manrope:wght@300..700&family=Noto+Kufi+Arabic:wght@300..700&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600&display=swap",
      },
    ],
  }),
  errorComponent: DefaultCatchBoundary,
  notFoundComponent: () => <NotFound />,
  shellComponent: RootDocument,
  component: RootComponent,
});

function RootComponent() {
  return (
    <AuthProvider>
      <Outlet />
      <Toaster />
    </AuthProvider>
  );
}

// The document. There is no index.html: the server renders <html> from here.
function RootDocument({ children }) {
  // Direction comes from the URL so the server renders it too: screen readers and
  // text fields follow the Arabic direction before any client script runs.
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const arabic = pathname === "/ar" || pathname.startsWith("/ar/");
  const english = pathname === "/en" || pathname.startsWith("/en/");
  const lang = arabic ? "ar" : english ? "en" : "fr";

  return (
    <html lang={lang} dir={arabic ? "rtl" : "ltr"}>
      <head>
        <HeadContent />
      </head>
      {/* data-react-root: the builder's preview bridge looks for #root and falls back to this. */}
      <body data-react-root="true">
        {children}
        <Base44Scripts />
        <Scripts />
      </body>
    </html>
  );
}