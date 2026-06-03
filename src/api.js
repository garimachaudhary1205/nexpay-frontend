// Central API configuration.
//
// In local development REACT_APP_API_URL is unset, so API_BASE_URL is "" and
// requests stay relative (e.g. "/api/users/1"). The CRA dev proxy in
// package.json then forwards them to the gateway on localhost:8080.
//
// In a deployed frontend (e.g. Vercel) set REACT_APP_API_URL to the public
// gateway URL, e.g. "https://api.nexpay.xyz", and every request will hit the
// deployed backend instead — no local backend required.
export const API_BASE_URL = process.env.REACT_APP_API_URL || "";

// Drop-in replacement for fetch() that prefixes the configured API base.
export function apiFetch(path, options) {
  return fetch(`${API_BASE_URL}${path}`, options);
}
