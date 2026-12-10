import type { ZodType } from "zod";

export class ApiError extends Error {
  status: number;
  body: unknown;

  constructor(message: string, status: number, body?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.body = body;
  }
}

type ApiRequestOptions = Omit<RequestInit, "body"> & { body?: unknown };

/**
 * Typed fetch wrapper for use inside loaders and actions. The response is
 * parsed with the schema you pass in, so an upstream shape change fails here
 * rather than halfway through rendering.
 */
export async function apiRequest<T>(
  url: string | URL,
  schema: ZodType<T>,
  options: ApiRequestOptions = {},
): Promise<T> {
  const { body, headers, ...rest } = options;

  const response = await fetch(url, {
    ...rest,
    headers: {
      accept: "application/json",
      ...(body === undefined ? {} : { "content-type": "application/json" }),
      ...headers,
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  const raw: unknown = response.status === 204 ? null : await response.json().catch(() => null);

  if (!response.ok) {
    throw new ApiError(
      `Request to ${String(url)} failed with ${response.status}`,
      response.status,
      raw,
    );
  }

  const result = schema.safeParse(raw);
  if (!result.success) {
    throw new ApiError(
      `Unexpected response shape from ${String(url)}`,
      response.status,
      result.error,
    );
  }

  return result.data;
}
