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
