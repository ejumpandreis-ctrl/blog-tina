import { NextRequest, NextResponse } from "next/server";

function unauthorized() {
  return new NextResponse("Autentificare necesară.", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="TinaCMS Admin"' },
  });
}

export function middleware(request: NextRequest) {
  if (request.method === "OPTIONS" && request.nextUrl.pathname === "/api/publish-draft") {
    return new NextResponse(null, {
      status: 204,
      headers: {
        "Access-Control-Allow-Origin": process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
        "Access-Control-Allow-Credentials": "true",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
      },
    });
  }

  const configuredUser = process.env.ADMIN_USER;
  const configuredPassword = process.env.ADMIN_PASSWORD;
  const authorization = request.headers.get("authorization");

  if (!configuredUser || !configuredPassword || !authorization?.startsWith("Basic ")) {
    return unauthorized();
  }

  try {
    const encodedCredentials = authorization.slice("Basic ".length);
    const credentials = atob(encodedCredentials);
    const separator = credentials.indexOf(":");
    const user = separator >= 0 ? credentials.slice(0, separator) : "";
    const password = separator >= 0 ? credentials.slice(separator + 1) : "";

    if (user !== configuredUser || password !== configuredPassword) {
      return unauthorized();
    }
  } catch {
    return unauthorized();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/tina/:path*", "/api/preview-token", "/api/publish-draft", "/api/unpublish-page", "/preview-link/:path*", "/preview/:path*"],
};