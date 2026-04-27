import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { decrypt } from "@/lib/auth";

const protectedRoutes = ["/dashboard", "/projects", "/admin"];
const publicRoutes = ["/login", "/register", "/"];

export default async function proxy(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const isProtectedRoute = protectedRoutes.some((route) =>
    path.startsWith(route)
  );

  const cookie = req.cookies.get("session")?.value;
  const session = await decrypt(cookie as string);

  if (isProtectedRoute && !session?.user) {
    return NextResponse.redirect(new URL("/login", req.nextUrl));
  }

  if (path.startsWith("/login") || path.startsWith("/register")) {
    if (session?.user) {
      if (session.user.role === "ADMIN") {
        return NextResponse.redirect(new URL("/admin", req.nextUrl));
      } else if (session.user.role === "DEVELOPER") {
        return NextResponse.redirect(new URL("/dashboard/developer", req.nextUrl));
      } else {
        return NextResponse.redirect(new URL("/dashboard/buyer", req.nextUrl));
      }
    }
  }

  if (path.startsWith("/admin") && session?.user?.role !== "ADMIN") {
    return NextResponse.redirect(new URL("/dashboard/developer", req.nextUrl));
  }

  if (path.startsWith("/dashboard/developer") && session?.user?.role !== "DEVELOPER" && session?.user?.role !== "ADMIN") {
    return NextResponse.redirect(new URL("/dashboard/buyer", req.nextUrl));
  }
  
  if (path.startsWith("/dashboard/buyer") && session?.user?.role !== "BUYER" && session?.user?.role !== "ADMIN") {
    return NextResponse.redirect(new URL("/dashboard/developer", req.nextUrl));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\\\.png$).*)"],
};
