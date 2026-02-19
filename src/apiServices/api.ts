export const API_BASE =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:4000";

export async function apiGet<T>(path: string, params?: Record<string, any>) {
  const url = new URL(path, API_BASE);

  if (params) {
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null ) url.searchParams.set(k, String(v));
    });
  }

  const res = await fetch(url.toString());
  if (!res.ok) throw new Error(await res.text());
  return (await res.json()) as T;
}
