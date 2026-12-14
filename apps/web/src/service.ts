/**
 * Service mode (ADR 0074): search, search access, PDF originals and references go to the search
 * service through the Vite proxy. Every other route stays on MSW, as in prototype mode.
 */
export const serviceMode = import.meta.env?.VITE_KMS_SEARCH === 'service';

const routes = /^\/(?:api\/)?workspaces\/[^/]+\/(?:search|search-access|references|pdf\/[^/]+(?:\/content|\/comments)?)(?:\?|$)/;

/** Whether a request path (with or without `/api`) belongs to the search service. */
export function servicePath(path: string) {
  return routes.test(path.replace(/:[a-z]+/gi, 'x'));
}
