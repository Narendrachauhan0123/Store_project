export type OnRequest = (baseURL: string) => Promise<RequestInit> | RequestInit;
export type OnResponse<T> = (response: Response) => T;
export type RequestOption =
  | RequestInit
  | ((init: RequestConfig) => Promise<void> | void);

export interface RequestConfig extends Omit<RequestInit, "headers"> {
  headers: Headers;
  searchParams: URLSearchParams;
}

export class RequestError extends Error {
  constructor(
    public request: RequestInit,
    public response: Response,
    public body: any,
  ) {
    super(response.statusText);
  }
}

function makeRequestConfig(init: RequestInit = {}): RequestConfig {
  if (!init.headers) {
    return {
      ...init,
      searchParams: new URLSearchParams(),
      headers: new Headers(),
    };
  }
  if (init.headers instanceof Headers) {
    return init as RequestConfig;
  }
  return {
    ...init,
    searchParams: new URLSearchParams(),
    headers: new Headers(init.headers),
  };
}

function mergeHeader(headers: Headers, other?: HeadersInit) {
  if (!other) {
    return headers;
  }
  const entries =
    other instanceof Headers ? other.entries() : Object.entries(other);
  for (const [key, val] of entries) {
    headers.append(key, val);
  }
  return headers;
}

export function createRequest<X>(
  baseURL: string = "",
  onRequest?: OnRequest | null,
  onResponse?: OnResponse<X>,
) {
  return async function request<T = X>(url: string, ...args: RequestOption[]) {
    let init = makeRequestConfig(await onRequest?.(baseURL));
    for (const arg of args) {
      if (typeof arg === "function") {
        await arg(init);
        continue;
      }
      init = {
        ...init,
        ...arg,
        headers: mergeHeader(init.headers, arg.headers),
      };
    }
    let finalURL = baseURL + url;
    if (init.searchParams.size) {
      finalURL += `?${init.searchParams}`;
    }
    const response = await fetch(finalURL, init);
    const body = await (onResponse ?? parseResponse<T>)(response);
    if (!response.ok) {
      throw new RequestError(init, response, body);
    }
    return [body as T, response] as const;
  };
}

export async function parseResponse<T>(response: Response): Promise<T> {
  if (response.headers.get("content-type")?.includes("application/json")) {
    return response.json();
  }
  return response.text() as T;
}

export function body<T = unknown>(data: T) {
  return function (init: RequestConfig) {
    init.body = JSON.stringify(data);
    init.headers.append("content-type", "application/json");
  };
}

export function post<T = unknown>(data: T) {
  return function (init: RequestConfig) {
    init.method = "POST";
    return body(data)(init);
  };
}

export function query(params: Record<string, string> | [string, string][]) {
  return function init(config: RequestConfig) {
    for (const [key, val] of Array.isArray(params)
      ? params
      : Object.entries(params)) {
      config.searchParams.append(key, val);
    }
  };
}

export function headers(headers: Record<string, string>) {
  return function (init: RequestConfig) {
    mergeHeader(init.headers, headers);
  };
}

export function formData(record: Record<string, unknown>) {
  return function (init: RequestInit) {
    init.body = new FormData();
    for (const [key, val] of Object.entries(record)) {
      init.body.append(key, val as any);
    }
  };
}
