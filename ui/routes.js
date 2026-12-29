import { getPath } from "./paths.js";

export const pages = ["/", "/case", "/paths", "/practice", "/studio", "/technology"];
export const lessonNames = ["tds", "gst", "slabs"];
const aliases = { "#top": "/", "#case": "/case", "#paths": "/paths", "#lessons": "/practice", "#studio": "/studio", "#technology": "/technology" };

export function parseRoute(loc) {
  const path = loc.pathname?.replace(/\/+$/, "") || "/";
  const file = loc.protocol === "file:";
  const hash = loc.hash || "";
  const hashPath = hash.startsWith("#/") ? hash.slice(1) : aliases[hash];
  const input = (file || path === "/") && hashPath
    ? new URL(hashPath, "https://route.local")
    : new URL(path + (loc.search || ""), "https://route.local");
  const page = pages.includes(input.pathname) ? input.pathname : "/";
  const role = getPath(input.searchParams.get("role"))?.id ?? null;
  const index = lessonNames.indexOf(input.searchParams.get("lesson"));
  return { page, role: page === "/practice" ? role : null, index: page === "/practice" ? (index < 0 ? getPath(role)?.order[0] ?? 0 : index) : 0 };
}

export function practicePath(role, index) {
  const query = new URLSearchParams();
  if (getPath(role)) query.set("role", role);
  query.set("lesson", lessonNames[index] ?? "tds");
  return "/practice?" + query.toString();
}

export function browserHref(target, protocol) {
  return protocol === "file:" ? "#" + target : target;
}
