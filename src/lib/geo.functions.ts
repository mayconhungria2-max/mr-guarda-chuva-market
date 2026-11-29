import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";

// Country from the hosting edge header; no personal data is stored.
export const getVisitorCountry = createServerFn({ method: "GET" }).handler(async () => {
  const c = getRequestHeader("cf-ipcountry") ?? getRequestHeader("x-vercel-ip-country") ?? "";
  return { country: /^[A-Z]{2}$/.test(c) && c !== "XX" ? c : null };
});
