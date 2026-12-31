export const loginAttemptCookie = "__Host-cotato-login-attempt";

const fallbackOrigin = "https://recruit.cotato.kr";

export function getLoginReturnPath(value: unknown) {
  if (
    typeof value !== "string" ||
    !value.startsWith("/") ||
    value.startsWith("//") ||
    value.length > 1200
  ) {
    return null;
  }

  try {
    const url = new URL(value, fallbackOrigin);
    const pathname = decodeURIComponent(url.pathname).toLowerCase();
    if (
      url.origin !== fallbackOrigin ||
      value.includes("\\") ||
      pathname.startsWith("//") ||
      pathname.includes("\\") ||
      /^\/(?:login|api|_next)(?:\/|$)/.test(pathname) ||
      /^\/mypage\/login-complete(?:\/|$)/.test(pathname)
    ) {
      return null;
    }
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return null;
  }
}

export function readLoginAttempt(value: string | undefined) {
  if (!value) return null;

  try {
    const attempt = JSON.parse(value);
    const returnTo = getLoginReturnPath(attempt?.returnTo);
    return returnTo
      ? { returnTo, fromApply: attempt.fromApply === true }
      : null;
  } catch {
    return null;
  }
}
