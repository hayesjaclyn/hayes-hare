import { NextResponse } from "next/server";

import { LAUNCH_MODE, launchRoutes } from "@/components/layout/site-config";

/**
 * Launch mode: only the early access pages are public. Any other page URL
 * redirects (temporarily) to the homepage. Files (images, fonts, icons) and
 * Next.js internals are excluded by the matcher below.
 */
export function middleware(request) {
  if (!LAUNCH_MODE) return NextResponse.next();
  const path = request.nextUrl.pathname.replace(/\/+$/, "") || "/";
  if (launchRoutes.includes(path)) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = "/";
  url.search = "";
  return NextResponse.redirect(url, 307);
}

export const config = {
  matcher: ["/((?!_next/|api/|.*\\.[^/]+$).*)"],
};
