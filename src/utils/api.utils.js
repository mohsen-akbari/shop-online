import { cookies } from "next/headers";
import { NextResponse } from "next/server";

// import * as jose from "jose";
import { SignJWT, decodeJwt, jwtVerify } from "jose";

const alg = "HS256";
const secret = new TextEncoder().encode(process.env.TOKEN_SECRET);

export async function parseBody(request) {
  try {
    const body = await request.json();
    return [null, body];
  } catch (error) {
    if (error instanceof Error) {
      if (error.name === "SyntaxError") {
        return ["فرمت body  نادرست است.", null];
      }
      return [error.message, null];
    }

    if (typeof error === "string") {
      return [error, null];
    }

    return ["خطای غیر منتظره رخ داد.", null];
  }
}

export async function wrapWithTryCatch(callback) {
  try {
    return await callback();
  } catch (error) {
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json(
      { error: "خطای غیرمنتظره رخ داد." },
      { status: 500 },
    );
  }
}

export async function setAuthCookie(userId) {
  const cookieStore = cookies();

  const token = await new SignJWT()
    .setSubject(userId)
    .setProtectedHeader({ alg })
    .setIssuedAt()
    .setExpirationTime("3d")
    .sign(secret);

  cookieStore.set(process.env.TOKEN_KEY, token, {
    secure: true,
    httpOnly: true,
    sameSite: "none",
    path: "/",
    maxAge: 3 * 24 * 3600,
  });
}

export async function removeAuthCookie() {
  const cookieStore = cookies();
  cookieStore.delete(process.env.TOKEN_KEY);
}

// export async function extractUserId(request) {
//   const token = request.cookies.get(process.env.TOKEN_KEY)?.value;
//   if (!token) {
//     return null;
//   }

//   try {
//     await jwtVerify(token, secret);
//     const claims = decodeJwt(token);
//     if (!claims.sub) {
//       return null;
//     }

//     return claims.sub;
//   } catch (error) {
//     console.log(error);
//     return null;
//   }
// }

// export async function extractUserId(request) {
//   try {
//     const token = request.cookies.get(process.env.TOKEN_KEY)?.value;

//     if (!token) return null;

//     const { payload } = await jwtVerify(token, secret, {
//       algorithms: ["HS256"],
//     });

//     return payload.sub || null;
//   } catch (error) {
//     return null;
//   }
// }

// export async function extractUserId(request) {
//   const cookieName = process.env.TOKEN_KEY;
//   const secretValue = process.env.TOKEN_SECRET;

//   // بررسی تنظیمات Environment
//   if (!cookieName) {
//     throw new Error("TOKEN_KEY is not configured");
//   }

//   if (!secretValue) {
//     throw new Error("TOKEN_SECRET is not configured");
//   }

//   const token = request.cookies.get(cookieName)?.value;

//   if (!token) {
//     return null;
//   }

//   try {
//     const secretValue = process.env.secret;

//     const secretKey = new TextEncoder().encode(secretValue);

//     const { payload } = await jwtVerify(token, secretKey, {
//       algorithms: ["HS256"],
//     });
//     if (typeof payload.sub !== "string" || !payload.sub) {
//       return null;
//     }

//     return payload.sub;
//   } catch (error) {
//     console.error("JWT Verification Error:", error.message);
//     return null;
//   }
// }
