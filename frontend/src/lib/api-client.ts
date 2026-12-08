export function backendBaseUrl(): string {
  const value = process.env.NEXT_PUBLIC_ANALYTICA_API_URL?.trim();
  if (!value) {
    throw new Error("NEXT_PUBLIC_ANALYTICA_API_URL is not configured");
  }
  return value.replace(/\/$/, "");
}

export async function errorText(response: Response): Promise<string> {
  try {
    const payload = (await response.json()) as { error?: string; detail?: string };
    return payload.error ?? payload.detail ?? `HTTP ${response.status}`;
  } catch {
    return `HTTP ${response.status}`;
  }
}
