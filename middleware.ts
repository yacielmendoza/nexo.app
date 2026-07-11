import { NextResponse, type NextRequest } from "next/server";

// HTTP Basic Auth for the admin backend. Set ADMIN_PASSWORD (and optionally
// ADMIN_USER, default "admin") in the environment. While unset, /admin is
// locked entirely.
export function middleware(request: NextRequest) {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) {
    return new NextResponse(
      "Admin backend not configured. Set the ADMIN_PASSWORD environment variable.",
      { status: 503 },
    );
  }

  const user = process.env.ADMIN_USER ?? "admin";
  const header = request.headers.get("authorization") ?? "";
  const [scheme, encoded] = header.split(" ");

  if (scheme === "Basic" && encoded) {
    const decoded = Buffer.from(encoded, "base64").toString();
    const idx = decoded.indexOf(":");
    const gotUser = decoded.slice(0, idx);
    const gotPass = decoded.slice(idx + 1);
    if (gotUser === user && gotPass === password) {
      return NextResponse.next();
    }
  }

  return new NextResponse("Authentication required", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="Nexoz Studio Admin"' },
  });
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
