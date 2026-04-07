import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const protectedPaths = ["/dashboard", "/mahasiswa", "/students", "/profile"];
const authPaths = ["/login", "/register"];

function isProtectedPath(pathname: string) {
  return protectedPaths.some((path) => pathname === path || pathname.startsWith(`${path}/`));
}

function isAuthPath(pathname: string) {
  return authPaths.some((path) => pathname === path || pathname.startsWith(`${path}/`));
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("token")?.value;

  if (pathname === "/students" || pathname.startsWith("/students/")) {
    let targetPath = pathname.replace("/students", "/mahasiswa");
    if (pathname === "/students/add") {
      targetPath = "/mahasiswa/tambah";
    }

    return NextResponse.redirect(new URL(targetPath, request.url));
  }

  if (isProtectedPath(pathname) && !token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (isAuthPath(pathname) && token) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/mahasiswa/:path*",
    "/students/:path*",
    "/profile/:path*",
    "/login",
    "/register",
  ],
};
