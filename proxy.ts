import { type NextRequest, NextResponse } from "next/server"

const LOGIN = "/admin/login"

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (pathname === LOGIN) {
    // If already logged in, send to dashboard instead of staying on login.
    const hasCookie = request.cookies.getAll().some((c) => c.name.startsWith("sb-"))
    if (hasCookie) {
      return NextResponse.redirect(new URL("/admin", request.url))
    }
    return NextResponse.next()
  }

  if (!pathname.startsWith("/admin")) {
    return NextResponse.next()
  }

  const hasCookie = request.cookies.getAll().some((c) => c.name.startsWith("sb-"))
  if (!hasCookie) {
    return NextResponse.redirect(new URL(LOGIN, request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    "/admin/:path*",
    // Exclude non-page paths so CSS, JS and images still load through.
    "/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.*\\.png$).*)",
  ],
}