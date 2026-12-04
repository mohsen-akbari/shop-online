import { NextResponse } from "next/server";

import { extractUserId } from "@/utils/edge-auth.utils";

export async function middleware(request) {
  const { pathname } = request.nextUrl;

  const isPublicPage =
    pathname === "/auth/sign-in" || pathname === "/auth/sign-up";

  const isApiRoute = pathname.startsWith("/api");

  try {
    const userId = await extractUserId(request);

    if (!userId && isApiRoute) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    if (!userId && !isPublicPage) {
      const loginUrl = new URL("/auth/sign-in", request.url);

      loginUrl.searchParams.set("callbackUrl", pathname);

      return NextResponse.redirect(loginUrl);
    }

    if (userId && isPublicPage) {
      return NextResponse.redirect(new URL("/", request.url));
    }

    return NextResponse.next();
  } catch (error) {
    console.error("Middleware Error:", error);

    return new NextResponse("سرور خطا میدهد", {
      status: 500,
    });
  }
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
