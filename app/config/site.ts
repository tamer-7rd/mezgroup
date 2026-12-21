// Build tooling only. Set this exact origin after the owner confirms the domain.
const approvedOrigin: string = "";

export function releaseOrigin() {
  const raw = process.env.SITE_URL;
  if (!raw) throw new Error("Release requires SITE_URL");
  const url = URL.parse(raw);
  const labels = url?.hostname.split(".") ?? [];
  if (!url || url.protocol !== "https:" || url.port ||
      (raw !== url.origin && raw !== url.origin + "/") ||
      labels.length < 2 || !/^[a-z]{2,63}$/.test(labels.at(-1) ?? "") ||
      labels.some((label) => !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label) ||
        /(^|-)(localhost|local|internal|invalid|example|test|demo|staging|placeholder)(-|$)/.test(label))) {
    throw new Error("SITE_URL must be a public HTTPS origin without credentials, path, query or fragment");
  }
  if (url.origin !== approvedOrigin) throw new Error("SITE_URL has not been approved in app/config/site.ts");
  return url.origin;
}

export const release = process.env.MEZ_BUILD === "release";
export const siteUrl = release ? releaseOrigin() : "";
