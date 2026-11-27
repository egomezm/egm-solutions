import { ApiError, postJson } from './client';

export interface ContactPayload {
  name: string;
  email: string;
  company: string;
  goal: string;
  budget: string;
  timeline: string;
}

/** Posts the inquiry to VITE_CONTACT_ENDPOINT; throws ApiError('no-endpoint') when unset. */
export async function submitContact(payload: ContactPayload, signal?: AbortSignal): Promise<void> {
  const endpoint = (import.meta.env.VITE_CONTACT_ENDPOINT ?? '').trim();
  if (!endpoint) throw new ApiError('no-endpoint', 'VITE_CONTACT_ENDPOINT is not configured');
  await postJson(endpoint, payload, signal);
}
