import { getTokenFromCookies } from "@utils/helper";

type TMethod = "GET" | "POST" | "PATCH" | "PUT" | "DELETE";
interface ICons {
  baseUrl?: string;
  options?: RequestInit;
}
interface IOptions extends RequestInit {
  params?: Record<string, string>;
}
const DEFAULT_HEADERS = {
  accept: "application/json",
  "content-type": "application/json",
};
export class Api {
  private baseUrl: string;
  private options: RequestInit;
  private query: Record<string, string> = {};
  private headers: Record<string, string> = {};

  constructor({ baseUrl = "", options }: ICons) {
    this.baseUrl = baseUrl;
    this.options = { ...options, method: "GET", headers: DEFAULT_HEADERS };
  }
  
  private parseResponse<T>(res: Response) {
    this.query = {};
    return new Promise(async (resolve: (value: T) => void, reject) => {
      if (!res.ok) return reject(res);
      resolve((await res.json()) as T);
    });
  }
  create(option: ICons) {
    return new Api(option);
  }
  get request() {
    return this.options;
  }
  setHeaders(headers: HeadersInit) {
    this.options = {
      ...this.options,
      headers: { ...this.options.headers, ...headers },
    };
    return this;
  }
  setQuery(query: Record<string, string>) {
    this.query = query;
    return this;
  }

  async authorize() {
    const t = await getTokenFromCookies();
    this.options.headers = {
      ...this.options.headers,
      authorization: "Bearer " + t,
    };
    return this;
  }
  private parseUri(url: string, options?: IOptions) {
    const uri = url.startsWith("http") ? url : this.baseUrl + url;
    if (options?.params) {
      const params = new URLSearchParams({
        ...options.params,
        ...this.query,
      });
      return uri + "?" + params;
    }
    return uri;
  }
  private parseBody(body: string | object) {
    return typeof body == "object" ? JSON.stringify(body) : body;
  }
  async get<T>(url: string, options: IOptions = {}): Promise<T> {
    return fetch(this.parseUri(url, options), {
      ...this.options,
      ...options,
      // headers: {
      //   // authorization:"Bearer 154|Kesmn8rMXd4KYL7UZ5KUeQNRnuxpApCdpKnjnPw6054e6784",
      //   "Content-Type": "application/json",
      //   ...this.options.headers

      // }
    }).then((res) => this.parseResponse<T>(res));
  }

  async post<T>(url: string, body?: object | string): Promise<T> {
    return fetch(this.parseUri(url), {
      ...this.options,
      // headers: {
      //   // authorization:"Bearer 154|Kesmn8rMXd4KYL7UZ5KUeQNRnuxpApCdpKnjnPw6054e6784",
      //   "Content-Type": "application/json",
      //   ...this.options.headers
      // },
      method: "POST",
      body: this.parseBody(body!),
    }).then((res) => this.parseResponse<T>(res));
  }
  async put<T>(url: string, body: object | string) {
    return fetch(this.parseUri(url), {
      ...this.options,
      // headers: {
      //   // authorization:"Bearer 154|Kesmn8rMXd4KYL7UZ5KUeQNRnuxpApCdpKnjnPw6054e6784",
      //   "Content-Type": "application/json",
      //   ...this.options.headers
      // },
      method: "PUT",
      body: this.parseBody(body),
    }).then((res) => this.parseResponse(res));
  }
  async delete(url: string, options: IOptions = {}) {
    const uri = this.parseUri(url, options);
    return fetch(uri, {
      ...this.options,
      // headers: {
      //   // authorization:"Bearer 154|Kesmn8rMXd4KYL7UZ5KUeQNRnuxpApCdpKnjnPw6054e6784"
      //   ...this.options.headers
      // },
      method: "DELETE",
    }).then((res) => this.parseResponse(res));
  }
  async patch(url: string, body: string | object) {
    return fetch(this.baseUrl + url, {
      ...this.options,
      method: "PATCH",
      body: this.parseBody(body),
    }).then(this.parseResponse);
  }
}
const api = new Api({
  baseUrl: "https://store.khanglobalstudies.com/api/",
  options: {
    headers: {
      "Content-Type": "application/json",
    },
  },
});

export default api;
