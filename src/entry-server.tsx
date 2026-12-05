import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppRoutes } from "./App.tsx";
import { ssrHead } from "./hooks/useDocumentMeta";
import { ARTICLES } from "./data/articles";

export { ARTICLES };
export const ROUTES = [
  "/", "/clubis", "/clubis-scuole-calcio", "/dmscout",
  "/privacy", "/termini", "/cookie", "/risorse",
  ...ARTICLES.map((a) => `/risorse/${a.slug}`),
];

export function render(url: string) {
  ssrHead.meta = undefined;
  ssrHead.jsonld = [];
  const html = renderToString(
    <QueryClientProvider client={new QueryClient()}>
      <TooltipProvider>
        <StaticRouter location={url}>
          <AppRoutes />
        </StaticRouter>
      </TooltipProvider>
    </QueryClientProvider>,
  );
  return { html, meta: ssrHead.meta, jsonld: ssrHead.jsonld };
}
