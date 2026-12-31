import { isLocalAdminPreview } from "@/lib/admin-preview";

export const AUTH_API_ORIGIN = "https://recruit-api.cotato.kr";
const configuredClient = process.env.NEXT_PUBLIC_RECRUIT_AUTH_CLIENT;
export const authClient =
  configuredClient === "local" || configuredClient === "web"
    ? configuredClient
    : null;

type Member = {
  memberId: string;
  displayName: string | null;
  email: string;
  role: "MEMBER" | "ADMIN" | "MASTER";
  status: string;
  version: number;
  createdAt: string;
};

type Session = { accessToken: string; member: Member };
type Csrf = { headerName: string; token: string };

export class AuthError extends Error {
  constructor(public readonly code: string) {
    super(code);
  }
}

let session: Session | null = null;
let csrf: Csrf | null = null;
let pendingRefresh: Promise<Session> | null = null;
let channel: BroadcastChannel | null = null;
const listeners = new Set<() => void>();

function setSession(next: Session | null) {
  session = next;
  listeners.forEach((listener) => listener());
}

function authChannel() {
  if (!channel && typeof BroadcastChannel !== "undefined") {
    channel = new BroadcastChannel("cotato-recruit-auth");
    channel.onmessage = ({ data }) => {
      if (data.type === "refresh" && (session || pendingRefresh)) {
        csrf = null;
        setSession(data.session);
      }
      if (data.type === "logout") {
        csrf = null;
        setSession(null);
      }
    };
  }
  return channel;
}

export function subscribeToSession(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getSession() {
  return session;
}

async function readAuthData<T>(response: Response): Promise<T> {
  const body = await response.json();
  if (!response.ok) throw new AuthError(body.code);
  return body.data;
}

function authFetch(path: string, init?: RequestInit) {
  return fetch(`${AUTH_API_ORIGIN}/api/auth/${path}`, {
    ...init,
    credentials: "include",
    cache: "no-store",
  });
}

async function postWithCsrf<T>(
  path: "refresh" | "logout",
  retry = true,
): Promise<T> {
  csrf ??= await readAuthData<Csrf>(await authFetch("csrf"));
  const response = await authFetch(path, {
    method: "POST",
    headers: { [csrf.headerName]: csrf.token },
  });

  try {
    return await readAuthData<T>(response);
  } catch (error) {
    if (retry && error instanceof AuthError && error.code === "AUTH-005") {
      csrf = null;
      return postWithCsrf<T>(path, false);
    }
    throw error;
  }
}

async function withAuthLock<T>(operation: () => Promise<T>) {
  return navigator.locks.request("cotato-recruit-auth", operation);
}

export function refreshSession(previousAccess?: string) {
  if (pendingRefresh) return pendingRefresh;

  const broadcast = authChannel();
  const accessToReplace = previousAccess ?? session?.accessToken;
  pendingRefresh = withAuthLock(async () => {
    if (session && session.accessToken !== accessToReplace) {
      return session;
    }

    try {
      const next = await postWithCsrf<Session>("refresh");
      setSession(next);
      broadcast?.postMessage({ type: "refresh", session: next });
      return next;
    } catch (error) {
      if (error instanceof AuthError && error.code !== "AUTH-011") {
        csrf = null;
        setSession(null);
      }
      throw error;
    }
  }).finally(() => {
    pendingRefresh = null;
  });
  return pendingRefresh;
}

export function signOut() {
  return withAuthLock(async () => {
    const result = await postWithCsrf<{ loggedOut: boolean }>("logout");
    if (!result.loggedOut) throw new Error("Logout failed");
    csrf = null;
    setSession(null);
    authChannel()?.postMessage({ type: "logout" });
  });
}

export async function authenticatedFetch(
  path: `/api/${string}`,
  init?: RequestInit,
) {
  if (
    typeof window !== "undefined" &&
    /^\/admin(?:\/|$)/.test(window.location.pathname) &&
    isLocalAdminPreview(window.location.host)
  ) {
    throw new Error("Authenticated API requests are disabled in admin preview");
  }

  const url = new URL(path, AUTH_API_ORIGIN);
  if (
    url.origin !== AUTH_API_ORIGIN ||
    !url.pathname.startsWith("/api/") ||
    (url.pathname.startsWith("/api/auth/") && url.pathname !== "/api/auth/me")
  ) {
    throw new Error("Invalid authenticated API URL");
  }

  const current = session ?? (await refreshSession());
  const request = new Request(url, { ...init, credentials: "include" });
  const send = (request: Request, accessToken: string) => {
    request.headers.set("Authorization", `Bearer ${accessToken}`);
    return fetch(request);
  };
  const response = await send(request.clone(), current.accessToken);
  if (response.status !== 401) return response;

  const body = await response
    .clone()
    .json()
    .catch(() => null);
  if (
    body?.code === "AUTH-007" &&
    session?.accessToken === current.accessToken
  ) {
    csrf = null;
    setSession(null);
  }
  if (body?.code !== "AUTH-006") return response;

  const next = await refreshSession(current.accessToken);
  return send(request, next.accessToken);
}
