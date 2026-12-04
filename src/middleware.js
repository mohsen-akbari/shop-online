import { NextResponse } from "next/server";

import { extractUserId } from "@/utils/edge-auth.utils";

const publicPages = ["/auth/sign-in", "/auth/sign-up"];

const publicApiRoutes = ["/api/auth/sign-in", "/api/auth/sign-up"];

export async function middleware(request) {
  const { pathname } = request.nextUrl;

  const isPublicPage = publicPages.includes(pathname);
  const isPublicApi = publicApiRoutes.includes(pathname);
  const isApiRoute = pathname.startsWith("/api/");

  try {
    // API های عمومی نیازی به احراز هویت ندارند
    if (isPublicApi) {
      return NextResponse.next();
    }

    const userId = await extractUserId(request);

    // API های محافظت شده
    if (!userId && isApiRoute) {
      return NextResponse.json(
        { error: "ابتدا وارد حساب کاربری خود شوید." },
        { status: 401 },
      );
    }

    // صفحات محافظت شده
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

    return NextResponse.json({ error: "خطای داخلی سرور" }, { status: 500 });
  }
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
