import { NextResponse } from "next/server";

import { extractUserId } from "@/utils/edge-auth.utils";

export async function middleware(request) {
  const { pathname } = request.nextUrl;

  const isPublicPage =
    pathname === "/auth/sign-in" || pathname === "/auth/sign-up";

  try {
    const userId = await extractUserId(request);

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
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
