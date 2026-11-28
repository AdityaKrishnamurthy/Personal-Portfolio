/**
 * Makes a request to the specified URL and returns the response as JSON.
 * Throws on non-2xx responses so SWR surfaces them as `error` instead of `data`.
 */
export default async function fetcher(url: string) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Request to ${url} failed with status ${res.status}`);
  return res.json();
}
