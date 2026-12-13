import { NextResponse, type NextRequest } from "next/server";

// 3paudit.lewrage.com serves the 3P Self-Audit page from /3p-audit.
const AUDIT_HOST = /^3paudit\./i;
const MAIN_HOST = /^(www\.)?lewrage\.com$/i;
const PAGES: Record<string, string> = { "/": "/3p-audit", "/privacy": "/3p-audit/privacy" };
const PRETTY: Record<string, string> = { "/3p-audit": "/", "/3p-audit/privacy": "/privacy" };

export function middleware(req: NextRequest) {
  const host = req.headers.get("host") || "";
  const { pathname } = req.nextUrl;

  if (AUDIT_HOST.test(host)) {
    if (PAGES[pathname]) {
      const url = req.nextUrl.clone();
      url.pathname = PAGES[pathname];
      return NextResponse.rewrite(url);
    }
    if (PRETTY[pathname]) {
      const url = req.nextUrl.clone();
      url.pathname = PRETTY[pathname];
      return NextResponse.redirect(url, 308);
    }
    return NextResponse.next();
  }

  // The 3P page only lives on 3paudit.lewrage.com. On lewrage.com, /3p and the
  // page's own paths send people to the subdomain (UTM tags kept).
  // Preview and localhost URLs keep showing /3p-audit so it can be tested before the domain is live.
  if (MAIN_HOST.test(host.split(":")[0]) && (pathname === "/3p" || pathname === "/3p/" || PRETTY[pathname])) {
    const target = PRETTY[pathname] ?? "/";
    const url = new URL(`https://3paudit.lewrage.com${target}${req.nextUrl.search}`);
    return NextResponse.redirect(url, 307);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/privacy", "/3p", "/3p/", "/3p-audit", "/3p-audit/privacy"],
};
