import { jwtVerify, decodeJwt,  } from "jose/jwt/verify";

const secret = new TextEncoder().encode(process.env.JWT_SECRET);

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

export async function extractUserId(request) {
  const cookieName = process.env.TOKEN_KEY;
  const secretValue = process.env.TOKEN_SECRET;

  // بررسی تنظیمات Environment
  if (!cookieName) {
    throw new Error("TOKEN_KEY is not configured");
  }

  if (!secretValue) {
    throw new Error("TOKEN_SECRET is not configured");
  }

  const token = request.cookies.get(cookieName)?.value;

  if (!token) {
    return null;
  }

  try {
    const secretValue = process.env.TOKEN_SECRET;

    const secretKey = new TextEncoder().encode(secretValue);

    const { payload } = await jwtVerify(token, secretKey, {
      algorithms: ["HS256"],
    });
    if (typeof payload.sub !== "string" || !payload.sub) {
      return null;
    }

    return payload.sub;
  } catch (error) {
    console.error("JWT Verification Error:", error.message);
    return null;
  }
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
