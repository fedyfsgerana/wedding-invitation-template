import { NextResponse, type NextRequest } from "next/server";

const publicPaths = new Set([
  "/",
  "/opengraph-image",
  "/twitter-image",
  "/icon.svg",
]);
const socialImagePath =
  /^\/(opengraph|twitter)-image(\.(jpe?g|png|gif|webp))?$/;
const notFoundPath = "/halaman-tidak-ditemukan";

function parseSlugs(value: string | undefined) {
  return (value ?? "")
    .split(",")
    .map((slug) => slug.trim().replace(/^\/+|\/+$/g, ""))
    .filter(Boolean);
}

function rewriteTo(request: NextRequest, pathname: string) {
  const url = request.nextUrl.clone();
  url.pathname = pathname;
  return NextResponse.rewrite(url);
}

export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname.replace(/\/+$/, "") || "/";

  if (
    path === "/admin" ||
    path.startsWith("/admin/") ||
    path.startsWith("/admin-")
  ) {
    return rewriteTo(request, notFoundPath);
  }

  if (parseSlugs(process.env.ADMIN_ROUTE_SLUG).includes(path.slice(1))) {
    return rewriteTo(request, "/admin");
  }

  if (publicPaths.has(path) || socialImagePath.test(path)) {
    return NextResponse.next();
  }

  return rewriteTo(request, notFoundPath);
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|images|audio).*)"],
};
