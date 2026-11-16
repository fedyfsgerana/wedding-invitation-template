import { NextResponse, type NextRequest } from "next/server";

const publicPaths = new Set(["/", "/opengraph-image"]);
const internalPrefixes = ["/admin"];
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
    const slug = path.slice(1);

    if (internalPrefixes.some((prefix) => path === prefix || path.startsWith(`${prefix}/`) || path.startsWith(`${prefix}-`))) {
        return rewriteTo(request, notFoundPath);
    }

    if (parseSlugs(process.env.ADMIN_ROUTE_SLUG).includes(slug)) {
        return rewriteTo(request, "/admin");
    }

    if (parseSlugs(process.env.ADMIN_PREVIEW_SLUG).includes(slug)) {
        return rewriteTo(request, "/admin-preview");
    }

    if (publicPaths.has(path)) {
        return NextResponse.next();
    }

    return rewriteTo(request, notFoundPath);
}

export const config = {
    matcher: ["/((?!api|_next/static|_next/image|favicon.ico|images|audio).*)"],
};
