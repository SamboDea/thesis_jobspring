import { env } from '../config/env';

/**
 * A basic API client to connect to the Spring backend.
 */
export async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${env.API_URL}${endpoint}`;
  
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    // Basic error handling
    const errorMessage = await response.text().catch(() => response.statusText);
    throw new Error(`API error (${response.status}): ${errorMessage}`);
  }

  // Handle empty bodies (e.g., 204 No Content)
  if (response.status === 204) {
    return null as T;
  }

  return response.json();
}
