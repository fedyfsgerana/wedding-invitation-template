import { NextResponse, type NextRequest } from "next/server";

function getAdminSlugs() {
    return (process.env.ADMIN_ROUTE_SLUG ?? "")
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

    if (path === "/admin" || path.startsWith("/admin/")) {
        return rewriteTo(request, "/halaman-tidak-ditemukan");
    }

    if (getAdminSlugs().includes(path.slice(1))) {
        return rewriteTo(request, "/admin");
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/((?!api|_next/static|_next/image|favicon.ico|images|audio).*)"],
};
