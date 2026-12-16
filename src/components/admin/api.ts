export type ApiResult<T> =
  | { ok: true; status: number; body: T }
  | { ok: false; status: number; error: string; fields?: Record<string, string> };

/** Small fetch wrapper for the admin panel (browser → API, no caching). */
export async function apiRequest<T = unknown>(
  apiUrl: string,
  path: string,
  options: { method?: string; token?: string; body?: unknown } = {}
): Promise<ApiResult<T>> {
  let res: Response;
  try {
    res = await fetch(`${apiUrl}${path}`, {
      method: options.method ?? "GET",
      cache: "no-store",
      headers: {
        ...(options.token ? { Authorization: `Bearer ${options.token}` } : {}),
        ...(options.body !== undefined ? { "Content-Type": "application/json" } : {}),
      },
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    });
  } catch {
    return { ok: false, status: 0, error: "Cannot reach the API (network or CORS error)." };
  }

  const text = await res.text();
  let body: unknown = null;
  try {
    body = text ? JSON.parse(text) : null;
  } catch {
    body = text;
  }

  if (res.ok) return { ok: true, status: res.status, body: body as T };

  const obj = (body && typeof body === "object" ? body : {}) as {
    error?: string;
    fields?: Record<string, string>;
  };
  return {
    ok: false,
    status: res.status,
    error: obj.error ?? (typeof body === "string" && body ? body : `HTTP ${res.status}`),
    fields: obj.fields,
  };
}
