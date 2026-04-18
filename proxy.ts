import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";
import { env } from "@/lib/env";
import { sessionCookieName } from "@/services/auth/session";

const secret = new TextEncoder().encode(env.JWT_SECRET);

const protectedPrefixes = ["/student", "/coach", "/admin", "/ultra"];
const scriptSrc =
  process.env.NODE_ENV === "development"
    ? "script-src 'self' 'unsafe-inline' 'unsafe-eval';"
    : "script-src 'self' 'unsafe-inline';";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const response = NextResponse.next({
    request: {
      headers: new Headers(request.headers),
    },
  });

  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set(
    "Content-Security-Policy",
    `default-src 'self'; img-src 'self' https: data:; ${scriptSrc} style-src 'self' 'unsafe-inline'; connect-src 'self' https: wss:;`,
  );

  if (!protectedPrefixes.some((prefix) => pathname.startsWith(prefix))) {
    return response;
  }

  const token = request.cookies.get(sessionCookieName)?.value;

  if (!token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  try {
    const verified = await jwtVerify(token, secret);
    const session = verified.payload as { activeTenantId?: string; role?: string };

    if (session.role !== "ULTRA_ADMIN" && !session.activeTenantId) {
      return NextResponse.redirect(new URL("/", request.url));
    }

    return response;
  } catch {
    return NextResponse.redirect(new URL("/login", request.url));
  }
}

export const config = {
  matcher: ["/student/:path*", "/coach/:path*", "/admin/:path*", "/ultra/:path*"],
};
