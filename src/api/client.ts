/** Small typed fetch wrapper used for all network calls. */
export class ApiError extends Error {
  readonly status: number;
  readonly code: 'no-endpoint' | 'http' | 'network';

  constructor(code: ApiError['code'], message: string, status = 0) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.status = status;
  }
}

export async function postJson<TBody, TResponse = unknown>(
  url: string,
  body: TBody,
  signal?: AbortSignal,
): Promise<TResponse | undefined> {
  let res: Response;
  try {
    res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
      signal,
    });
  } catch {
    throw new ApiError('network', 'Network request failed');
  }
  if (!res.ok) throw new ApiError('http', `Request failed with ${res.status}`, res.status);
  const text = await res.text();
  return text ? (JSON.parse(text) as TResponse) : undefined;
}

/** GET a JSON document (used for the static content files in /data). */
export async function getJson<TResponse>(url: string, signal?: AbortSignal): Promise<TResponse> {
  let res: Response;
  try {
    res = await fetch(url, { headers: { Accept: 'application/json' }, signal });
  } catch {
    throw new ApiError('network', 'Network request failed');
  }
  if (!res.ok) throw new ApiError('http', `Request failed with ${res.status}`, res.status);
  return (await res.json()) as TResponse;
}
