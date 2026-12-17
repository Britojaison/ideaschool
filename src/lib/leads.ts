export interface LeadPayload {
  full_name: string;
  email: string;
  phone?: string;
  course_interest?: string;
  message?: string;
  source: "ideaschool.pro";
}

/**
 * Formats optional labelled fields into a single newline-delimited message string.
 */
export function buildLeadMessage(
  entries: Array<[label: string, value: string | null | undefined]>,
): string | undefined {
  const parts = entries
    .map(([label, value]) => [label, value?.trim()] as const)
    .filter(([, value]) => Boolean(value))
    .map(([label, value]) => `${label}: ${value}`);

  return parts.length > 0 ? parts.join("\n") : undefined;
}

/**
 * Submits a lead payload to the configured LMS `/api/leads` endpoint.
 */
export async function submitLead(
  payload: Omit<LeadPayload, "source">,
): Promise<unknown> {
  const defaultApiBaseUrl =
    process.env.NODE_ENV === "production"
      ? "https://learn.ideaschool.pro"
      : "http://localhost:3000";
  const apiBaseUrl = (process.env.NEXT_PUBLIC_LMS_API_URL || defaultApiBaseUrl).replace(
    /\/+$/,
    "",
  );

  let response: Response;
  try {
    response = await fetch(`${apiBaseUrl}/api/leads`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...payload,
        source: "ideaschool.pro",
      } satisfies LeadPayload),
    });
  } catch {
    throw new Error(
      `Unable to reach the leads server (${apiBaseUrl}/api/leads). Please check that the LMS server is running and NEXT_PUBLIC_LMS_API_URL is configured.`,
    );
  }

  const result = (await response.json().catch(() => null)) as
    | { error?: string; message?: string }
    | null;

  if (!response.ok) {
    throw new Error(
      result?.error ||
        result?.message ||
        `Failed to submit (status ${response.status}). Please try again.`,
    );
  }

  return result;
}
