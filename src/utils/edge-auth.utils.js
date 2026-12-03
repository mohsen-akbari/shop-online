import { jwtVerify } from "jose/jwt/verify";

// const secret = new TextEncoder().encode(process.env.JWT_SECRET);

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
