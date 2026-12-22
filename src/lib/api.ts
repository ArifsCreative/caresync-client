interface ApiBody<T> {
  success: boolean;
  message: string;
  data?: T;
  errors?: { field: string; message: string }[];
}

export class ApiError extends Error {
  /** The first message for each form field that failed. */
  readonly fields: Record<string, string> = {};

  constructor(
    message: string,
    readonly status: number,
    errors: { field: string; message: string }[] = [],
  ) {
    super(message);
    this.name = "ApiError";
    for (const { field, message: text } of errors) this.fields[field] ??= text;
  }
}

/** Calls our API from the browser. Throws an ApiError whose message can be shown to the visitor. */
export async function api<T = undefined>(
  path: string,
  options: { method?: "GET" | "POST" | "PATCH" | "DELETE"; body?: unknown } = {},
): Promise<{ message: string; data: T }> {
  let response: Response;
  try {
    response = await fetch(`/api${path}`, {
      method: options.method ?? "GET",
      headers: options.body === undefined ? undefined : { "Content-Type": "application/json" },
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
    });
  } catch {
    throw new ApiError("We could not reach CareSync. Please check your internet connection.", 0);
  }

  const body = (await response.json().catch(() => null)) as ApiBody<T> | null;
  // Our API always answers with JSON, so anything else means the request never reached it.
  if (!body) {
    throw new ApiError("The CareSync server is not answering. Please try again in a minute.", response.status);
  }
  if (!response.ok) throw new ApiError(body.message, response.status, body.errors);
  return { message: body.message, data: body.data as T };
}
