import { NextRequest, NextResponse } from "next/server";

const HOSTNAME_ROUTES: Record<string, string> = {
  "referees.": "/",
};

export function middleware(request: NextRequest) {
  const host = request.headers.get("host") || "";
  const { pathname } = request.nextUrl;
  if (pathname === "/") {
    for (const [prefix, route] of Object.entries(HOSTNAME_ROUTES)) {
      if (host.startsWith(prefix)) {
        return NextResponse.rewrite(new URL(route, request.url));
      }
    }
  }
  return NextResponse.next();
}

export const config = { matcher: ["/"] };
